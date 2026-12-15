import { FastifyInstance } from "fastify";
import { resolveTenantId, loadTenantsFromDisk } from "../tenants/tenants.service";
import { getPersonnelAssignments, loadProducts } from "../inventory/inventory.service";
import { syncInstallationOrderFromActa } from "../apartados/apartados.routes";
import { sendWhatsAppQrDirectMessage, emitInboxEvent } from "../messages/whatsapp-qr-service";
import { omnichannelDb } from "../messages/omnichannel-db";
import { normalizeChannelHandle } from "../messages/handle-utils";
import { resolveOctuviaAccountIdForChannel } from "../messages/octuvia.service";
import { MobilePushService } from "../mobile/push.service";
import {
  loadActas,
  saveActas,
  getNextFolio,
  createActa,
  updateActa,
  deleteActa,
  findActaByPublicToken,
  saveBase64Asset,
} from "./actas.service";
import { ActaInstalacion } from "./actas.types";

async function ensureTechChatAssignedFromActa(tenantId: string, acta: ActaInstalacion): Promise<void> {
  try {
    const techId = String(acta.detallesServicio?.tecnicoId || "").trim();
    const techName = String(acta.detallesServicio?.tecnicoNombre || "").trim();
    if (!techId && !techName) return;

    const rawPhone = String(
      acta.cliente?.whatsappPrincipal || acta.cliente?.celularAlternativo || ""
    ).replace(/\D/g, "");
    if (rawPhone.length < 7) return;

    const normalizedDigits = rawPhone.length === 9 ? `51${rawPhone}` : rawPhone;
    const cleanHandle = normalizeChannelHandle("whatsapp", normalizedDigits);
    const cleanName = String(acta.cliente?.nombreCompleto || "Cliente").trim();
    const tailDigits = normalizedDigits.slice(-9);

    const existing = await omnichannelDb.query(
      `SELECT id, assigned_to_user_id, assigned_to_name
       FROM omnichannel_conversations
       WHERE tenant_id = $1
         AND channel = 'whatsapp'
         AND (
           contact_handle = $2
           OR regexp_replace(contact_handle, '[^0-9]', '', 'g') = $3
           OR regexp_replace(contact_handle, '[^0-9]', '', 'g') LIKE $4
         )
       ORDER BY updated_at DESC
       LIMIT 1`,
      [tenantId, cleanHandle, normalizedDigits, `%${tailDigits}`]
    );

    let convId: number | null = null;
    let shouldNotify = false;

    if (existing.rowCount && existing.rows[0]) {
      const row = existing.rows[0];
      convId = Number(row.id);
      shouldNotify = String(row.assigned_to_user_id || "") !== techId;
      await omnichannelDb.query(
        `UPDATE omnichannel_conversations
         SET assigned_to_user_id = $1,
             assigned_to_name = $2,
             conversation_status = 'open',
             contact_name = CASE
               WHEN contact_name IS NULL OR contact_name = '' OR contact_name LIKE '+%' OR contact_name LIKE '%@lid' THEN $3
               ELSE contact_name
             END,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $4`,
        [techId, techName, cleanName, convId]
      );
    } else {
      let octuviaAccountId = "";
      try {
        octuviaAccountId = (await resolveOctuviaAccountIdForChannel(tenantId, "whatsapp")) || "";
      } catch {
        octuviaAccountId = "";
      }
      const colors = ["#2563eb", "#059669", "#d97706", "#7c3aed", "#db2777", "#0891b2", "#0d9488"];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      const nowTime = new Date().toLocaleTimeString("es-PE", {
        timeZone: "America/Lima",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      const ins = await omnichannelDb.query(
        `INSERT INTO omnichannel_conversations
         (tenant_id, channel, contact_name, contact_handle, octuvia_account_id, avatar_color, unread_count, estimated_value, tag, tags_json, assigned_to_user_id, assigned_to_name, conversation_status, last_message_text, last_message_time)
         VALUES ($1, 'whatsapp', $2, $3, $4, $5, 1, 0, 'Instalación', '[]', $6, $7, 'open', $8, $9)
         RETURNING id`,
        [
          tenantId,
          cleanName,
          cleanHandle,
          octuviaAccountId,
          randomColor,
          techId,
          techName,
          `Acta #${acta.folioCompleto} asignada`,
          nowTime,
        ]
      );
      convId = Number(ins.rows[0]?.id || 0) || null;
      shouldNotify = Boolean(convId);
    }

    if (convId) {
      emitInboxEvent({ type: "new_message", tenantId, conversationId: convId });
      if (shouldNotify && Number(techId) > 0) {
        MobilePushService.sendToUser(tenantId, Number(techId), {
          title: `Chat activado • ${cleanName}`,
          body: `Se activó el chat del cliente por Acta #${acta.folioCompleto}`,
          channelId: "turbo_chat",
          url: `/tech?open=tech_messages&conv=${convId}`,
          tag: `acta-chat-${convId}`,
          data: { kind: "chat_assigned", conversationId: String(convId), actaId: acta.id },
        }).catch(() => {});
      }
    }
  } catch (err) {
    console.warn("[Actas] No se pudo activar chat asignado del técnico:", (err as Error)?.message || err);
  }
}

export async function actasRoutes(fastify: FastifyInstance) {
  // Listar actas del tenant
  fastify.get("/actas", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const q = (request.query || {}) as {
      search?: string;
      estado?: string;
      tecnicoId?: string;
    };

    let list = loadActas(tenantId);

    if (q.estado && q.estado !== "ALL") {
      list = list.filter((a) => (a.detallesServicio?.estadoFinal || "") === q.estado);
    }

    if (q.tecnicoId && q.tecnicoId !== "ALL") {
      list = list.filter((a) => String(a.detallesServicio?.tecnicoId || "") === String(q.tecnicoId));
    }

    if (q.search && q.search.trim()) {
      const term = q.search.trim().toLowerCase();
      list = list.filter((a) => {
        const hay = [
          a.folioCompleto,
          a.cliente?.nombreCompleto,
          a.cliente?.dniRuc,
          a.cliente?.distrito,
          a.cliente?.direccion,
          a.detallesServicio?.tecnicoNombre,
          a.plantaExterna?.napCaja,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return hay.includes(term);
      });
    }

    return reply.send({ success: true, data: list });
  });

  // Obtener siguiente folio correlativo
  fastify.get("/actas/next-folio", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const q = (request.query || {}) as { prefijo?: string };
    const folio = getNextFolio(tenantId, q.prefijo);
    return reply.send({ success: true, data: folio });
  });

  // Obtener mochila activa del técnico (equipos y materiales asignados disponibles para instalar)
  fastify.get("/actas/technician-mochila/:employeeId", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { employeeId } = request.params as { employeeId: string };
    const q = (request.query || {}) as { employeeName?: string; dni?: string };

    const normText = (v: unknown) =>
      String(v || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\([^)]*\)/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase();

    const targetId = String(employeeId || "").trim();
    const targetName = normText(q.employeeName);
    const targetDni = String(q.dni || "").trim();
    const closedStatuses = new Set(["devuelto", "baja", "returned", "inactive", "consumido"]);

    const allAssignments = getPersonnelAssignments(tenantId);
    const activeAssignments = allAssignments.filter((a) => {
      if (!a || Number(a.quantity || 0) <= 0) return false;
      const st = String(a.status || "").trim().toLowerCase();
      if (closedStatuses.has(st)) return false;

      const aEmpId = String(a.employeeId ?? "").trim();
      if (targetId && aEmpId && aEmpId === targetId) return true;
      if (targetDni && aEmpId && aEmpId === targetDni) return true;
      const aName = normText((a as any).employeeName || (a as any).personnelName);
      if (targetName && aName && (aName === targetName || aName.includes(targetName) || targetName.includes(aName))) {
        return true;
      }
      return false;
    });

    const products = loadProducts(tenantId);
    const prodMap = new Map(products.map((p) => [p.id, p]));

    const items = activeAssignments
      .filter((a) => Number(a.quantity || 0) > 0)
      .map((a) => {
        const prod = a.productId ? prodMap.get(a.productId) : undefined;
        const cat = String((a as any).category || (prod as any)?.category || "").toLowerCase();
        const nameLower = String(a.productName || "").toLowerCase();

        // Clasificar si es Equipo (ONT, Router, ONU, Switch, Antena, Deco, etc.) o Material/Insumo
        const isEquipment =
          Boolean(a.unitSku || a.itemUnitId) ||
          cat.includes("equipo") ||
          cat.includes("red") ||
          cat.includes("ont") ||
          cat.includes("router") ||
          /\b(ont|onu|router|mesh|switch|antena|cpe|deco|tv\s*box|modem|módem)\b/i.test(nameLower);

        // Buscar serialNumber de la unidad si existe
        let serialOrMac = a.unitSku || "";
        if (prod && Array.isArray(prod.itemUnits) && (a.itemUnitId || a.unitSku)) {
          const unit = prod.itemUnits.find(
            (u) => (a.itemUnitId && u.id === a.itemUnitId) || (a.unitSku && u.sku === a.unitSku)
          );
          if (unit?.serialNumber) {
            serialOrMac = unit.serialNumber;
          }
        }

        return {
          assignmentId: a.id,
          productId: a.productId,
          productName: a.productName,
          productSku: a.productSku,
          category: (a as any).category || "Insumos",
          quantity: Number(a.quantity || 1),
          unit: (prod as any)?.unit || "Und",
          unitSku: a.unitSku || "",
          serialOrMac,
          isEquipment,
          assignedAt: a.assignedAt,
        };
      });

    return reply.send({
      success: true,
      data: {
        all: items,
        equipos: items.filter((i) => i.isEquipment),
        materiales: items.filter((i) => !i.isEquipment),
      },
    });
  });

  // Obtener detalle de un acta
  fastify.get("/actas/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const actas = loadActas(tenantId);
    const acta = actas.find((a) => a.id === id);
    if (!acta) {
      return reply.status(404).send({ success: false, message: "Acta no encontrada" });
    }
    return reply.send({ success: true, data: acta });
  });

  // Crear nueva acta
  fastify.post("/actas", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as Partial<ActaInstalacion>;

    if (!body.cliente?.nombreCompleto || !body.cliente.nombreCompleto.trim()) {
      return reply.status(400).send({
        success: false,
        message: "El Nombre Completo / Razón Social del cliente es obligatorio.",
      });
    }

    const operatorName = request.authUser?.name || "Sistema";
    const created = createActa(tenantId, body, operatorName);
    try { syncInstallationOrderFromActa(tenantId, created); } catch {}
    await ensureTechChatAssignedFromActa(tenantId, created);
    return reply.status(201).send({
      success: true,
      message: `Acta #${created.folioCompleto} creada correctamente`,
      data: created,
    });
  });

  // Editar / actualizar acta existente
  fastify.put("/actas/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const body = (request.body || {}) as Partial<ActaInstalacion>;

    const operatorName = request.authUser?.name || "Sistema";
    const updated = updateActa(tenantId, id, body, operatorName);
    if (!updated) {
      return reply.status(404).send({ success: false, message: "Acta no encontrada" });
    }
    try { syncInstallationOrderFromActa(tenantId, updated); } catch {}
    await ensureTechChatAssignedFromActa(tenantId, updated);
    return reply.send({
      success: true,
      message: `Acta #${updated.folioCompleto} actualizada`,
      data: updated,
    });
  });

  // Eliminar acta
  fastify.delete("/actas/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const ok = deleteActa(tenantId, id);
    if (!ok) {
      return reply.status(404).send({ success: false, message: "Acta no encontrada" });
    }
    return reply.send({ success: true, message: "Acta eliminada correctamente" });
  });

  // Enviar acta por WhatsApp (intenta envío directo por sesión QR si está activa + devuelve enlace wa.me)
  fastify.post("/actas/:id/send-whatsapp", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const body = (request.body || {}) as { phone?: string };
    const actas = loadActas(tenantId);
    const acta = actas.find((a) => a.id === id);

    if (!acta) {
      return reply.status(404).send({ success: false, message: "Acta no encontrada" });
    }

    const tenant = loadTenantsFromDisk().find((t) => t.id === tenantId || t.slug === tenantId);
    const host = request.headers.host || "localhost:3000";
    const protocol = request.protocol || "http";
    const publicUrl = `${protocol}://${host}/acta/${acta.publicToken}`;

    const rawPhone = (body.phone || acta.cliente?.whatsappPrincipal || acta.cliente?.celularAlternativo || "").replace(/\D/g, "");
    const normalizedPhone = rawPhone.length === 9 ? `51${rawPhone}` : rawPhone;

    const textMessage =
      `*ACTA DE INSTALACION #${acta.folioCompleto}*\n` +
      `*${tenant?.name || "TurboNetwork"}*\n\n` +
      `*Cliente:* ${acta.cliente?.nombreCompleto || "--"}\n` +
      `*Fecha:* ${acta.detallesServicio?.fecha || "--"}\n` +
      `*Tipo:* ${acta.detallesServicio?.tipo || "Instalación"}\n` +
      `*Estado:* ${acta.detallesServicio?.estadoFinal || "Finalizada"}\n` +
      `*Tecnico:* ${acta.detallesServicio?.tecnicoNombre || "--"}\n\n` +
      `*Ver / Descargar / Firmar Acta:*\n${publicUrl}`;

    let sentDirect = false;
    if (normalizedPhone.length >= 8) {
      try {
        const res = await sendWhatsAppQrDirectMessage(normalizedPhone, textMessage);
        if (res?.success) sentDirect = true;
      } catch {
        sentDirect = false;
      }
    }

    const waUrl = normalizedPhone.length >= 8
      ? `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(textMessage)}`
      : `https://wa.me/?text=${encodeURIComponent(textMessage)}`;

    return reply.send({
      success: true,
      sentDirect,
      waUrl,
      publicUrl,
      textMessage,
      message: sentDirect
        ? "Acta enviada por WhatsApp directamente"
        : "Enlace de WhatsApp listo para compartir",
    });
  });

  // Firma remota del cliente desde la vista pública (sin login)
  fastify.post("/actas/public/:token/sign", async (request, reply) => {
    const { token } = request.params as { token: string };
    const body = (request.body || {}) as { dataUrl?: string; firmanteNombre?: string; firmanteDni?: string };
    if (!body.dataUrl || !body.dataUrl.startsWith("data:image/")) {
      return reply.status(400).send({ success: false, message: "Firma inválida" });
    }

    const found = findActaByPublicToken(token);
    if (!found) {
      return reply.status(404).send({ success: false, message: "Acta no encontrada" });
    }

    const { tenantId, acta } = found;
    const savedUrl = saveBase64Asset(tenantId, body.dataUrl, "firma_cli_pub");
    const actas = loadActas(tenantId);
    const idx = actas.findIndex((a) => a.id === acta.id);
    if (idx === -1) {
      return reply.status(404).send({ success: false, message: "Acta no encontrada" });
    }

    actas[idx].firmaCliente = {
      imageUrl: savedUrl,
      firmanteNombre: body.firmanteNombre || acta.cliente?.nombreCompleto || "",
      firmanteDni: body.firmanteDni || acta.cliente?.dniRuc || "",
      signedAt: new Date().toISOString(),
    };
    actas[idx].updatedAt = new Date().toISOString();
    saveActas(tenantId, actas);

    return reply.send({ success: true, message: "Firma registrada correctamente", data: actas[idx].firmaCliente });
  });
}
