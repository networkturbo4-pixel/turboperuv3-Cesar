import fs from "fs";
import path from "path";
import crypto from "crypto";
import { env } from "../../config/env";
import { getTenantFilePath } from "../tenants/tenants.service";
import { loadMapData, calculateHaversineDistance } from "../maps/maps.service";
import { queueService } from "../queues/queue.service";

const DATA_DIR = path.resolve(process.cwd(), "data");
const DOC_LOOKUP_CACHE_FILE = path.join(DATA_DIR, "dni_ruc_cache.json");

function readJson<T>(filePath: string, fallback: T): T {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, "utf-8")) as T;
    }
  } catch {}
  return fallback;
}

function writeJson(filePath: string, data: any): void {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const tmp = `${filePath}.tmp.${process.pid}`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), "utf-8");
  fs.renameSync(tmp, filePath);
}

// ============================================================================
// 1. CONSULTA AUTOMÁTICA DNI / RUC (RENIEC / SUNAT) CON CACHÉ LOCAL
// ============================================================================
export interface DocumentLookupResult {
  documentType: "DNI" | "RUC";
  documentNumber: string;
  fullName: string;
  businessName?: string;
  address?: string;
  status?: string;
  condition?: string;
  source: "cache" | "apis.net.pe" | "local_customers" | "unverified_format";
  verified: boolean;
  cachedAt: string;
}

export async function lookupPeruvianDocument(
  rawDoc: string,
  tenantId: string
): Promise<DocumentLookupResult> {
  const doc = String(rawDoc || "").replace(/\D/g, "");
  if (doc.length !== 8 && doc.length !== 11) {
    throw new Error("El documento debe tener 8 dígitos (DNI) u 11 dígitos (RUC).");
  }
  const documentType: "DNI" | "RUC" = doc.length === 8 ? "DNI" : "RUC";

  // 1. Revisar caché local persistida
  const cache = readJson<Record<string, DocumentLookupResult>>(DOC_LOOKUP_CACHE_FILE, {});
  if (cache[doc] && cache[doc].verified) {
    return { ...cache[doc], source: "cache" };
  }

  // 2. Revisar si ya existe en clientes del tenant
  const customers = readJson<any[]>(getTenantFilePath(tenantId, "customers.json"), []);
  const existing = customers.find((c) => String(c.identification || c.dni || "").replace(/\D/g, "") === doc);
  if (existing && (existing.fullName || existing.name)) {
    const fromLocal: DocumentLookupResult = {
      documentType,
      documentNumber: doc,
      fullName: existing.fullName || existing.name,
      businessName: documentType === "RUC" ? existing.fullName || existing.name : undefined,
      address: existing.address || "",
      status: "ACTIVO",
      source: "local_customers",
      verified: true,
      cachedAt: new Date().toISOString(),
    };
    return fromLocal;
  }

  // 3. Consultar API externa RENIEC / SUNAT si hay token configurado
  const token = env.APIS_NET_PE_TOKEN?.trim();
  if (token) {
    try {
      const endpoint =
        documentType === "DNI"
          ? `https://api.apis.net.pe/v2/reniec/dni?numero=${doc}`
          : `https://api.apis.net.pe/v2/sunat/ruc?numero=${doc}`;

      const res = await fetch(endpoint, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(5000),
      });

      if (res.ok) {
        const data: any = await res.json();
        const fullName =
          documentType === "DNI"
            ? [data.nombres, data.apellidoPaterno, data.apellidoMaterno].filter(Boolean).join(" ").trim() ||
              data.nombreCompleto ||
              ""
            : data.razonSocial || data.nombre || "";

        if (fullName) {
          const result: DocumentLookupResult = {
            documentType,
            documentNumber: doc,
            fullName,
            businessName: documentType === "RUC" ? fullName : undefined,
            address: data.direccion || "",
            status: data.estado || "ACTIVO",
            condition: data.condicion || "HABIDO",
            source: "apis.net.pe",
            verified: true,
            cachedAt: new Date().toISOString(),
          };
          cache[doc] = result;
          writeJson(DOC_LOOKUP_CACHE_FILE, cache);
          return result;
        }
      }
    } catch {
      // Continuar con respuesta de formato validado si falla el proveedor externo
    }
  }

  return {
    documentType,
    documentNumber: doc,
    fullName: "",
    source: "unverified_format",
    verified: false,
    cachedAt: new Date().toISOString(),
  };
}

// ============================================================================
// 2. VALIDACIÓN DE COBERTURA AUTOMÁTICA (3 NAPs MÁS CERCANAS + METRAJE DROP)
// ============================================================================
export interface NearbyNapCandidate {
  id: string;
  name: string;
  lat: number;
  lng: number;
  straightDistanceMeters: number;
  estimatedDropMeters: number;
  capacity: number;
  usedPorts: number;
  freePorts: number;
  hasAvailablePort: boolean;
  withinDropLimit: boolean;
}

export function checkCoverageAtLocation(
  tenantId: string,
  lat: number,
  lng: number,
  maxDropMeters = 250
) {
  const mapData = loadMapData(tenantId);
  const allNodes: any[] = Array.isArray(mapData?.nodes) ? mapData.nodes : [];

  const napNodes = allNodes.filter((n) => {
    const t = String(n.type || "").toLowerCase();
    const nm = String(n.name || "").toLowerCase();
    return t === "nap" || t === "cto" || t === "splitter" || nm.includes("nap") || nm.includes("cto");
  });

  const candidates: NearbyNapCandidate[] = napNodes
    .filter((n) => Number.isFinite(Number(n.lat)) && Number.isFinite(Number(n.lng)))
    .map((n) => {
      const straightMeters = Math.round(calculateHaversineDistance([lat, lng], [Number(n.lat), Number(n.lng)]));
      // Factor 1.25 por recorrido de postes/calles + 25m de reserva interna/vertical
      const estimatedDropMeters = Math.round(straightMeters * 1.25 + 25);
      const capacity = Number(n.capacity || n.ports || 16);
      const usedPorts = Number(n.usedPorts || n.occupiedPorts || 0);
      const freePorts = Math.max(0, capacity - usedPorts);
      return {
        id: String(n.id),
        name: String(n.name || n.code || n.id),
        lat: Number(n.lat),
        lng: Number(n.lng),
        straightDistanceMeters: straightMeters,
        estimatedDropMeters,
        capacity,
        usedPorts,
        freePorts,
        hasAvailablePort: freePorts > 0,
        withinDropLimit: estimatedDropMeters <= maxDropMeters,
      };
    })
    .sort((a, b) => a.straightDistanceMeters - b.straightDistanceMeters);

  const top3 = candidates.slice(0, 3);
  const recommendedNap = top3.find((n) => n.withinDropLimit && n.hasAvailablePort) || null;
  const covered = Boolean(recommendedNap);

  return {
    covered,
    maxDropMeters,
    recommendedNap,
    nearestNaps: top3,
    totalNapsEvaluated: candidates.length,
    recommendation: covered
      ? `Cobertura viable desde ${recommendedNap!.name} (${recommendedNap!.estimatedDropMeters}m estimados de drop, ${recommendedNap!.freePorts} puertos libres).`
      : top3.length === 0
      ? "No hay cajas NAP registradas en el mapa del tenant."
      : `Sin cobertura directa dentro de ${maxDropMeters}m con puerto libre. NAP más cercana: ${top3[0].name} (${top3[0].estimatedDropMeters}m).`,
  };
}

// ============================================================================
// 3. MAPA DE CALOR DE PROSPECTOS SIN COBERTURA
// ============================================================================
export interface NoCoverageProspect {
  id: string;
  tenantId: string;
  fullName: string;
  phone: string;
  address: string;
  district?: string;
  lat: number;
  lng: number;
  desiredPlan?: string;
  nearestNapName?: string;
  nearestNapDistanceMeters?: number;
  status: "waiting_expansion" | "contacted" | "converted" | "discarded";
  notes?: string;
  createdAt: string;
}

export function listNoCoverageProspects(tenantId: string): NoCoverageProspect[] {
  return readJson<NoCoverageProspect[]>(getTenantFilePath(tenantId, "coverage_prospects.json"), []);
}

export function createNoCoverageProspect(
  tenantId: string,
  input: Omit<NoCoverageProspect, "id" | "tenantId" | "status" | "createdAt">
): NoCoverageProspect {
  const list = listNoCoverageProspects(tenantId);
  const coverage = checkCoverageAtLocation(tenantId, input.lat, input.lng);
  const item: NoCoverageProspect = {
    id: `prosp_${crypto.randomUUID().slice(0, 10)}`,
    tenantId,
    fullName: input.fullName,
    phone: input.phone,
    address: input.address,
    district: input.district || "",
    lat: input.lat,
    lng: input.lng,
    desiredPlan: input.desiredPlan || "",
    nearestNapName: input.nearestNapName || coverage.nearestNaps[0]?.name || "",
    nearestNapDistanceMeters:
      input.nearestNapDistanceMeters ?? coverage.nearestNaps[0]?.straightDistanceMeters,
    status: "waiting_expansion",
    notes: input.notes || "",
    createdAt: new Date().toISOString(),
  };
  list.unshift(item);
  writeJson(getTenantFilePath(tenantId, "coverage_prospects.json"), list);
  return item;
}

export function updateNoCoverageProspectStatus(
  tenantId: string,
  id: string,
  status: NoCoverageProspect["status"]
): NoCoverageProspect | null {
  const list = listNoCoverageProspects(tenantId);
  const found = list.find((p) => p.id === id);
  if (!found) return null;
  found.status = status;
  writeJson(getTenantFilePath(tenantId, "coverage_prospects.json"), list);
  return found;
}

export function getProspectsHeatmapData(tenantId: string) {
  const prospects = listNoCoverageProspects(tenantId).filter((p) => p.status === "waiting_expansion");
  // Agrupar por celda aproximada (~300m) para identificar hotspots de expansión
  const clusters = new Map<string, { lat: number; lng: number; count: number; district: string }>();
  for (const p of prospects) {
    const key = `${p.lat.toFixed(3)},${p.lng.toFixed(3)}`;
    const curr = clusters.get(key);
    if (curr) {
      curr.count++;
    } else {
      clusters.set(key, { lat: p.lat, lng: p.lng, count: 1, district: p.district || "Zona" });
    }
  }
  const hotspots = Array.from(clusters.values()).sort((a, b) => b.count - a.count);
  const points = prospects.map((p) => [p.lat, p.lng, 1]);
  return {
    totalWaiting: prospects.length,
    points,
    hotspots: hotspots.slice(0, 15),
  };
}

// ============================================================================
// 4. EVENTOS DE CICLO DE VIDA + HISTORIAL UNIFICADO 360°
// ============================================================================
export interface CustomerLifecycleEvent {
  id: string;
  customerId: number;
  type:
    | "transfer_address"
    | "transfer_ownership"
    | "scheduled_pause"
    | "retention_offer"
    | "cancellation"
    | "csat_response"
    | "ip_change"
    | "portal_ticket"
    | "portal_payment_report";
  title: string;
  description: string;
  metadata?: Record<string, any>;
  actor?: string;
  createdAt: string;
}

export function appendLifecycleEvent(
  tenantId: string,
  event: Omit<CustomerLifecycleEvent, "id" | "createdAt">
): CustomerLifecycleEvent {
  const file = getTenantFilePath(tenantId, "customer_lifecycle_events.json");
  const list = readJson<CustomerLifecycleEvent[]>(file, []);
  const rec: CustomerLifecycleEvent = {
    id: `evt_${crypto.randomUUID().slice(0, 10)}`,
    ...event,
    createdAt: new Date().toISOString(),
  };
  list.unshift(rec);
  writeJson(file, list);
  return rec;
}

export function getCustomerTimeline360(tenantId: string, customerId: number) {
  const customers = readJson<any[]>(getTenantFilePath(tenantId, "customers.json"), []);
  const customer = customers.find((c) => Number(c.id) === Number(customerId));
  if (!customer) return null;

  const invoices = readJson<any[]>(getTenantFilePath(tenantId, "invoices.json"), []).filter(
    (i) => Number(i.customerId) === Number(customerId)
  );
  const actas = readJson<any[]>(getTenantFilePath(tenantId, "actas.json"), []).filter(
    (a) =>
      Number(a.customerId) === Number(customerId) ||
      (customer.identification && String(a.customerDni || "") === String(customer.identification))
  );
  const apartados = readJson<any[]>(getTenantFilePath(tenantId, "apartados.json"), []).filter(
    (a) => Number(a.customerId) === Number(customerId)
  );
  const assignments = readJson<any[]>(getTenantFilePath(tenantId, "inventory_assignments.json"), []).filter(
    (a) => Number(a.customerId) === Number(customerId)
  );
  const lifecycle = readJson<CustomerLifecycleEvent[]>(
    getTenantFilePath(tenantId, "customer_lifecycle_events.json"),
    []
  ).filter((e) => Number(e.customerId) === Number(customerId));

  const timeline: Array<{
    id: string;
    category: "billing" | "acta" | "field_op" | "equipment" | "lifecycle" | "customer";
    title: string;
    detail: string;
    status?: string;
    timestamp: string;
    meta?: Record<string, any>;
  }> = [];

  timeline.push({
    id: `cust_create_${customer.id}`,
    category: "customer",
    title: "Alta de Cliente",
    detail: `Plan ${customer.serviceName || customer.planName || "Internet"} · IP ${customer.assignedIp || "N/A"}`,
    status: customer.status,
    timestamp: customer.createdAt || customer.startDate || new Date().toISOString(),
  });

  for (const inv of invoices) {
    timeline.push({
      id: `inv_${inv.id}`,
      category: "billing",
      title: `Recibo #${inv.invoiceNumber || inv.id} (${inv.status === "paid" ? "Pagado" : inv.status})`,
      detail: `Periodo ${inv.period || "—"} · Total ${inv.total || inv.amount || "0.00"}`,
      status: inv.status,
      timestamp: inv.paidDate || inv.issueDate || inv.createdAt || new Date().toISOString(),
      meta: { invoiceId: inv.id, total: inv.total },
    });
  }

  for (const a of actas) {
    timeline.push({
      id: `acta_${a.id}`,
      category: "acta",
      title: `Acta ${a.code || a.id} (${a.type || "Instalación"})`,
      detail: a.notes || a.summary || "Acta registrada en campo",
      status: a.status || "signed",
      timestamp: a.signedAt || a.createdAt || new Date().toISOString(),
    });
  }

  for (const ap of apartados) {
    timeline.push({
      id: `ap_${ap.id}`,
      category: "field_op",
      title: `Orden de Campo #${ap.id}`,
      detail: ap.notes || ap.address || "Visita técnica",
      status: ap.status,
      timestamp: ap.createdAt || new Date().toISOString(),
    });
  }

  for (const eq of assignments) {
    timeline.push({
      id: `eq_${eq.id}`,
      category: "equipment",
      title: `Equipo asignado: ${eq.productName || eq.serial || "ONT/Router"}`,
      detail: `Serie/MAC: ${eq.serial || eq.mac || "N/A"}`,
      status: eq.status || "assigned",
      timestamp: eq.assignedAt || eq.createdAt || new Date().toISOString(),
    });
  }

  for (const ev of lifecycle) {
    timeline.push({
      id: ev.id,
      category: "lifecycle",
      title: ev.title,
      detail: ev.description,
      status: ev.type,
      timestamp: ev.createdAt,
      meta: ev.metadata,
    });
  }

  timeline.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const churn = calculateCustomerChurnScore(tenantId, customer, invoices, apartados, lifecycle);

  return {
    customer,
    churn,
    summary: {
      totalInvoices: invoices.length,
      paidInvoices: invoices.filter((i) => i.status === "paid").length,
      overdueInvoices: invoices.filter((i) => i.status === "overdue").length,
      actasCount: actas.length,
      equipmentCount: assignments.length,
      fieldVisitsCount: apartados.length,
    },
    timeline,
  };
}

// ============================================================================
// 5. SCORE DE RIESGO DE BAJA (CHURN SCORE 0–100)
// ============================================================================
export function calculateCustomerChurnScore(
  tenantId: string,
  customer: any,
  preloadedInvoices?: any[],
  preloadedApartados?: any[],
  preloadedLifecycle?: CustomerLifecycleEvent[]
) {
  const invoices =
    preloadedInvoices ||
    readJson<any[]>(getTenantFilePath(tenantId, "invoices.json"), []).filter(
      (i) => Number(i.customerId) === Number(customer.id)
    );
  const apartados =
    preloadedApartados ||
    readJson<any[]>(getTenantFilePath(tenantId, "apartados.json"), []).filter(
      (a) => Number(a.customerId) === Number(customer.id)
    );
  const lifecycle =
    preloadedLifecycle ||
    readJson<CustomerLifecycleEvent[]>(
      getTenantFilePath(tenantId, "customer_lifecycle_events.json"),
      []
    ).filter((e) => Number(e.customerId) === Number(customer.id));

  let score = 0;
  const factors: Array<{ factor: string; points: number }> = [];

  const overdueCount = invoices.filter((i) => i.status === "overdue").length;
  if (overdueCount > 0) {
    const pts = Math.min(40, overdueCount * 20);
    score += pts;
    factors.push({ factor: `${overdueCount} recibo(s) vencido(s)`, points: pts });
  }

  if ((customer.status || customer.serviceStatus) === "suspended") {
    score += 25;
    factors.push({ factor: "Servicio actualmente suspendido", points: 25 });
  }

  const recentSupport = apartados.filter((a) => {
    const dt = new Date(a.createdAt || 0).getTime();
    return Date.now() - dt < 30 * 86400000;
  }).length;
  if (recentSupport >= 2) {
    const pts = Math.min(25, recentSupport * 10);
    score += pts;
    factors.push({ factor: `${recentSupport} incidencias/visitas en 30 días`, points: pts });
  }

  const badCsat = lifecycle.find(
    (e) => e.type === "csat_response" && Number(e.metadata?.csatScore ?? 5) <= 2
  );
  if (badCsat) {
    score += 20;
    factors.push({ factor: "Calificación CSAT negativa reciente", points: 20 });
  }

  const prevRetention = lifecycle.some((e) => e.type === "retention_offer");
  if (prevRetention) {
    score += 15;
    factors.push({ factor: "Intento previo de baja registrado", points: 15 });
  }

  score = Math.min(100, score);
  const level: "low" | "medium" | "high" = score >= 60 ? "high" : score >= 30 ? "medium" : "low";
  return { score, level, factors };
}

// ============================================================================
// 6. FLUJO FORMAL DE BAJAS Y RETENCIÓN
// ============================================================================
export function processRetentionFlow(
  tenantId: string,
  customerId: number,
  params: {
    reason: string;
    offerCode: "discount_20_3m" | "temp_pause" | "plan_downgrade" | "free_upgrade_1m" | "none";
    offerDescription?: string;
    outcome: "retained" | "canceled";
    notes?: string;
    actor?: string;
  }
) {
  const file = getTenantFilePath(tenantId, "customers.json");
  const customers = readJson<any[]>(file, []);
  const customer = customers.find((c) => Number(c.id) === Number(customerId));
  if (!customer) return null;

  if (params.outcome === "canceled") {
    customer.status = "canceled";
    customer.serviceStatus = "canceled";
    customer.canceledAt = new Date().toISOString();
    customer.cancelReason = params.reason;
  } else if (params.offerCode === "temp_pause") {
    customer.status = "suspended";
    customer.serviceStatus = "suspended";
  }

  writeJson(file, customers);

  const event = appendLifecycleEvent(tenantId, {
    customerId,
    type: params.outcome === "retained" ? "retention_offer" : "cancellation",
    title:
      params.outcome === "retained"
        ? `Cliente retenido (${params.offerCode})`
        : `Baja formal procesada (${params.reason})`,
    description: params.offerDescription || params.notes || params.reason,
    metadata: params,
    actor: params.actor,
  });

  return { customer, event };
}

export function getRetentionStats(tenantId: string) {
  const events = readJson<CustomerLifecycleEvent[]>(
    getTenantFilePath(tenantId, "customer_lifecycle_events.json"),
    []
  ).filter((e) => e.type === "retention_offer" || e.type === "cancellation");

  const retained = events.filter((e) => e.type === "retention_offer").length;
  const canceled = events.filter((e) => e.type === "cancellation").length;
  const total = retained + canceled;
  const retentionRate = total > 0 ? Number(((retained / total) * 100).toFixed(1)) : 0;

  return { totalCases: total, retained, canceled, retentionRate, recent: events.slice(0, 20) };
}

// ============================================================================
// 7. TRASLADOS DE DOMICILIO Y CAMBIOS DE TITULARIDAD
// ============================================================================
export function processCustomerTransfer(
  tenantId: string,
  customerId: number,
  params: {
    transferType: "address" | "ownership";
    newAddress?: string;
    newLatitude?: string;
    newLongitude?: string;
    newNapCode?: string;
    newFullName?: string;
    newIdentification?: string;
    newPhone?: string;
    newEmail?: string;
    keepEquipmentSerial?: boolean;
    equipmentSerial?: string;
    notes?: string;
    actor?: string;
  }
) {
  const file = getTenantFilePath(tenantId, "customers.json");
  const customers = readJson<any[]>(file, []);
  const customer = customers.find((c) => Number(c.id) === Number(customerId));
  if (!customer) return null;

  const previousSnapshot = {
    address: customer.address,
    napCode: customer.napCode,
    fullName: customer.fullName,
    identification: customer.identification,
    phone: customer.phone,
    equipmentSerial: customer.equipmentSerial,
  };

  if (params.transferType === "address") {
    if (params.newAddress) customer.address = params.newAddress;
    if (params.newLatitude) customer.latitude = params.newLatitude;
    if (params.newLongitude) customer.longitude = params.newLongitude;
    if (params.newNapCode) customer.napCode = params.newNapCode;
  } else {
    if (params.newFullName) customer.fullName = params.newFullName;
    if (params.newIdentification) customer.identification = params.newIdentification;
    if (params.newPhone) customer.phone = params.newPhone;
    if (params.newEmail !== undefined) customer.email = params.newEmail;
  }

  if (params.equipmentSerial) {
    customer.equipmentSerial = params.equipmentSerial;
  }
  customer.updatedAt = new Date().toISOString();
  writeJson(file, customers);

  const event = appendLifecycleEvent(tenantId, {
    customerId,
    type: params.transferType === "address" ? "transfer_address" : "transfer_ownership",
    title:
      params.transferType === "address"
        ? "Traslado de Domicilio"
        : "Cambio de Titularidad",
    description:
      params.transferType === "address"
        ? `Nueva dirección: ${customer.address} (NAP: ${customer.napCode || "Por asignar"})`
        : `Nuevo titular: ${customer.fullName} (${customer.identification})`,
    metadata: {
      previous: previousSnapshot,
      current: {
        address: customer.address,
        napCode: customer.napCode,
        fullName: customer.fullName,
        identification: customer.identification,
        equipmentSerial: customer.equipmentSerial,
      },
      notes: params.notes || "",
    },
    actor: params.actor,
  });

  return { customer, event };
}

// ============================================================================
// 8. SUSPENSIÓN TEMPORAL PROGRAMADA (VACACIONES / VIAJE)
// ============================================================================
export function scheduleTemporaryPause(
  tenantId: string,
  customerId: number,
  params: {
    startDate: string;
    resumeDate: string;
    maintenanceFee: number;
    reason?: string;
    actor?: string;
  }
) {
  const file = getTenantFilePath(tenantId, "customers.json");
  const customers = readJson<any[]>(file, []);
  const customer = customers.find((c) => Number(c.id) === Number(customerId));
  if (!customer) return null;

  const now = new Date();
  const startDt = new Date(params.startDate);
  const pauseConfig = {
    startDate: params.startDate,
    resumeDate: params.resumeDate,
    maintenanceFee: Number(params.maintenanceFee || 0),
    reason: params.reason || "Viaje / Vacaciones",
    active: true,
    scheduledAt: now.toISOString(),
  };

  customer.scheduledPause = pauseConfig;
  if (startDt.getTime() <= now.getTime()) {
    customer.status = "suspended";
    customer.serviceStatus = "suspended";
  }
  writeJson(file, customers);

  const event = appendLifecycleEvent(tenantId, {
    customerId,
    type: "scheduled_pause",
    title: "Suspensión Temporal Programada",
    description: `Del ${params.startDate} al ${params.resumeDate} · Tarifa mantenimiento: ${params.maintenanceFee.toFixed(2)}`,
    metadata: pauseConfig,
    actor: params.actor,
  });

  return { customer, event };
}

// ============================================================================
// 9. ENCUESTA CSAT / NPS AUTOMÁTICA POR WHATSAPP
// ============================================================================
export interface CustomerSurveyRecord {
  token: string;
  tenantId: string;
  customerId: number;
  customerName: string;
  phone: string;
  triggerType: "installation" | "support" | "manual";
  referenceId?: string;
  status: "scheduled" | "sent" | "completed";
  csatScore?: number; // 1..5
  npsScore?: number;  // 0..10
  comment?: string;
  scheduledAt: string;
  completedAt?: string;
}

export async function scheduleCsatSurvey(
  tenantId: string,
  params: {
    customerId: number;
    triggerType: "installation" | "support" | "manual";
    referenceId?: string;
    delayMinutes?: number;
  }
): Promise<CustomerSurveyRecord | null> {
  const customers = readJson<any[]>(getTenantFilePath(tenantId, "customers.json"), []);
  const customer = customers.find((c) => Number(c.id) === Number(params.customerId));
  if (!customer) return null;

  const file = getTenantFilePath(tenantId, "customer_surveys.json");
  const surveys = readJson<CustomerSurveyRecord[]>(file, []);
  const token = crypto.randomBytes(12).toString("hex");
  const delayMs = Math.max(0, (params.delayMinutes ?? 120) * 60 * 1000);

  const rec: CustomerSurveyRecord = {
    token,
    tenantId,
    customerId: Number(customer.id),
    customerName: customer.fullName || customer.name || "Cliente",
    phone: customer.phone || "",
    triggerType: params.triggerType,
    referenceId: params.referenceId,
    status: "scheduled",
    scheduledAt: new Date(Date.now() + delayMs).toISOString(),
  };

  surveys.unshift(rec);
  writeJson(file, surveys);

  await queueService.enqueue("whatsapp-bulk", {
    tenantId,
    jobName: "csat-survey-dispatch",
    delayMs: Math.min(delayMs, 86_400_000),
    data: {
      recipients: [customer.phone],
      customerId: customer.id,
      surveyToken: token,
      triggerType: params.triggerType,
    },
  });

  return rec;
}

export function submitCsatResponseByToken(
  token: string,
  payload: { csatScore: number; npsScore?: number; comment?: string }
): CustomerSurveyRecord | null {
  const tenantsDir = path.join(DATA_DIR, "tenants");
  if (!fs.existsSync(tenantsDir)) return null;

  for (const dir of fs.readdirSync(tenantsDir)) {
    const file = path.join(tenantsDir, dir, "customer_surveys.json");
    if (!fs.existsSync(file)) continue;
    const surveys = readJson<CustomerSurveyRecord[]>(file, []);
    const found = surveys.find((s) => s.token === token);
    if (found) {
      found.csatScore = Math.min(5, Math.max(1, Math.round(payload.csatScore)));
      if (payload.npsScore !== undefined) {
        found.npsScore = Math.min(10, Math.max(0, Math.round(payload.npsScore)));
      }
      found.comment = String(payload.comment || "").slice(0, 500);
      found.status = "completed";
      found.completedAt = new Date().toISOString();
      writeJson(file, surveys);

      appendLifecycleEvent(found.tenantId, {
        customerId: found.customerId,
        type: "csat_response",
        title: `Encuesta CSAT: ${found.csatScore}/5${found.npsScore !== undefined ? ` · NPS: ${found.npsScore}/10` : ""}`,
        description: found.comment || "Sin comentario adicional",
        metadata: {
          csatScore: found.csatScore,
          npsScore: found.npsScore,
          triggerType: found.triggerType,
        },
        actor: found.customerName,
      });
      return found;
    }
  }
  return null;
}

export function getCsatStats(tenantId: string) {
  const surveys = readJson<CustomerSurveyRecord[]>(
    getTenantFilePath(tenantId, "customer_surveys.json"),
    []
  );
  const completed = surveys.filter((s) => s.status === "completed" && typeof s.csatScore === "number");
  const avgCsat =
    completed.length > 0
      ? Number((completed.reduce((a, b) => a + (b.csatScore || 0), 0) / completed.length).toFixed(2))
      : 0;

  const npsResponses = completed.filter((s) => typeof s.npsScore === "number");
  const promoters = npsResponses.filter((s) => (s.npsScore || 0) >= 9).length;
  const detractors = npsResponses.filter((s) => (s.npsScore || 0) <= 6).length;
  const nps =
    npsResponses.length > 0
      ? Math.round(((promoters - detractors) / npsResponses.length) * 100)
      : 0;

  return {
    totalSent: surveys.length,
    completedCount: completed.length,
    avgCsat,
    nps,
    recent: completed.slice(0, 15),
  };
}
