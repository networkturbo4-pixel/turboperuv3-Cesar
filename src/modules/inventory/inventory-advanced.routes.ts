import { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { resolveTenantId } from "../tenants/tenants.service";
import {
  listFiberSpools,
  createFiberSpool,
  consumeFiberSpool,
  registerOrTransitionAsset,
  findAssetTraceability,
  computeSmartReorderSuggestions,
  createCycleCountSession,
  recordCycleCountScan,
  closeCycleCountSession,
  generateValuatedKardex,
  listToolLoans,
  checkoutCriticalTool,
  returnCriticalTool,
  createQuoteComparison,
  approveQuoteComparison,
  listQuoteComparisons,
} from "./inventory-advanced.service";

const createSpoolSchema = z.object({
  lotCode: z.string().min(2).max(60),
  cableType: z.enum(["drop_1f", "drop_2f", "adss_12f", "adss_24f", "adss_48f", "other"]).default("drop_1f"),
  initialMeters: z.coerce.number().positive(),
  assignedCrew: z.string().optional(),
});

const consumeSpoolSchema = z.object({
  orderId: z.string().optional(),
  technicianName: z.string().min(2),
  usedMeters: z.coerce.number().positive(),
  wasteMeters: z.coerce.number().min(0).optional().default(0),
  notes: z.string().optional(),
});

const serialTransitionSchema = z.object({
  serial: z.string().min(3).max(80),
  mac: z.string().max(40).optional(),
  productName: z.string().max(160).optional(),
  sku: z.string().max(60).optional(),
  stage: z.enum(["purchase", "warehouse", "technician", "customer", "returned", "rma"]),
  holder: z.string().optional(),
  customerId: z.coerce.number().optional(),
  reference: z.string().optional(),
  warrantyUntil: z.string().optional(),
  notes: z.string().optional(),
});

const toolLoanSchema = z.object({
  toolName: z.string().min(2),
  toolSerial: z.string().min(2),
  category: z.enum(["fusionadora", "otdr", "power_meter", "escalera", "taladro", "other"]).default("other"),
  technicianId: z.string().min(1),
  technicianName: z.string().min(2),
  checkoutSignatureDataUrl: z.string().min(10),
  dueReturnDate: z.string().min(8),
});

const quoteCompSchema = z.object({
  title: z.string().min(3).max(160),
  quotes: z
    .array(
      z.object({
        supplierName: z.string().min(2),
        ruc: z.string().optional(),
        totalAmount: z.coerce.number().positive(),
        deliveryDays: z.coerce.number().int().min(0),
        warrantyMonths: z.coerce.number().int().min(0),
        notes: z.string().optional(),
      })
    )
    .min(2),
});

export const inventoryAdvancedRoutes: FastifyPluginAsync = async (fastify) => {
  // 1. Bobinas de fibra drop/troncal
  fastify.get("/inventory/adv/spools", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    return reply.send({ success: true, data: listFiberSpools(tenantId) });
  });

  fastify.post("/inventory/adv/spools", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const parsed = createSpoolSchema.safeParse(request.body || {});
    if (!parsed.success) return reply.status(400).send({ success: false, message: "Datos de bobina inválidos." });
    return reply.status(201).send({ success: true, data: createFiberSpool(tenantId, parsed.data) });
  });

  fastify.post("/inventory/adv/spools/:id/consume", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const parsed = consumeSpoolSchema.safeParse(request.body || {});
    if (!parsed.success) return reply.status(400).send({ success: false, message: "Consumo de metraje inválido." });
    try {
      const updated = consumeFiberSpool(tenantId, id, parsed.data);
      if (!updated) return reply.status(404).send({ success: false, message: "Bobina no encontrada." });
      return reply.send({ success: true, data: updated });
    } catch (err: any) {
      return reply.status(400).send({ success: false, message: err?.message || "Error descontando metraje." });
    }
  });

  // 2. Trazabilidad por Serie / MAC
  fastify.post("/inventory/adv/serials", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const parsed = serialTransitionSchema.safeParse(request.body || {});
    if (!parsed.success) return reply.status(400).send({ success: false, message: "Datos de serie/MAC inválidos." });
    const data = registerOrTransitionAsset(tenantId, {
      ...parsed.data,
      actor: request.authUser?.name || "Almacén",
    });
    return reply.send({ success: true, data });
  });

  fastify.get("/inventory/adv/serials/:code", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { code } = request.params as { code: string };
    const found = findAssetTraceability(tenantId, code);
    if (!found) return reply.status(404).send({ success: false, message: "Serie/MAC no encontrada." });
    return reply.send({ success: true, data: found });
  });

  // 3. Stock mínimo inteligente + sugerencia OC
  fastify.get("/inventory/adv/smart-reorder", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const q = (request.query || {}) as { days?: string };
    const days = Math.min(90, Math.max(7, Number(q.days || 30)));
    return reply.send({ success: true, data: computeSmartReorderSuggestions(tenantId, days) });
  });

  // 4. Conteo cíclico / Inventario físico QR
  fastify.post("/inventory/adv/cycle-counts", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body || {}) as { title?: string };
    const session = createCycleCountSession(
      tenantId,
      body.title || `Inventario Físico ${new Date().toISOString().slice(0, 10)}`,
      request.authUser?.name || "Almacén"
    );
    return reply.status(201).send({ success: true, data: session });
  });

  fastify.post("/inventory/adv/cycle-counts/:id/scan", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const body = (request.body || {}) as { sku?: string; countedQty?: number };
    if (!body.sku || !Number.isFinite(Number(body.countedQty))) {
      return reply.status(400).send({ success: false, message: "sku y countedQty son requeridos." });
    }
    const updated = recordCycleCountScan(tenantId, id, body.sku, Number(body.countedQty));
    if (!updated) return reply.status(404).send({ success: false, message: "Sesión de conteo no encontrada o cerrada." });
    return reply.send({ success: true, data: updated });
  });

  fastify.post("/inventory/adv/cycle-counts/:id/close", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const closed = closeCycleCountSession(tenantId, id);
    if (!closed) return reply.status(404).send({ success: false, message: "Sesión no encontrada." });
    return reply.send({ success: true, data: closed });
  });

  // 5. Kardex valorizado (PEPS / Promedio ponderado) + CSV
  fastify.get("/inventory/adv/kardex/:productKey", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { productKey } = request.params as { productKey: string };
    const q = (request.query || {}) as { method?: string; format?: string };
    const method = q.method === "FIFO" ? "FIFO" : "WEIGHTED_AVG";
    const kardex = generateValuatedKardex(tenantId, productKey, method);

    if (q.format === "csv") {
      const header = "Fecha,Tipo,Referencia,Cantidad,CostoUnitario,CostoTotal,SaldoCant,SaldoCostoUnit,SaldoValor\n";
      const lines = kardex.rows
        .map((r) => `${r.date},${r.type},"${r.reference}",${r.qty},${r.unitCost},${r.totalCost},${r.balanceQty},${r.balanceUnitCost},${r.balanceTotalValue}`)
        .join("\n");
      return reply
        .header("Content-Type", "text/csv; charset=utf-8")
        .header("Content-Disposition", `attachment; filename="kardex-${productKey}-${method}.csv"`)
        .send(header + lines);
    }

    return reply.send({ success: true, data: kardex });
  });

  // 6. Préstamo y devolución de herramientas críticas con firma
  fastify.get("/inventory/adv/tool-loans", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const q = (request.query || {}) as { open?: string };
    return reply.send({ success: true, data: listToolLoans(tenantId, q.open === "1" || q.open === "true") });
  });

  fastify.post("/inventory/adv/tool-loans", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const parsed = toolLoanSchema.safeParse(request.body || {});
    if (!parsed.success) return reply.status(400).send({ success: false, message: "Datos de préstamo y firma requeridos." });
    return reply.status(201).send({ success: true, data: checkoutCriticalTool(tenantId, parsed.data) });
  });

  fastify.post("/inventory/adv/tool-loans/:id/return", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const body = (request.body || {}) as { condition?: "ok" | "damaged" | "lost"; notes?: string; returnSignatureDataUrl?: string };
    const updated = returnCriticalTool(tenantId, id, {
      condition: body.condition || "ok",
      notes: body.notes,
      returnSignatureDataUrl: body.returnSignatureDataUrl,
    });
    if (!updated) return reply.status(404).send({ success: false, message: "Préstamo no encontrado." });
    return reply.send({ success: true, data: updated });
  });

  // 7. Comparador de cotizaciones con aprobación 2FA
  fastify.get("/inventory/adv/quote-comparisons", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    return reply.send({ success: true, data: listQuoteComparisons(tenantId) });
  });

  fastify.post("/inventory/adv/quote-comparisons", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const parsed = quoteCompSchema.safeParse(request.body || {});
    if (!parsed.success) return reply.status(400).send({ success: false, message: "Se requieren al menos 2 cotizaciones válidas." });
    return reply.status(201).send({ success: true, data: createQuoteComparison(tenantId, parsed.data.title, parsed.data.quotes) });
  });

  fastify.post("/inventory/adv/quote-comparisons/:id/approve", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const body = (request.body || {}) as { supplierName?: string; totpCode?: string };
    if (!body.supplierName) return reply.status(400).send({ success: false, message: "supplierName requerido." });
    try {
      const updated = approveQuoteComparison(tenantId, id, {
        supplierName: body.supplierName,
        totpCode: body.totpCode,
        approvedBy: request.authUser?.name || "Gerencia",
      });
      if (!updated) return reply.status(404).send({ success: false, message: "Comparativa no encontrada." });
      return reply.send({ success: true, data: updated });
    } catch (err: any) {
      return reply.status(403).send({ success: false, message: err?.message || "Aprobación rechazada." });
    }
  });
};
