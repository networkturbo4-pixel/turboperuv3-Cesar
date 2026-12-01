import fs from "fs";
import path from "path";
import crypto from "crypto";
import { getTenantFilePath } from "../tenants/tenants.service";
import { calculateHaversineDistance } from "../maps/maps.service";
import { consumeFiberSpool, listFiberSpools } from "../inventory/inventory-advanced.service";
import {
  AuditAlert,
  CableRunEvidence,
  CableType,
  ExpansionOrder,
  ExpansionOrderStatus,
  FieldExpenseCategory,
  FieldExpenseItem,
  LaborBillingMode,
  LaborLogItem,
  MaterialLineItem,
  OrderAuditSummary,
  RouteWaypoint,
  SiteEvidenceCategory,
  SitePhotoEvidence,
  SpoolLastMarkRecord,
} from "./operations.types";

const OPS_UPLOADS_DIR = path.resolve(process.cwd(), "data", "uploads", "operations");

const MIME_TO_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "application/pdf": "pdf",
};

const EXT_TO_MIME: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".pdf": "application/pdf",
};

function readJson<T>(filePath: string, fallback: T): T {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, "utf-8")) as T;
    }
  } catch {}
  return fallback;
}

function writeJson(filePath: string, data: unknown): void {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const tmp = `${filePath}.tmp.${process.pid}.${Date.now()}`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), "utf-8");
  fs.renameSync(tmp, filePath);
}

function round2(n: number): number {
  return Math.round((Number(n) || 0) * 100) / 100;
}

/**
 * Externaliza Data URIs Base64 (fotos de metraje, comprobantes, postes) a disco
 * en data/uploads/operations/ y devuelve la ruta /api/operations/media/<archivo>.
 */
export function externalizeOperationsMedia(rawValue?: string | null, prefix = "ops"): string {
  if (!rawValue || typeof rawValue !== "string") return "";
  const trimmed = rawValue.trim();
  if (!trimmed.startsWith("data:")) return trimmed;

  const match = trimmed.match(
    /^data:(image\/(?:jpeg|jpg|png|webp|gif)|application\/pdf);base64,([A-Za-z0-9+/=\s]+)$/i
  );
  if (!match) return trimmed;

  const mime = match[1].toLowerCase();
  const ext = MIME_TO_EXT[mime] || "jpg";
  const base64Payload = match[2].replace(/\s+/g, "");

  try {
    const buffer = Buffer.from(base64Payload, "base64");
    if (buffer.length === 0 || buffer.length > 15 * 1024 * 1024) {
      return "";
    }
    if (!fs.existsSync(OPS_UPLOADS_DIR)) {
      fs.mkdirSync(OPS_UPLOADS_DIR, { recursive: true });
    }
    const digest = crypto.createHash("sha256").update(buffer).digest("hex").slice(0, 20);
    const safePrefix = prefix.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 14) || "ops";
    const fileName = `${safePrefix}-${digest}.${ext}`;
    const fullPath = path.join(OPS_UPLOADS_DIR, fileName);
    if (!fs.existsSync(fullPath)) {
      fs.writeFileSync(fullPath, buffer);
    }
    return `/api/operations/media/${fileName}`;
  } catch {
    return trimmed;
  }
}

export function resolveOperationsMediaFile(fileName: string): { filePath: string; mimeType: string } | null {
  const cleanName = path.basename(fileName || "");
  if (!/^[a-zA-Z0-9._-]{5,90}$/.test(cleanName)) return null;
  const ext = path.extname(cleanName).toLowerCase();
  const mimeType = EXT_TO_MIME[ext];
  if (!mimeType) return null;

  const fullPath = path.join(OPS_UPLOADS_DIR, cleanName);
  if (!fullPath.startsWith(OPS_UPLOADS_DIR) || !fs.existsSync(fullPath)) {
    return null;
  }
  return { filePath: fullPath, mimeType };
}

function computeRouteMapMeters(waypoints: RouteWaypoint[]): number {
  if (!Array.isArray(waypoints) || waypoints.length < 2) return 0;
  let total = 0;
  for (let i = 1; i < waypoints.length; i++) {
    const prev = waypoints[i - 1];
    const curr = waypoints[i];
    // calculateHaversineDistance espera formato GeoJSON [lng, lat]
    total += calculateHaversineDistance([prev.lng, prev.lat], [curr.lng, curr.lat]);
  }
  return round2(total);
}

export function buildAuditSummary(order: Omit<ExpansionOrder, "audit">): OrderAuditSummary {
  const plannedMeters = round2(order.plannedCableMeters);
  const routeMapMeters = round2(order.routeMapMeters || computeRouteMapMeters(order.routeWaypoints || []));

  const actualCableMeters = round2(
    order.cableRuns.reduce((sum, r) => sum + (Number(r.calculatedMeters) || 0), 0)
  );
  const wasteMeters = round2(
    order.cableRuns.reduce((sum, r) => sum + (Number(r.wasteMeters) || 0), 0)
  );
  const totalCableDispatchedMeters = round2(actualCableMeters + wasteMeters);

  const metersVariance = round2(totalCableDispatchedMeters - plannedMeters);
  const metersVariancePct =
    plannedMeters > 0 ? round2((metersVariance / plannedMeters) * 100) : 0;

  const plannedCableCost = round2(plannedMeters * (Number(order.estimatedCableUnitCost) || 0));
  const plannedMaterialsCost = round2(
    order.materials.reduce((sum, m) => sum + (Number(m.plannedTotal) || 0), 0)
  );
  const plannedOtherBudget = round2(order.plannedOtherBudget || 0);
  const plannedTotalBudget = round2(plannedCableCost + plannedMaterialsCost + plannedOtherBudget);

  const actualCableCost = round2(
    order.cableRuns.reduce((sum, r) => sum + (Number(r.totalCost) || 0), 0)
  );
  const actualMaterialsCost = round2(
    order.materials.reduce((sum, m) => sum + (Number(m.actualTotal) || 0), 0)
  );
  const actualLaborCost = round2(
    order.laborLogs.reduce((sum, l) => sum + (Number(l.totalCost) || 0), 0)
  );
  const actualExpensesCost = round2(
    order.expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0)
  );
  const actualTotalCost = round2(
    actualCableCost + actualMaterialsCost + actualLaborCost + actualExpensesCost
  );

  const costVariance = round2(actualTotalCost - plannedTotalBudget);
  const costVariancePct =
    plannedTotalBudget > 0 ? round2((costVariance / plannedTotalBudget) * 100) : 0;

  const alerts: AuditAlert[] = [];
  const threshold = Math.max(1, Number(order.varianceThresholdPct) || 15);

  if (order.cableRuns.length > 0 && Math.abs(metersVariancePct) > threshold) {
    alerts.push({
      code: "CABLE_VARIANCE_HIGH",
      severity: Math.abs(metersVariancePct) > threshold * 1.5 ? "critical" : "warning",
      message: `Desvío de metraje de cable del ${metersVariancePct > 0 ? "+" : ""}${metersVariancePct}% (${totalCableDispatchedMeters}m reales vs ${plannedMeters}m planificados; umbral ±${threshold}%).`,
    });
  }

  for (const run of order.cableRuns) {
    if (run.hasContinuityAlert) {
      alerts.push({
        code: "SPOOL_CONTINUITY_GAP",
        severity: "critical",
        message: `Salto de secuencia en bobina ${run.spoolLotCode} (tramo "${run.segmentLabel}"): último fin registrado ${run.previousSpoolEndMark}m vs inicio actual ${run.startMeterMark}m (brecha ${run.continuityGapMeters}m).`,
      });
    }
    if (!run.startPhotoUrl || !run.endPhotoUrl) {
      alerts.push({
        code: "MISSING_CABLE_EVIDENCE",
        severity: "critical",
        message: `El tramo "${run.segmentLabel}" no cuenta con ambas fotos de metraje en chaqueta (inicio y fin).`,
      });
    }
  }

  for (const exp of order.expenses) {
    if (!exp.receiptPhotoUrl) {
      alerts.push({
        code: "MISSING_RECEIPT_PHOTO",
        severity: "warning",
        message: `El gasto "${exp.description}" (S/ ${exp.amount.toFixed(2)}) no tiene foto de comprobante adjunta.`,
      });
    }
  }

  if (plannedTotalBudget > 0 && costVariancePct > threshold) {
    alerts.push({
      code: "BUDGET_OVERRUN",
      severity: costVariancePct > threshold * 1.5 ? "critical" : "warning",
      message: `Sobrecosto total del +${costVariancePct}% (S/ ${actualTotalCost.toFixed(2)} real vs S/ ${plannedTotalBudget.toFixed(2)} presupuestado).`,
    });
  }

  const hasCriticalAlerts = alerts.some((a) => a.severity === "critical");
  const auditReady =
    order.cableRuns.length > 0 &&
    order.cableRuns.every((r) => Boolean(r.startPhotoUrl && r.endPhotoUrl)) &&
    !hasCriticalAlerts;

  return {
    plannedMeters,
    routeMapMeters,
    actualCableMeters,
    wasteMeters,
    totalCableDispatchedMeters,
    metersVariance,
    metersVariancePct,
    plannedMaterialsCost,
    plannedCableCost,
    plannedOtherBudget,
    plannedTotalBudget,
    actualCableCost,
    actualMaterialsCost,
    actualLaborCost,
    actualExpensesCost,
    actualTotalCost,
    costVariance,
    costVariancePct,
    cableRunsCount: order.cableRuns.length,
    sitePhotosCount: order.siteEvidences.length,
    expensesCount: order.expenses.length,
    alerts,
    hasCriticalAlerts,
    auditReady,
  };
}

function getOrdersFile(tenantId: string): string {
  return getTenantFilePath(tenantId, "operations_expansion_orders.json");
}

function getSpoolMarksFile(tenantId: string): string {
  return getTenantFilePath(tenantId, "operations_spool_marks.json");
}

function loadOrders(tenantId: string): ExpansionOrder[] {
  const list = readJson<ExpansionOrder[]>(getOrdersFile(tenantId), []);
  return list.map((o) => ({
    ...o,
    audit: buildAuditSummary(o),
  }));
}

function saveOrders(tenantId: string, orders: ExpansionOrder[]): void {
  writeJson(getOrdersFile(tenantId), orders);
}

function loadSpoolMarks(tenantId: string): Record<string, SpoolLastMarkRecord> {
  return readJson<Record<string, SpoolLastMarkRecord>>(getSpoolMarksFile(tenantId), {});
}

function saveSpoolMarks(tenantId: string, map: Record<string, SpoolLastMarkRecord>): void {
  writeJson(getSpoolMarksFile(tenantId), map);
}

function nextOrderCode(existing: ExpansionOrder[]): string {
  const year = new Date().getFullYear();
  const maxNum = existing.reduce((max, o) => {
    const m = String(o.code || "").match(/(\d+)$/);
    return m ? Math.max(max, Number(m[1])) : max;
  }, 0);
  return `EXP-${year}-${String(maxNum + 1).padStart(4, "0")}`;
}

export function listExpansionOrders(
  tenantId: string,
  filters?: { status?: string; search?: string }
) {
  let list = loadOrders(tenantId);
  if (filters?.status && filters.status !== "all") {
    list = list.filter((o) => o.status === filters.status);
  }
  if (filters?.search && filters.search.trim()) {
    const q = filters.search.trim().toLowerCase();
    list = list.filter(
      (o) =>
        o.code.toLowerCase().includes(q) ||
        o.title.toLowerCase().includes(q) ||
        o.zone.toLowerCase().includes(q) ||
        (o.assignedCrew || "").toLowerCase().includes(q)
    );
  }
  return list;
}

export function getOperationsDashboardMetrics(tenantId: string) {
  const all = loadOrders(tenantId);
  const byStatus: Record<ExpansionOrderStatus, number> = {
    preorder: 0,
    approved: 0,
    rejected: 0,
    in_execution: 0,
    pending_audit: 0,
    liquidated: 0,
  };
  let totalPlannedMeters = 0;
  let totalActualMeters = 0;
  let totalPlannedBudget = 0;
  let totalActualCost = 0;
  let ordersWithAlerts = 0;

  for (const o of all) {
    byStatus[o.status] = (byStatus[o.status] || 0) + 1;
    if (o.status !== "rejected") {
      totalPlannedMeters += o.audit.plannedMeters;
      totalActualMeters += o.audit.totalCableDispatchedMeters;
      totalPlannedBudget += o.audit.plannedTotalBudget;
      totalActualCost += o.audit.actualTotalCost;
    }
    if (o.audit.alerts.length > 0) ordersWithAlerts++;
  }

  return {
    totalOrders: all.length,
    byStatus,
    totalPlannedMeters: round2(totalPlannedMeters),
    totalActualMeters: round2(totalActualMeters),
    totalPlannedBudget: round2(totalPlannedBudget),
    totalActualCost: round2(totalActualCost),
    ordersWithAlerts,
  };
}

export function getExpansionOrderById(tenantId: string, id: string): ExpansionOrder | null {
  const list = loadOrders(tenantId);
  return list.find((o) => o.id === id || o.code === id) || null;
}

export function createPreorder(
  tenantId: string,
  input: {
    title: string;
    zone: string;
    description?: string;
    priority?: "low" | "normal" | "high" | "urgent";
    cableType: CableType;
    plannedCableMeters: number;
    estimatedCableUnitCost?: number;
    plannedReserveMeters?: number;
    plannedNapsCount?: number;
    plannedPolesCount?: number;
    plannedOtherBudget?: number;
    varianceThresholdPct?: number;
    routeWaypoints?: RouteWaypoint[];
    materials?: Array<{
      productId?: number;
      sku?: string;
      name: string;
      unit?: string;
      unitCost: number;
      plannedQty: number;
      notes?: string;
    }>;
  },
  actor: string
): ExpansionOrder {
  const orders = loadOrders(tenantId);
  const now = new Date().toISOString();
  const waypoints = Array.isArray(input.routeWaypoints) ? input.routeWaypoints : [];
  const routeMapMeters = computeRouteMapMeters(waypoints);

  const materials: MaterialLineItem[] = (input.materials || []).map((m) => {
    const qty = Math.max(0, Number(m.plannedQty) || 0);
    const cost = Math.max(0, Number(m.unitCost) || 0);
    return {
      id: `mat_${crypto.randomUUID().slice(0, 8)}`,
      productId: m.productId,
      sku: m.sku?.trim() || "",
      name: m.name.trim(),
      unit: m.unit?.trim() || "und",
      unitCost: round2(cost),
      plannedQty: round2(qty),
      dispatchedQty: 0,
      returnedQty: 0,
      actualUsedQty: 0,
      plannedTotal: round2(qty * cost),
      actualTotal: 0,
      notes: m.notes?.trim() || "",
      updatedAt: now,
    };
  });

  const baseOrder: Omit<ExpansionOrder, "audit"> = {
    id: `exp_${crypto.randomUUID().slice(0, 10)}`,
    code: nextOrderCode(orders),
    tenantId,
    title: input.title.trim(),
    zone: input.zone.trim(),
    description: input.description?.trim() || "",
    priority: input.priority || "normal",
    status: "preorder",
    cableType: input.cableType || "adss_12f",
    plannedCableMeters: round2(input.plannedCableMeters),
    estimatedCableUnitCost: round2(input.estimatedCableUnitCost ?? 1.2),
    plannedReserveMeters: round2(input.plannedReserveMeters ?? 0),
    plannedNapsCount: Math.max(0, Math.round(input.plannedNapsCount ?? 0)),
    plannedPolesCount: Math.max(0, Math.round(input.plannedPolesCount ?? 0)),
    plannedOtherBudget: round2(input.plannedOtherBudget ?? 0),
    varianceThresholdPct: Math.max(1, Math.min(100, Number(input.varianceThresholdPct ?? 15))),
    routeWaypoints: waypoints,
    routeMapMeters,
    createdBy: actor,
    createdAt: now,
    updatedAt: now,
    materials,
    cableRuns: [],
    expenses: [],
    laborLogs: [],
    siteEvidences: [],
    timeline: [
      {
        id: `ev_${crypto.randomUUID().slice(0, 8)}`,
        action: "PREORDER_CREATED",
        actor,
        timestamp: now,
        details: `Preorden creada para ${input.zone.trim()} (${round2(input.plannedCableMeters)}m estimados).`,
      },
    ],
  };

  const order: ExpansionOrder = {
    ...baseOrder,
    audit: buildAuditSummary(baseOrder),
  };

  orders.unshift(order);
  saveOrders(tenantId, orders);
  return order;
}

export function approvePreorder(
  tenantId: string,
  id: string,
  input: { approvalNotes?: string; assignedCrew?: string; assignedLead?: string },
  actor: string
): ExpansionOrder {
  const orders = loadOrders(tenantId);
  const idx = orders.findIndex((o) => o.id === id || o.code === id);
  if (idx < 0) throw new Error("Orden de expansión no encontrada.");
  const order = orders[idx];
  if (order.status !== "preorder") {
    throw new Error(`Solo se puede aprobar una orden en estado 'preorder' (actual: ${order.status}).`);
  }

  const now = new Date().toISOString();
  order.status = "approved";
  order.approvedBy = actor;
  order.approvedAt = now;
  order.approvalNotes = input.approvalNotes?.trim() || "";
  if (input.assignedCrew) order.assignedCrew = input.assignedCrew.trim();
  if (input.assignedLead) order.assignedLead = input.assignedLead.trim();
  order.updatedAt = now;
  order.timeline.unshift({
    id: `ev_${crypto.randomUUID().slice(0, 8)}`,
    action: "PREORDER_APPROVED",
    actor,
    timestamp: now,
    details: order.approvalNotes || "Preorden aprobada para ejecución.",
  });
  order.audit = buildAuditSummary(order);
  orders[idx] = order;
  saveOrders(tenantId, orders);
  return order;
}

export function rejectPreorder(
  tenantId: string,
  id: string,
  reason: string,
  actor: string
): ExpansionOrder {
  const orders = loadOrders(tenantId);
  const idx = orders.findIndex((o) => o.id === id || o.code === id);
  if (idx < 0) throw new Error("Orden de expansión no encontrada.");
  const order = orders[idx];
  if (order.status !== "preorder" && order.status !== "approved") {
    throw new Error(`No se puede rechazar una orden en estado '${order.status}'.`);
  }

  const now = new Date().toISOString();
  order.status = "rejected";
  order.rejectedBy = actor;
  order.rejectedAt = now;
  order.rejectionReason = reason.trim();
  order.updatedAt = now;
  order.timeline.unshift({
    id: `ev_${crypto.randomUUID().slice(0, 8)}`,
    action: "PREORDER_REJECTED",
    actor,
    timestamp: now,
    details: reason.trim(),
  });
  order.audit = buildAuditSummary(order);
  orders[idx] = order;
  saveOrders(tenantId, orders);
  return order;
}

export function startExecution(
  tenantId: string,
  id: string,
  input: {
    assignedCrew: string;
    assignedLead?: string;
    autoDispatchPlannedMaterials?: boolean;
    notes?: string;
  },
  actor: string
): ExpansionOrder {
  const orders = loadOrders(tenantId);
  const idx = orders.findIndex((o) => o.id === id || o.code === id);
  if (idx < 0) throw new Error("Orden de expansión no encontrada.");
  const order = orders[idx];
  if (order.status !== "approved") {
    throw new Error(`La orden debe estar aprobada antes de iniciar ejecución (actual: ${order.status}).`);
  }

  const now = new Date().toISOString();
  order.status = "in_execution";
  order.assignedCrew = input.assignedCrew.trim();
  order.assignedLead = input.assignedLead?.trim() || order.assignedLead || actor;
  order.startedAt = now;
  order.updatedAt = now;

  if (input.autoDispatchPlannedMaterials) {
    for (const mat of order.materials) {
      if (mat.dispatchedQty === 0 && mat.plannedQty > 0) {
        mat.dispatchedQty = mat.plannedQty;
        mat.actualUsedQty = round2(Math.max(0, mat.dispatchedQty - mat.returnedQty));
        mat.actualTotal = round2(mat.actualUsedQty * mat.unitCost);
        mat.updatedAt = now;
      }
    }
  }

  order.timeline.unshift({
    id: `ev_${crypto.randomUUID().slice(0, 8)}`,
    action: "EXECUTION_STARTED",
    actor,
    timestamp: now,
    details: `Ejecución iniciada por cuadrilla "${order.assignedCrew}". ${input.notes?.trim() || ""}`.trim(),
  });
  order.audit = buildAuditSummary(order);
  orders[idx] = order;
  saveOrders(tenantId, orders);
  return order;
}

export function recordCableRun(
  tenantId: string,
  id: string,
  input: {
    spoolId?: string;
    spoolLotCode: string;
    cableType?: CableType;
    segmentLabel: string;
    startMeterMark: number;
    endMeterMark: number;
    wasteMeters?: number;
    unitCostPerMeter?: number;
    startPhotoDataUrl: string;
    endPhotoDataUrl: string;
    startGps?: { lat: number; lng: number };
    endGps?: { lat: number; lng: number };
    notes?: string;
  },
  actor: string
): ExpansionOrder {
  const orders = loadOrders(tenantId);
  const idx = orders.findIndex((o) => o.id === id || o.code === id);
  if (idx < 0) throw new Error("Orden de expansión no encontrada.");
  const order = orders[idx];
  if (order.status !== "in_execution" && order.status !== "pending_audit") {
    throw new Error(`Solo se pueden registrar tramos de cable cuando la orden está en ejecución (actual: ${order.status}).`);
  }

  const startPhotoUrl = externalizeOperationsMedia(input.startPhotoDataUrl, "cable_ini");
  const endPhotoUrl = externalizeOperationsMedia(input.endPhotoDataUrl, "cable_fin");
  if (!startPhotoUrl || !endPhotoUrl) {
    throw new Error("Las fotos del metraje inicial y final en la chaqueta del cable son obligatorias.");
  }

  const startMark = round2(input.startMeterMark);
  const endMark = round2(input.endMeterMark);
  const calculatedMeters = round2(Math.abs(endMark - startMark));
  if (calculatedMeters <= 0) {
    throw new Error("El metraje final debe ser distinto al metraje inicial para calcular el consumo.");
  }

  const wasteMeters = round2(Math.max(0, input.wasteMeters || 0));
  const unitCost = round2(
    input.unitCostPerMeter !== undefined ? input.unitCostPerMeter : order.estimatedCableUnitCost
  );
  const totalCost = round2((calculatedMeters + wasteMeters) * unitCost);

  const normalizedLot = input.spoolLotCode.trim().toUpperCase();
  const spoolKey = (input.spoolId || normalizedLot).trim().toUpperCase();
  const spoolMarks = loadSpoolMarks(tenantId);
  const prevRecord = spoolMarks[spoolKey];

  let continuityGapMeters = 0;
  let hasContinuityAlert = false;
  if (prevRecord) {
    continuityGapMeters = round2(Math.abs(startMark - prevRecord.lastEndMark));
    // Tolerancia de hasta 2 metros por puntas de corte / pelado
    hasContinuityAlert = continuityGapMeters > 2;
  }

  // Sincronizar descuento automático con Bobinas de Inventario si la bobina existe
  const allSpools = listFiberSpools(tenantId);
  const matchedSpool = allSpools.find(
    (s) =>
      (input.spoolId && s.id === input.spoolId) ||
      s.lotCode.toUpperCase() === normalizedLot
  );
  if (matchedSpool) {
    consumeFiberSpool(tenantId, matchedSpool.id, {
      orderId: order.code,
      technicianName: actor,
      usedMeters: calculatedMeters,
      wasteMeters,
      notes: `Tramo "${input.segmentLabel}" (${startMark}m -> ${endMark}m)`,
    });
  }

  const now = new Date().toISOString();
  const run: CableRunEvidence = {
    id: `run_${crypto.randomUUID().slice(0, 8)}`,
    spoolId: matchedSpool?.id || input.spoolId,
    spoolLotCode: normalizedLot,
    cableType: input.cableType || order.cableType,
    segmentLabel: input.segmentLabel.trim(),
    startMeterMark: startMark,
    endMeterMark: endMark,
    calculatedMeters,
    wasteMeters,
    unitCostPerMeter: unitCost,
    totalCost,
    startPhotoUrl,
    endPhotoUrl,
    startGps: input.startGps,
    endGps: input.endGps,
    previousSpoolEndMark: prevRecord ? prevRecord.lastEndMark : null,
    continuityGapMeters,
    hasContinuityAlert,
    recordedBy: actor,
    recordedAt: now,
    notes: input.notes?.trim() || "",
  };

  order.cableRuns.unshift(run);

  // Actualizar última marca de chaqueta de la bobina
  spoolMarks[spoolKey] = {
    spoolKey,
    lotCode: normalizedLot,
    lastEndMark: endMark,
    lastOrderId: order.id,
    lastOrderCode: order.code,
    updatedAt: now,
  };
  saveSpoolMarks(tenantId, spoolMarks);

  order.audit = buildAuditSummary(order);
  if (order.audit.hasCriticalAlerts) {
    order.status = "pending_audit";
  }

  order.updatedAt = now;
  order.timeline.unshift({
    id: `ev_${crypto.randomUUID().slice(0, 8)}`,
    action: "CABLE_RUN_RECORDED",
    actor,
    timestamp: now,
    details: `Tramo "${run.segmentLabel}" (${normalizedLot}): ${startMark}m → ${endMark}m = ${calculatedMeters}m (+${wasteMeters}m merma).${
      hasContinuityAlert ? ` ⚠️ Salto de secuencia detectado (${continuityGapMeters}m).` : ""
    }`,
  });

  orders[idx] = order;
  saveOrders(tenantId, orders);
  return order;
}

export function updateMaterialConsumption(
  tenantId: string,
  id: string,
  input: {
    materialId?: string;
    productId?: number;
    sku?: string;
    name?: string;
    unit?: string;
    unitCost?: number;
    dispatchedQty: number;
    returnedQty?: number;
    evidencePhotoDataUrl?: string;
    notes?: string;
  },
  actor: string
): ExpansionOrder {
  const orders = loadOrders(tenantId);
  const idx = orders.findIndex((o) => o.id === id || o.code === id);
  if (idx < 0) throw new Error("Orden de expansión no encontrada.");
  const order = orders[idx];
  if (order.status !== "in_execution" && order.status !== "pending_audit") {
    throw new Error(`Solo se pueden actualizar materiales en ejecución (actual: ${order.status}).`);
  }

  const now = new Date().toISOString();
  const dispatched = round2(Math.max(0, input.dispatchedQty));
  const returned = round2(Math.max(0, input.returnedQty || 0));
  if (returned > dispatched) {
    throw new Error("La cantidad devuelta no puede ser mayor a la cantidad despachada.");
  }
  const actualUsed = round2(dispatched - returned);
  const evidencePhotoUrl = input.evidencePhotoDataUrl
    ? externalizeOperationsMedia(input.evidencePhotoDataUrl, "mat_ev")
    : undefined;

  let target = input.materialId
    ? order.materials.find((m) => m.id === input.materialId)
    : undefined;

  if (target) {
    target.dispatchedQty = dispatched;
    target.returnedQty = returned;
    target.actualUsedQty = actualUsed;
    if (input.unitCost !== undefined) target.unitCost = round2(Math.max(0, input.unitCost));
    target.actualTotal = round2(actualUsed * target.unitCost);
    if (evidencePhotoUrl) target.evidencePhotoUrl = evidencePhotoUrl;
    if (input.notes !== undefined) target.notes = input.notes.trim();
    target.updatedAt = now;
  } else {
    if (!input.name || !input.name.trim()) {
      throw new Error("Debe indicar el nombre del material adicional.");
    }
    const unitCost = round2(Math.max(0, input.unitCost || 0));
    target = {
      id: `mat_${crypto.randomUUID().slice(0, 8)}`,
      productId: input.productId,
      sku: input.sku?.trim() || "",
      name: input.name.trim(),
      unit: input.unit?.trim() || "und",
      unitCost,
      plannedQty: 0,
      dispatchedQty: dispatched,
      returnedQty: returned,
      actualUsedQty: actualUsed,
      plannedTotal: 0,
      actualTotal: round2(actualUsed * unitCost),
      evidencePhotoUrl,
      notes: input.notes?.trim() || "",
      updatedAt: now,
    };
    order.materials.push(target);
  }

  order.updatedAt = now;
  order.timeline.unshift({
    id: `ev_${crypto.randomUUID().slice(0, 8)}`,
    action: "MATERIAL_UPDATED",
    actor,
    timestamp: now,
    details: `${target.name}: despachado ${dispatched}, devuelto ${returned} → consumo neto ${actualUsed} ${target.unit} (S/ ${target.actualTotal.toFixed(2)}).`,
  });
  order.audit = buildAuditSummary(order);
  orders[idx] = order;
  saveOrders(tenantId, orders);
  return order;
}

export function addFieldExpense(
  tenantId: string,
  id: string,
  input: {
    category: FieldExpenseCategory;
    description: string;
    amount: number;
    receiptNumber?: string;
    receiptPhotoDataUrl: string;
  },
  actor: string
): ExpansionOrder {
  const orders = loadOrders(tenantId);
  const idx = orders.findIndex((o) => o.id === id || o.code === id);
  if (idx < 0) throw new Error("Orden de expansión no encontrada.");
  const order = orders[idx];
  if (order.status !== "in_execution" && order.status !== "pending_audit") {
    throw new Error(`Solo se pueden registrar gastos durante la ejecución (actual: ${order.status}).`);
  }

  const receiptPhotoUrl = externalizeOperationsMedia(input.receiptPhotoDataUrl, "recibo");
  if (!receiptPhotoUrl) {
    throw new Error("La foto o PDF del comprobante (boleta/factura) es obligatoria.");
  }

  const now = new Date().toISOString();
  const expense: FieldExpenseItem = {
    id: `gto_${crypto.randomUUID().slice(0, 8)}`,
    category: input.category,
    description: input.description.trim(),
    amount: round2(input.amount),
    receiptNumber: input.receiptNumber?.trim() || "",
    receiptPhotoUrl,
    recordedBy: actor,
    recordedAt: now,
  };

  order.expenses.unshift(expense);
  order.updatedAt = now;
  order.timeline.unshift({
    id: `ev_${crypto.randomUUID().slice(0, 8)}`,
    action: "EXPENSE_ADDED",
    actor,
    timestamp: now,
    details: `Gasto (${expense.category}): ${expense.description} — S/ ${expense.amount.toFixed(2)} (${expense.receiptNumber || "con comprobante"}).`,
  });
  order.audit = buildAuditSummary(order);
  orders[idx] = order;
  saveOrders(tenantId, orders);
  return order;
}

export function addLaborLog(
  tenantId: string,
  id: string,
  input: {
    technicianName: string;
    role?: string;
    mode: LaborBillingMode;
    quantity: number;
    rate: number;
    notes?: string;
    gpsLat?: number;
    gpsLng?: number;
  },
  actor: string
): ExpansionOrder {
  const orders = loadOrders(tenantId);
  const idx = orders.findIndex((o) => o.id === id || o.code === id);
  if (idx < 0) throw new Error("Orden de expansión no encontrada.");
  const order = orders[idx];
  if (order.status !== "in_execution" && order.status !== "pending_audit") {
    throw new Error(`Solo se puede registrar mano de obra durante la ejecución (actual: ${order.status}).`);
  }

  const now = new Date().toISOString();
  const qty = round2(Math.max(0, input.quantity));
  const rate = round2(Math.max(0, input.rate));
  const totalCost = round2(qty * rate);

  const log: LaborLogItem = {
    id: `lab_${crypto.randomUUID().slice(0, 8)}`,
    technicianName: input.technicianName.trim(),
    role: input.role?.trim() || "Técnico Planta Externa",
    mode: input.mode,
    quantity: qty,
    rate,
    totalCost,
    notes: input.notes?.trim() || "",
    gpsLat: input.gpsLat,
    gpsLng: input.gpsLng,
    recordedAt: now,
  };

  order.laborLogs.unshift(log);
  order.updatedAt = now;
  order.timeline.unshift({
    id: `ev_${crypto.randomUUID().slice(0, 8)}`,
    action: "LABOR_LOGGED",
    actor,
    timestamp: now,
    details: `Mano de obra (${log.technicianName}): ${qty} × S/ ${rate.toFixed(2)} = S/ ${totalCost.toFixed(2)}.`,
  });
  order.audit = buildAuditSummary(order);
  orders[idx] = order;
  saveOrders(tenantId, orders);
  return order;
}

export function addSitePhotoEvidence(
  tenantId: string,
  id: string,
  input: {
    category: SiteEvidenceCategory;
    label: string;
    photoDataUrl: string;
    lat?: number;
    lng?: number;
    opticalPowerDbm?: number;
    notes?: string;
  },
  actor: string
): ExpansionOrder {
  const orders = loadOrders(tenantId);
  const idx = orders.findIndex((o) => o.id === id || o.code === id);
  if (idx < 0) throw new Error("Orden de expansión no encontrada.");
  const order = orders[idx];
  if (order.status !== "in_execution" && order.status !== "pending_audit") {
    throw new Error(`Solo se pueden adjuntar evidencias durante la ejecución (actual: ${order.status}).`);
  }

  const photoUrl = externalizeOperationsMedia(input.photoDataUrl, "sitio");
  if (!photoUrl) {
    throw new Error("Debe adjuntar una imagen válida de evidencia.");
  }

  const now = new Date().toISOString();
  const ev: SitePhotoEvidence = {
    id: `pic_${crypto.randomUUID().slice(0, 8)}`,
    category: input.category,
    label: input.label.trim(),
    photoUrl,
    lat: input.lat,
    lng: input.lng,
    opticalPowerDbm: input.opticalPowerDbm,
    capturedBy: actor,
    capturedAt: now,
    notes: input.notes?.trim() || "",
  };

  order.siteEvidences.unshift(ev);
  order.updatedAt = now;
  order.timeline.unshift({
    id: `ev_${crypto.randomUUID().slice(0, 8)}`,
    action: "SITE_EVIDENCE_ADDED",
    actor,
    timestamp: now,
    details: `Evidencia [${ev.category}]: ${ev.label}${
      ev.opticalPowerDbm !== undefined ? ` (${ev.opticalPowerDbm} dBm)` : ""
    }.`,
  });
  order.audit = buildAuditSummary(order);
  orders[idx] = order;
  saveOrders(tenantId, orders);
  return order;
}

export function liquidateOrder(
  tenantId: string,
  id: string,
  input: { liquidationNotes?: string; supervisorOverrideReason?: string },
  actor: string
): ExpansionOrder {
  const orders = loadOrders(tenantId);
  const idx = orders.findIndex((o) => o.id === id || o.code === id);
  if (idx < 0) throw new Error("Orden de expansión no encontrada.");
  const order = orders[idx];
  if (order.status !== "in_execution" && order.status !== "pending_audit") {
    throw new Error(`Solo se pueden liquidar órdenes en ejecución o en auditoría (actual: ${order.status}).`);
  }

  order.audit = buildAuditSummary(order);
  if (order.cableRuns.length === 0 && !input.supervisorOverrideReason?.trim()) {
    throw new Error(
      "Debe registrar al menos un tramo de cable con fotos de metraje antes de liquidar (o indicar justificación de supervisor)."
    );
  }
  if (order.audit.hasCriticalAlerts && !input.supervisorOverrideReason?.trim()) {
    throw new Error(
      "La orden tiene alertas críticas de auditoría (desvío alto de metraje o salto de secuencia en bobina). Ingrese una justificación de supervisor para liquidar."
    );
  }

  const now = new Date().toISOString();
  order.status = "liquidated";
  order.liquidatedAt = now;
  order.liquidatedBy = actor;
  order.liquidationNotes = input.liquidationNotes?.trim() || "";
  if (input.supervisorOverrideReason?.trim()) {
    order.supervisorOverrideReason = input.supervisorOverrideReason.trim();
  }
  order.updatedAt = now;
  order.timeline.unshift({
    id: `ev_${crypto.randomUUID().slice(0, 8)}`,
    action: "ORDER_LIQUIDATED",
    actor,
    timestamp: now,
    details: `Obra liquidada. Cable real: ${order.audit.totalCableDispatchedMeters}m (vs ${order.audit.plannedMeters}m plan). Costo real: S/ ${order.audit.actualTotalCost.toFixed(2)} (vs S/ ${order.audit.plannedTotalBudget.toFixed(2)} plan).`,
  });
  order.audit = buildAuditSummary(order);
  orders[idx] = order;
  saveOrders(tenantId, orders);
  return order;
}
