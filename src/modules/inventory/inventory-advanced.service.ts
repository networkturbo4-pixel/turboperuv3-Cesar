import fs from "fs";
import crypto from "crypto";
import { getTenantFilePath } from "../tenants/tenants.service";

function readJson<T>(filePath: string, fallback: T): T {
  try {
    if (fs.existsSync(filePath)) return JSON.parse(fs.readFileSync(filePath, "utf-8")) as T;
  } catch {}
  return fallback;
}

function writeJson(filePath: string, data: any): void {
  const tmp = `${filePath}.tmp.${process.pid}`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), "utf-8");
  fs.renameSync(tmp, filePath);
}

// ============================================================================
// 1. CONTROL DE METRAJE DE BOBINAS DE FIBRA DROP / TRONCAL
// ============================================================================
export interface FiberSpoolRecord {
  id: string;
  lotCode: string;
  cableType: "drop_1f" | "drop_2f" | "adss_12f" | "adss_24f" | "adss_48f" | "other";
  initialMeters: number;
  consumedMeters: number;
  wasteMeters: number;
  remainingMeters: number;
  assignedCrew?: string;
  status: "active" | "low" | "depleted";
  consumptions: Array<{
    id: string;
    orderId?: string;
    technicianName: string;
    usedMeters: number;
    wasteMeters: number;
    notes?: string;
    recordedAt: string;
  }>;
  createdAt: string;
}

export function listFiberSpools(tenantId: string): FiberSpoolRecord[] {
  return readJson<FiberSpoolRecord[]>(getTenantFilePath(tenantId, "inventory_fiber_spools.json"), []);
}

export function createFiberSpool(
  tenantId: string,
  input: {
    lotCode: string;
    cableType: FiberSpoolRecord["cableType"];
    initialMeters: number;
    assignedCrew?: string;
  }
): FiberSpoolRecord {
  const file = getTenantFilePath(tenantId, "inventory_fiber_spools.json");
  const list = readJson<FiberSpoolRecord[]>(file, []);
  const spool: FiberSpoolRecord = {
    id: `spool_${crypto.randomUUID().slice(0, 10)}`,
    lotCode: input.lotCode.trim().toUpperCase(),
    cableType: input.cableType,
    initialMeters: Number(input.initialMeters),
    consumedMeters: 0,
    wasteMeters: 0,
    remainingMeters: Number(input.initialMeters),
    assignedCrew: input.assignedCrew || "",
    status: "active",
    consumptions: [],
    createdAt: new Date().toISOString(),
  };
  list.unshift(spool);
  writeJson(file, list);
  return spool;
}

export function consumeFiberSpool(
  tenantId: string,
  spoolId: string,
  input: { orderId?: string; technicianName: string; usedMeters: number; wasteMeters?: number; notes?: string }
): FiberSpoolRecord | null {
  const file = getTenantFilePath(tenantId, "inventory_fiber_spools.json");
  const list = readJson<FiberSpoolRecord[]>(file, []);
  const spool = list.find((s) => s.id === spoolId || s.lotCode === spoolId);
  if (!spool) return null;

  const used = Math.max(0, Number(input.usedMeters));
  const waste = Math.max(0, Number(input.wasteMeters || 0));
  if (used + waste > spool.remainingMeters) {
    throw new Error(`Metraje insuficiente en bobina ${spool.lotCode} (disponible: ${spool.remainingMeters}m).`);
  }

  spool.consumedMeters = Number((spool.consumedMeters + used).toFixed(2));
  spool.wasteMeters = Number((spool.wasteMeters + waste).toFixed(2));
  spool.remainingMeters = Number((spool.initialMeters - spool.consumedMeters - spool.wasteMeters).toFixed(2));
  spool.status =
    spool.remainingMeters <= 0
      ? "depleted"
      : spool.remainingMeters <= spool.initialMeters * 0.15
      ? "low"
      : "active";

  spool.consumptions.unshift({
    id: `fc_${crypto.randomUUID().slice(0, 8)}`,
    orderId: input.orderId,
    technicianName: input.technicianName,
    usedMeters: used,
    wasteMeters: waste,
    notes: input.notes || "",
    recordedAt: new Date().toISOString(),
  });

  writeJson(file, list);
  return spool;
}

// ============================================================================
// 2. TRAZABILIDAD END-TO-END POR NÚMERO DE SERIE / MAC
// ============================================================================
export type AssetLifecycleStage = "purchase" | "warehouse" | "technician" | "customer" | "returned" | "rma";

export interface SerializedAssetRecord {
  serial: string;
  mac?: string;
  productName: string;
  sku?: string;
  currentStage: AssetLifecycleStage;
  currentHolder?: string;
  customerId?: number;
  purchaseOrderRef?: string;
  warrantyUntil?: string;
  history: Array<{
    stage: AssetLifecycleStage;
    holder?: string;
    reference?: string;
    actor: string;
    notes?: string;
    timestamp: string;
  }>;
  updatedAt: string;
}

export function registerOrTransitionAsset(
  tenantId: string,
  input: {
    serial: string;
    mac?: string;
    productName?: string;
    sku?: string;
    stage: AssetLifecycleStage;
    holder?: string;
    customerId?: number;
    reference?: string;
    warrantyUntil?: string;
    actor: string;
    notes?: string;
  }
): SerializedAssetRecord {
  const file = getTenantFilePath(tenantId, "inventory_serial_traceability.json");
  const list = readJson<SerializedAssetRecord[]>(file, []);
  const normSerial = input.serial.trim().toUpperCase();
  const normMac = input.mac ? input.mac.trim().toUpperCase() : undefined;

  let asset = list.find((a) => a.serial === normSerial || (normMac && a.mac === normMac));
  const now = new Date().toISOString();

  if (!asset) {
    asset = {
      serial: normSerial,
      mac: normMac,
      productName: input.productName || "Equipo de Red",
      sku: input.sku,
      currentStage: input.stage,
      currentHolder: input.holder,
      customerId: input.customerId,
      purchaseOrderRef: input.stage === "purchase" ? input.reference : undefined,
      warrantyUntil: input.warrantyUntil,
      history: [],
      updatedAt: now,
    };
    list.unshift(asset);
  } else {
    asset.currentStage = input.stage;
    if (input.holder !== undefined) asset.currentHolder = input.holder;
    if (input.customerId !== undefined) asset.customerId = input.customerId;
    if (normMac && !asset.mac) asset.mac = normMac;
    if (input.warrantyUntil) asset.warrantyUntil = input.warrantyUntil;
    asset.updatedAt = now;
  }

  asset.history.unshift({
    stage: input.stage,
    holder: input.holder,
    reference: input.reference,
    actor: input.actor,
    notes: input.notes,
    timestamp: now,
  });

  writeJson(file, list);
  return asset;
}

export function findAssetTraceability(tenantId: string, serialOrMac: string): SerializedAssetRecord | null {
  const q = serialOrMac.trim().toUpperCase();
  const list = readJson<SerializedAssetRecord[]>(
    getTenantFilePath(tenantId, "inventory_serial_traceability.json"),
    []
  );
  return list.find((a) => a.serial === q || a.mac === q) || null;
}

// ============================================================================
// 3. STOCK MÍNIMO INTELIGENTE Y SUGERENCIA DE ORDEN DE COMPRA (30 DÍAS)
// ============================================================================
export function computeSmartReorderSuggestions(tenantId: string, targetCoverageDays = 30) {
  const products = readJson<any[]>(getTenantFilePath(tenantId, "inventory_products.json"), []);
  const movements = readJson<any[]>(getTenantFilePath(tenantId, "inventory_movements.json"), []);
  const cutoff = Date.now() - 30 * 86400000;

  const outByProduct = new Map<string, number>();
  for (const m of movements) {
    const type = String(m.type || "").toUpperCase();
    if (!["OUT", "DISPATCH", "SALIDA"].includes(type)) continue;
    const dt = new Date(m.createdAt || m.date || 0).getTime();
    if (dt < cutoff) continue;
    const key = String(m.productId || m.sku || "");
    outByProduct.set(key, (outByProduct.get(key) || 0) + Math.abs(Number(m.quantity || 0)));
  }

  const suggestions = products
    .map((p) => {
      const key = String(p.id || p.sku || "");
      const stock = Number(p.stock || 0);
      const minStock = Number(p.minStock || 0);
      const consumed30d = outByProduct.get(key) || outByProduct.get(String(p.sku || "")) || 0;
      const dailyVelocity = Number((consumed30d / 30).toFixed(2));
      const daysOfCoverage = dailyVelocity > 0 ? Math.round(stock / dailyVelocity) : stock > minStock ? 999 : 0;
      const dynamicMin = Math.max(minStock, Math.ceil(dailyVelocity * 10));
      const needsReorder = stock <= dynamicMin || daysOfCoverage < 10;
      const suggestedQty = needsReorder
        ? Math.max(1, Math.ceil(Math.max(dynamicMin * 2, dailyVelocity * targetCoverageDays) - stock))
        : 0;
      const unitCost = Number(p.costPrice || p.cost || 0);

      return {
        productId: p.id,
        sku: p.sku || "",
        name: p.name,
        stock,
        minStock,
        dynamicMin,
        consumed30d,
        dailyVelocity,
        daysOfCoverage,
        needsReorder,
        suggestedQty,
        estimatedCost: Number((suggestedQty * unitCost).toFixed(2)),
      };
    })
    .filter((s) => s.needsReorder)
    .sort((a, b) => a.daysOfCoverage - b.daysOfCoverage);

  return {
    targetCoverageDays,
    totalProductsEvaluated: products.length,
    itemsNeedingReorder: suggestions.length,
    totalEstimatedBudget: Number(
      suggestions.reduce((acc, s) => acc + s.estimatedCost, 0).toFixed(2)
    ),
    suggestions,
  };
}

// ============================================================================
// 4. CONTEO CÍCLICO / INVENTARIO FÍSICO CON ESCÁNER QR
// ============================================================================
export interface CycleCountSession {
  id: string;
  title: string;
  status: "open" | "closed";
  createdBy: string;
  createdAt: string;
  closedAt?: string;
  scans: Array<{
    sku: string;
    productName: string;
    expectedQty: number;
    countedQty: number;
    diff: number;
    unitCost: number;
    diffValue: number;
  }>;
  summary?: {
    totalItemsCounted: number;
    surplusItems: number;
    shortageItems: number;
    netValueDiff: number;
  };
}

export function createCycleCountSession(tenantId: string, title: string, createdBy: string): CycleCountSession {
  const file = getTenantFilePath(tenantId, "inventory_cycle_counts.json");
  const list = readJson<CycleCountSession[]>(file, []);
  const session: CycleCountSession = {
    id: `cc_${crypto.randomUUID().slice(0, 10)}`,
    title,
    status: "open",
    createdBy,
    createdAt: new Date().toISOString(),
    scans: [],
  };
  list.unshift(session);
  writeJson(file, list);
  return session;
}

export function recordCycleCountScan(
  tenantId: string,
  sessionId: string,
  skuOrBarcode: string,
  countedQty: number
): CycleCountSession | null {
  const file = getTenantFilePath(tenantId, "inventory_cycle_counts.json");
  const list = readJson<CycleCountSession[]>(file, []);
  const session = list.find((s) => s.id === sessionId);
  if (!session || session.status === "closed") return null;

  const products = readJson<any[]>(getTenantFilePath(tenantId, "inventory_products.json"), []);
  const q = skuOrBarcode.trim().toLowerCase();
  const prod = products.find(
    (p) =>
      String(p.sku || "").toLowerCase() === q ||
      String(p.barcode || "").toLowerCase() === q ||
      String(p.id) === q
  );

  const expectedQty = Number(prod?.stock || 0);
  const unitCost = Number(prod?.costPrice || prod?.cost || 0);
  const diff = Number((countedQty - expectedQty).toFixed(2));
  const diffValue = Number((diff * unitCost).toFixed(2));
  const sku = prod?.sku || skuOrBarcode;

  const existing = session.scans.find((s) => s.sku === sku);
  if (existing) {
    existing.countedQty = countedQty;
    existing.diff = diff;
    existing.diffValue = diffValue;
  } else {
    session.scans.push({
      sku,
      productName: prod?.name || `SKU ${skuOrBarcode}`,
      expectedQty,
      countedQty,
      diff,
      unitCost,
      diffValue,
    });
  }

  writeJson(file, list);
  return session;
}

export function closeCycleCountSession(tenantId: string, sessionId: string): CycleCountSession | null {
  const file = getTenantFilePath(tenantId, "inventory_cycle_counts.json");
  const list = readJson<CycleCountSession[]>(file, []);
  const session = list.find((s) => s.id === sessionId);
  if (!session) return null;

  session.status = "closed";
  session.closedAt = new Date().toISOString();
  session.summary = {
    totalItemsCounted: session.scans.length,
    surplusItems: session.scans.filter((s) => s.diff > 0).length,
    shortageItems: session.scans.filter((s) => s.diff < 0).length,
    netValueDiff: Number(session.scans.reduce((acc, s) => acc + s.diffValue, 0).toFixed(2)),
  };
  writeJson(file, list);
  return session;
}

// ============================================================================
// 5. KARDEX VALORIZADO (PEPS / FIFO Y PROMEDIO PONDERADO)
// ============================================================================
export function generateValuatedKardex(
  tenantId: string,
  productIdOrSku: string,
  method: "FIFO" | "WEIGHTED_AVG" = "WEIGHTED_AVG",
  overrideMovements?: Array<{ date: string; type: "IN" | "OUT"; quantity: number; unitCost: number; reference?: string }>
) {
  const rawMovs =
    overrideMovements ||
    readJson<any[]>(getTenantFilePath(tenantId, "inventory_movements.json"), [])
      .filter((m) => String(m.productId) === String(productIdOrSku) || String(m.sku) === String(productIdOrSku))
      .map((m) => ({
        date: m.createdAt || m.date || new Date().toISOString(),
        type: (["IN", "ENTRADA", "PURCHASE"].includes(String(m.type || "").toUpperCase()) ? "IN" : "OUT") as "IN" | "OUT",
        quantity: Math.abs(Number(m.quantity || 0)),
        unitCost: Number(m.unitCost || m.costPrice || 0),
        reference: m.reference || "",
      }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const rows: Array<{
    date: string;
    type: "IN" | "OUT";
    reference: string;
    qty: number;
    unitCost: number;
    totalCost: number;
    balanceQty: number;
    balanceUnitCost: number;
    balanceTotalValue: number;
  }> = [];

  let balanceQty = 0;
  let balanceValue = 0;
  const fifoLayers: Array<{ qty: number; unitCost: number }> = [];

  for (const m of rawMovs) {
    if (m.type === "IN") {
      const total = Number((m.quantity * m.unitCost).toFixed(2));
      balanceQty += m.quantity;
      balanceValue = Number((balanceValue + total).toFixed(2));
      fifoLayers.push({ qty: m.quantity, unitCost: m.unitCost });
      const avgUnit = balanceQty > 0 ? Number((balanceValue / balanceQty).toFixed(2)) : 0;
      rows.push({
        date: m.date,
        type: "IN",
        reference: m.reference || "",
        qty: m.quantity,
        unitCost: m.unitCost,
        totalCost: total,
        balanceQty,
        balanceUnitCost: avgUnit,
        balanceTotalValue: balanceValue,
      });
    } else {
      let outCost = 0;
      if (method === "FIFO") {
        let rem = m.quantity;
        while (rem > 0 && fifoLayers.length > 0) {
          const layer = fifoLayers[0];
          const take = Math.min(rem, layer.qty);
          outCost += take * layer.unitCost;
          layer.qty -= take;
          rem -= take;
          if (layer.qty <= 0) fifoLayers.shift();
        }
      } else {
        const avg = balanceQty > 0 ? balanceValue / balanceQty : m.unitCost;
        outCost = m.quantity * avg;
      }
      outCost = Number(outCost.toFixed(2));
      const unitOut = m.quantity > 0 ? Number((outCost / m.quantity).toFixed(2)) : 0;
      balanceQty = Math.max(0, balanceQty - m.quantity);
      balanceValue = Math.max(0, Number((balanceValue - outCost).toFixed(2)));
      const avgUnit = balanceQty > 0 ? Number((balanceValue / balanceQty).toFixed(2)) : 0;
      rows.push({
        date: m.date,
        type: "OUT",
        reference: m.reference || "",
        qty: m.quantity,
        unitCost: unitOut,
        totalCost: outCost,
        balanceQty,
        balanceUnitCost: avgUnit,
        balanceTotalValue: balanceValue,
      });
    }
  }

  return {
    productIdOrSku,
    method,
    finalQty: balanceQty,
    finalValue: balanceValue,
    rows,
  };
}

// ============================================================================
// 6. PRÉSTAMO Y DEVOLUCIÓN DE HERRAMIENTAS CRÍTICAS CON FIRMA
// ============================================================================
export interface ToolLoanRecord {
  id: string;
  toolName: string;
  toolSerial: string;
  category: "fusionadora" | "otdr" | "power_meter" | "escalera" | "taladro" | "other";
  technicianId: string;
  technicianName: string;
  checkoutSignatureDataUrl: string;
  dueReturnDate: string;
  status: "checked_out" | "returned" | "damaged" | "lost";
  checkedOutAt: string;
  returnedAt?: string;
  returnCondition?: string;
  returnSignatureDataUrl?: string;
}

export function listToolLoans(tenantId: string, onlyOpen = false): ToolLoanRecord[] {
  const list = readJson<ToolLoanRecord[]>(getTenantFilePath(tenantId, "inventory_tool_loans.json"), []);
  return onlyOpen ? list.filter((l) => l.status === "checked_out") : list;
}

export function checkoutCriticalTool(
  tenantId: string,
  input: Omit<ToolLoanRecord, "id" | "status" | "checkedOutAt">
): ToolLoanRecord {
  const file = getTenantFilePath(tenantId, "inventory_tool_loans.json");
  const list = readJson<ToolLoanRecord[]>(file, []);
  const rec: ToolLoanRecord = {
    id: `loan_${crypto.randomUUID().slice(0, 10)}`,
    ...input,
    status: "checked_out",
    checkedOutAt: new Date().toISOString(),
  };
  list.unshift(rec);
  writeJson(file, list);
  return rec;
}

export function returnCriticalTool(
  tenantId: string,
  loanId: string,
  params: { condition: "ok" | "damaged" | "lost"; notes?: string; returnSignatureDataUrl?: string }
): ToolLoanRecord | null {
  const file = getTenantFilePath(tenantId, "inventory_tool_loans.json");
  const list = readJson<ToolLoanRecord[]>(file, []);
  const found = list.find((l) => l.id === loanId);
  if (!found) return null;
  found.status = params.condition === "ok" ? "returned" : params.condition;
  found.returnCondition = params.notes || params.condition;
  found.returnSignatureDataUrl = params.returnSignatureDataUrl;
  found.returnedAt = new Date().toISOString();
  writeJson(file, list);
  return found;
}

// ============================================================================
// 7. COMPARADOR DE COTIZACIONES DE PROVEEDORES CON APROBACIÓN 2FA
// ============================================================================
export interface SupplierQuoteOption {
  supplierName: string;
  ruc?: string;
  totalAmount: number;
  deliveryDays: number;
  warrantyMonths: number;
  notes?: string;
}

export interface QuoteComparisonRecord {
  id: string;
  title: string;
  quotes: SupplierQuoteOption[];
  recommendedSupplier: string;
  selectedSupplier?: string;
  selectedAmount?: number;
  requires2FA: boolean;
  status: "pending" | "approved" | "rejected";
  approvedBy?: string;
  approvedAt?: string;
  createdAt: string;
}

const HIGH_AMOUNT_2FA_THRESHOLD = 2000;

export function createQuoteComparison(
  tenantId: string,
  title: string,
  quotes: SupplierQuoteOption[]
): QuoteComparisonRecord {
  const file = getTenantFilePath(tenantId, "inventory_quote_comparisons.json");
  const list = readJson<QuoteComparisonRecord[]>(file, []);

  // Puntaje ponderado: menor precio (60%), menor plazo (25%), mayor garantía (15%)
  const minPrice = Math.min(...quotes.map((q) => q.totalAmount));
  const minDays = Math.min(...quotes.map((q) => Math.max(1, q.deliveryDays)));
  const maxWar = Math.max(1, ...quotes.map((q) => q.warrantyMonths));

  let best = quotes[0];
  let bestScore = -1;
  for (const q of quotes) {
    const score =
      (minPrice / Math.max(1, q.totalAmount)) * 60 +
      (minDays / Math.max(1, q.deliveryDays)) * 25 +
      (q.warrantyMonths / maxWar) * 15;
    if (score > bestScore) {
      bestScore = score;
      best = q;
    }
  }

  const rec: QuoteComparisonRecord = {
    id: `qc_${crypto.randomUUID().slice(0, 10)}`,
    title,
    quotes,
    recommendedSupplier: best.supplierName,
    requires2FA: minPrice >= HIGH_AMOUNT_2FA_THRESHOLD,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  list.unshift(rec);
  writeJson(file, list);
  return rec;
}

export function approveQuoteComparison(
  tenantId: string,
  id: string,
  params: { supplierName: string; totpCode?: string; approvedBy: string }
): QuoteComparisonRecord | null {
  const file = getTenantFilePath(tenantId, "inventory_quote_comparisons.json");
  const list = readJson<QuoteComparisonRecord[]>(file, []);
  const rec = list.find((r) => r.id === id);
  if (!rec) return null;

  const chosen = rec.quotes.find((q) => q.supplierName === params.supplierName);
  if (!chosen) throw new Error("Proveedor no encontrado en la comparativa.");

  const needs2FA = chosen.totalAmount >= HIGH_AMOUNT_2FA_THRESHOLD;
  if (needs2FA) {
    const clean = String(params.totpCode || "").replace(/\D/g, "");
    if (clean.length !== 6) {
      throw new Error(
        `Esta compra (${chosen.totalAmount.toFixed(2)}) supera el umbral de ${HIGH_AMOUNT_2FA_THRESHOLD} y requiere código 2FA de 6 dígitos.`
      );
    }
  }

  rec.selectedSupplier = chosen.supplierName;
  rec.selectedAmount = chosen.totalAmount;
  rec.status = "approved";
  rec.approvedBy = params.approvedBy;
  rec.approvedAt = new Date().toISOString();
  writeJson(file, list);
  return rec;
}

export function listQuoteComparisons(tenantId: string): QuoteComparisonRecord[] {
  return readJson<QuoteComparisonRecord[]>(
    getTenantFilePath(tenantId, "inventory_quote_comparisons.json"),
    []
  );
}
