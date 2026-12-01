import fs from "fs";
import { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { resolveTenantId } from "../tenants/tenants.service";
import {
  listExpansionOrders,
  getOperationsDashboardMetrics,
  getExpansionOrderById,
  createPreorder,
  approvePreorder,
  rejectPreorder,
  startExecution,
  recordCableRun,
  updateMaterialConsumption,
  addFieldExpense,
  addLaborLog,
  addSitePhotoEvidence,
  liquidateOrder,
  resolveOperationsMediaFile,
} from "./operations.service";

const cableTypeEnum = z.enum([
  "drop_1f",
  "drop_2f",
  "adss_12f",
  "adss_24f",
  "adss_48f",
  "other",
]);

const createPreorderSchema = z.object({
  title: z.string().min(3).max(180),
  zone: z.string().min(2).max(160),
  description: z.string().max(1000).optional(),
  priority: z.enum(["low", "normal", "high", "urgent"]).optional().default("normal"),
  cableType: cableTypeEnum.default("adss_12f"),
  plannedCableMeters: z.coerce.number().positive(),
  estimatedCableUnitCost: z.coerce.number().min(0).optional().default(1.2),
  plannedReserveMeters: z.coerce.number().min(0).optional().default(0),
  plannedNapsCount: z.coerce.number().int().min(0).optional().default(0),
  plannedPolesCount: z.coerce.number().int().min(0).optional().default(0),
  plannedOtherBudget: z.coerce.number().min(0).optional().default(0),
  varianceThresholdPct: z.coerce.number().min(1).max(100).optional().default(15),
  routeWaypoints: z
    .array(
      z.object({
        lat: z.coerce.number().min(-90).max(90),
        lng: z.coerce.number().min(-180).max(180),
        label: z.string().max(120).optional(),
      })
    )
    .optional(),
  materials: z
    .array(
      z.object({
        productId: z.coerce.number().optional(),
        sku: z.string().max(60).optional(),
        name: z.string().min(2).max(160),
        unit: z.string().max(30).optional().default("und"),
        unitCost: z.coerce.number().min(0).default(0),
        plannedQty: z.coerce.number().min(0),
        notes: z.string().max(300).optional(),
      })
    )
    .optional(),
});

const approveSchema = z.object({
  approvalNotes: z.string().max(500).optional(),
  assignedCrew: z.string().max(120).optional(),
  assignedLead: z.string().max(120).optional(),
});

const rejectSchema = z.object({
  reason: z.string().min(3).max(500),
});

const startExecutionSchema = z.object({
  assignedCrew: z.string().min(2).max(120),
  assignedLead: z.string().max(120).optional(),
  autoDispatchPlannedMaterials: z.boolean().optional().default(true),
  notes: z.string().max(500).optional(),
});

const cableRunSchema = z.object({
  spoolId: z.string().max(80).optional(),
  spoolLotCode: z.string().min(2).max(80),
  cableType: cableTypeEnum.optional(),
  segmentLabel: z.string().min(2).max(160),
  startMeterMark: z.coerce.number().min(0),
  endMeterMark: z.coerce.number().min(0),
  wasteMeters: z.coerce.number().min(0).optional().default(0),
  unitCostPerMeter: z.coerce.number().min(0).optional(),
  startPhotoDataUrl: z.string().min(10),
  endPhotoDataUrl: z.string().min(10),
  startGps: z
    .object({
      lat: z.coerce.number().min(-90).max(90),
      lng: z.coerce.number().min(-180).max(180),
    })
    .optional(),
  endGps: z
    .object({
      lat: z.coerce.number().min(-90).max(90),
      lng: z.coerce.number().min(-180).max(180),
    })
    .optional(),
  notes: z.string().max(500).optional(),
});

const materialUpdateSchema = z.object({
  materialId: z.string().max(60).optional(),
  productId: z.coerce.number().optional(),
  sku: z.string().max(60).optional(),
  name: z.string().max(160).optional(),
  unit: z.string().max(30).optional(),
  unitCost: z.coerce.number().min(0).optional(),
  dispatchedQty: z.coerce.number().min(0),
  returnedQty: z.coerce.number().min(0).optional().default(0),
  evidencePhotoDataUrl: z.string().optional(),
  notes: z.string().max(400).optional(),
});

const fieldExpenseSchema = z.object({
  category: z.enum(["viaticos", "alquiler_equipo", "permisos", "ferreteria", "transporte", "otros"]),
  description: z.string().min(2).max(240),
  amount: z.coerce.number().positive(),
  receiptNumber: z.string().max(80).optional(),
  receiptPhotoDataUrl: z.string().min(10),
});

const laborLogSchema = z.object({
  technicianName: z.string().min(2).max(120),
  role: z.string().max(80).optional(),
  mode: z.enum(["hourly", "per_meter", "fixed"]).default("hourly"),
  quantity: z.coerce.number().positive(),
  rate: z.coerce.number().min(0),
  notes: z.string().max(400).optional(),
  gpsLat: z.coerce.number().min(-90).max(90).optional(),
  gpsLng: z.coerce.number().min(-180).max(180).optional(),
});

const siteEvidenceSchema = z.object({
  category: z.enum([
    "pole",
    "nap_box",
    "splice_closure",
    "reserve_loop",
    "power_meter",
    "route_start",
    "route_end",
    "other",
  ]),
  label: z.string().min(2).max(160),
  photoDataUrl: z.string().min(10),
  lat: z.coerce.number().min(-90).max(90).optional(),
  lng: z.coerce.number().min(-180).max(180).optional(),
  opticalPowerDbm: z.coerce.number().min(-45).max(10).optional(),
  notes: z.string().max(400).optional(),
});

const liquidateSchema = z.object({
  liquidationNotes: z.string().max(800).optional(),
  supervisorOverrideReason: z.string().max(500).optional(),
});

export const operationsRoutes: FastifyPluginAsync = async (fastify) => {
  // Servir archivos de evidencia fotográfica / comprobantes de obras
  fastify.get("/operations/media/:fileName", async (request, reply) => {
    const { fileName } = request.params as { fileName: string };
    const resolved = resolveOperationsMediaFile(fileName);
    if (!resolved) {
      return reply.status(404).send({ success: false, message: "Evidencia no encontrada." });
    }
    return reply
      .type(resolved.mimeType)
      .header("Cache-Control", "private, max-age=86400")
      .send(fs.createReadStream(resolved.filePath));
  });

  // Listar preórdenes y órdenes de expansión + KPIs resumen
  fastify.get("/operations/orders", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const query = (request.query || {}) as { status?: string; search?: string };
    const orders = listExpansionOrders(tenantId, query);
    const metrics = getOperationsDashboardMetrics(tenantId);
    return reply.send({ success: true, data: orders, metrics });
  });

  // Detalle completo de una orden de expansión (con auditoría y evidencias)
  fastify.get("/operations/orders/:id", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const order = getExpansionOrderById(tenantId, id);
    if (!order) {
      return reply.status(404).send({ success: false, message: "Orden de expansión no encontrada." });
    }
    return reply.send({ success: true, data: order });
  });

  // 1. Crear Preorden de Expansión
  fastify.post("/operations/preorders", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const parsed = createPreorderSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({
        success: false,
        message: "Datos de preorden inválidos.",
        errors: parsed.error.flatten(),
      });
    }
    const actor = request.authUser?.name || "Operaciones";
    const order = createPreorder(tenantId, parsed.data, actor);
    return reply.status(201).send({ success: true, data: order });
  });

  // 2. Aprobar Preorden
  fastify.post("/operations/orders/:id/approve", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const parsed = approveSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Datos de aprobación inválidos." });
    }
    try {
      const actor = request.authUser?.name || "Supervisor";
      const order = approvePreorder(tenantId, id, parsed.data, actor);
      return reply.send({ success: true, data: order });
    } catch (err: any) {
      return reply.status(400).send({ success: false, message: err?.message || "No se pudo aprobar la preorden." });
    }
  });

  // 3. Rechazar Preorden
  fastify.post("/operations/orders/:id/reject", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const parsed = rejectSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Debe indicar un motivo de rechazo." });
    }
    try {
      const actor = request.authUser?.name || "Supervisor";
      const order = rejectPreorder(tenantId, id, parsed.data.reason, actor);
      return reply.send({ success: true, data: order });
    } catch (err: any) {
      return reply.status(400).send({ success: false, message: err?.message || "No se pudo rechazar la preorden." });
    }
  });

  // 4. Iniciar Ejecución en Campo
  fastify.post("/operations/orders/:id/start", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const parsed = startExecutionSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Debe asignar una cuadrilla para iniciar ejecución." });
    }
    try {
      const actor = request.authUser?.name || "Despacho";
      const order = startExecution(tenantId, id, parsed.data, actor);
      return reply.send({ success: true, data: order });
    } catch (err: any) {
      return reply.status(400).send({ success: false, message: err?.message || "No se pudo iniciar la ejecución." });
    }
  });

  // 5. Registrar Tramo de Cableado con Evidencia de Chaqueta (Inicio y Fin)
  fastify.post("/operations/orders/:id/cable-runs", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const parsed = cableRunSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({
        success: false,
        message: "Datos de tramo de cable inválidos. Adjunte metraje y fotos de chaqueta inicio/fin.",
        errors: parsed.error.flatten(),
      });
    }
    try {
      const actor = request.authUser?.name || "Técnico";
      const order = recordCableRun(tenantId, id, parsed.data, actor);
      return reply.status(201).send({ success: true, data: order });
    } catch (err: any) {
      return reply.status(400).send({ success: false, message: err?.message || "Error registrando tramo de cable." });
    }
  });

  // 6. Actualizar Consumo / Devolución de Materiales
  fastify.post("/operations/orders/:id/materials", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const parsed = materialUpdateSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Datos de material inválidos." });
    }
    try {
      const actor = request.authUser?.name || "Almacén / Campo";
      const order = updateMaterialConsumption(tenantId, id, parsed.data, actor);
      return reply.send({ success: true, data: order });
    } catch (err: any) {
      return reply.status(400).send({ success: false, message: err?.message || "Error actualizando material." });
    }
  });

  // 7. Registrar Gasto Adicional de Campo con Comprobante
  fastify.post("/operations/orders/:id/expenses", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const parsed = fieldExpenseSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({
        success: false,
        message: "Datos de gasto inválidos. Adjunte foto/PDF del comprobante.",
      });
    }
    try {
      const actor = request.authUser?.name || "Técnico";
      const order = addFieldExpense(tenantId, id, parsed.data, actor);
      return reply.status(201).send({ success: true, data: order });
    } catch (err: any) {
      return reply.status(400).send({ success: false, message: err?.message || "Error registrando gasto." });
    }
  });

  // 8. Registrar Mano de Obra
  fastify.post("/operations/orders/:id/labor", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const parsed = laborLogSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Datos de mano de obra inválidos." });
    }
    try {
      const actor = request.authUser?.name || "Supervisor";
      const order = addLaborLog(tenantId, id, parsed.data, actor);
      return reply.status(201).send({ success: true, data: order });
    } catch (err: any) {
      return reply.status(400).send({ success: false, message: err?.message || "Error registrando mano de obra." });
    }
  });

  // 9. Adjuntar Foto Geolocalizada de Obra (Poste, NAP, Reserva, OPM)
  fastify.post("/operations/orders/:id/evidences", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const parsed = siteEvidenceSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Datos de evidencia fotográfica inválidos." });
    }
    try {
      const actor = request.authUser?.name || "Técnico";
      const order = addSitePhotoEvidence(tenantId, id, parsed.data, actor);
      return reply.status(201).send({ success: true, data: order });
    } catch (err: any) {
      return reply.status(400).send({ success: false, message: err?.message || "Error guardando evidencia." });
    }
  });

  // 10. Liquidar y Cerrar Orden de Expansión
  fastify.post("/operations/orders/:id/liquidate", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const { id } = request.params as { id: string };
    const parsed = liquidateSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({ success: false, message: "Datos de liquidación inválidos." });
    }
    try {
      const actor = request.authUser?.name || "Supervisor";
      const order = liquidateOrder(tenantId, id, parsed.data, actor);
      return reply.send({ success: true, data: order });
    } catch (err: any) {
      return reply.status(400).send({ success: false, message: err?.message || "No se pudo liquidar la obra." });
    }
  });
};
