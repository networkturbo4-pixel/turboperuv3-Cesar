import { omnichannelDb as db } from "../messages/omnichannel-db";

export interface SmartOltConfig {
  enabled: boolean;
  subdomain: string;
  apiKey: string;
}

export interface SmartOltOltItem {
  id: string;
  name: string;
  ip?: string;
  hardware_version?: string;
  uptime?: string;
  env_temp?: string;
}

export interface SmartOltOnuDiagnostics {
  found: boolean;
  externalId: string;
  sn: string;
  name: string;
  oltName: string;
  board: string;
  port: string;
  onuId: string;
  gponChannel: string;
  onuType: string;
  status: string;
  adminStatus: string;
  rxPower: string;
  txPower: string;
  signalQuality: "optimal" | "warning" | "critical" | "unknown";
  signalLabel: string;
  zone: string;
  odb: string;
  address: string;
  authorizationDate: string;
  mode: string;
  wanVlan: string;
  mgmtIp: string;
  attachedVlans: string;
  tr069Profile: string;
  downloadProfile: string;
  uploadProfile: string;
  distance: string;
  uptime: string;
  servicePorts: any[];
  ethernetPorts: any[];
}

const onuCache = new Map<string, { fetchedAt: number; list: any[] }>();
const ONU_CACHE_TTL_MS = 30_000;

export function normalizeSmartOltBaseUrl(subdomainOrUrl: string): string {
  const raw = String(subdomainOrUrl || "").trim().replace(/\/+$/, "");
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw)) {
    return raw.endsWith("/api") ? raw : `${raw}/api`;
  }
  const host = raw.includes(".") ? raw : `${raw}.smartolt.com`;
  return `https://${host}/api`;
}

export async function getSmartOltConfig(tenantId = "turbonetwork"): Promise<SmartOltConfig> {
  const row = (await db.getOrCreateChannelConnection(tenantId)) || {};
  return {
    enabled: Boolean(row.smartolt_enabled),
    subdomain: String(row.smartolt_subdomain || process.env.SMARTOLT_SUBDOMAIN || "").trim(),
    apiKey: String(row.smartolt_api_key || process.env.SMARTOLT_API_KEY || "").trim(),
  };
}

export async function updateSmartOltConfig(
  tenantId: string,
  patch: Partial<SmartOltConfig>
): Promise<SmartOltConfig> {
  const current = await getSmartOltConfig(tenantId);
  const nextEnabled = patch.enabled !== undefined ? Boolean(patch.enabled) : current.enabled;
  const nextSubdomain =
    patch.subdomain !== undefined ? String(patch.subdomain).trim() : current.subdomain;
  const incomingKey = patch.apiKey !== undefined ? String(patch.apiKey).trim() : undefined;
  const nextApiKey =
    incomingKey !== undefined && incomingKey !== "" && !incomingKey.includes("••••")
      ? incomingKey
      : current.apiKey;

  await db.query(
    `UPDATE channel_connections
     SET smartolt_enabled = $1,
         smartolt_subdomain = $2,
         smartolt_api_key = $3,
         updated_at = CURRENT_TIMESTAMP
     WHERE tenant_id = $4`,
    [nextEnabled, nextSubdomain, nextApiKey, tenantId]
  );

  onuCache.delete(tenantId);
  return { enabled: nextEnabled, subdomain: nextSubdomain, apiKey: nextApiKey };
}

async function smartOltRequest<T = any>(
  cfg: SmartOltConfig,
  endpoint: string,
  method: "GET" | "POST" = "GET",
  body?: Record<string, any>
): Promise<T> {
  const base = normalizeSmartOltBaseUrl(cfg.subdomain);
  if (!base || !cfg.apiKey) {
    throw new Error("SmartOLT no está configurado (falta subdominio o API Key X-Token).");
  }
  const url = `${base}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const headers: Record<string, string> = {
      "X-Token": cfg.apiKey,
      Accept: "application/json",
    };
    let payload: string | undefined;
    if (method === "POST" && body) {
      headers["Content-Type"] = "application/x-www-form-urlencoded";
      const params = new URLSearchParams();
      for (const [k, v] of Object.entries(body)) {
        if (v !== undefined && v !== null) params.append(k, String(v));
      }
      payload = params.toString();
    }
    const res = await fetch(url, {
      method,
      headers,
      body: payload,
      signal: controller.signal,
    });
    const text = await res.text();
    let json: any = null;
    try {
      json = text ? JSON.parse(text) : {};
    } catch {
      throw new Error(`Respuesta inválida de SmartOLT (HTTP ${res.status})`);
    }
    if (!res.ok || json?.status === false) {
      throw new Error(json?.error || json?.message || `Error SmartOLT HTTP ${res.status}`);
    }
    return json as T;
  } finally {
    clearTimeout(timer);
  }
}

export async function testSmartOltConnection(
  subdomain: string,
  apiKey: string
): Promise<{ ok: boolean; olts: SmartOltOltItem[] }> {
  const res = await smartOltRequest<{ response?: any[] }>(
    { enabled: true, subdomain, apiKey },
    "/system/get_olts",
    "GET"
  );
  const raw = Array.isArray(res?.response) ? res.response : [];
  const olts: SmartOltOltItem[] = raw.map((o: any) => ({
    id: String(o.id || ""),
    name: String(o.name || `OLT #${o.id}`),
    ip: String(o.ip || ""),
    hardware_version: String(o.olt_hardware_version || ""),
  }));
  return { ok: true, olts };
}

export async function getSmartOltHealth(tenantId: string): Promise<SmartOltOltItem[]> {
  const cfg = await getSmartOltConfig(tenantId);
  if (!cfg.enabled || !cfg.subdomain || !cfg.apiKey) return [];
  const { olts } = await testSmartOltConnection(cfg.subdomain, cfg.apiKey);
  const enriched = await Promise.all(
    olts.slice(0, 8).map(async (olt) => {
      try {
        const info = await smartOltRequest<any>(
          cfg,
          `/olt/get_olt_uptime_and_env_temperature/${encodeURIComponent(olt.id)}`,
          "GET"
        );
        const r = info?.response || info || {};
        return {
          ...olt,
          uptime: String(r.uptime || r.olt_uptime || ""),
          env_temp: String(r.env_temp || r.temperature || ""),
        };
      } catch {
        return olt;
      }
    })
  );
  return enriched;
}

async function getCachedAllOnus(tenantId: string, cfg: SmartOltConfig, force = false): Promise<any[]> {
  const cached = onuCache.get(tenantId);
  if (!force && cached && Date.now() - cached.fetchedAt < ONU_CACHE_TTL_MS) {
    return cached.list;
  }
  const res = await smartOltRequest<{ onus?: any[]; response?: any[] }>(
    cfg,
    "/onu/get_all_onus_details",
    "GET"
  );
  const list = Array.isArray(res?.onus)
    ? res.onus
    : Array.isArray(res?.response)
    ? res.response
    : [];
  onuCache.set(tenantId, { fetchedAt: Date.now(), list });
  return list;
}

export function classifyOpticalSignal(rxRaw: string): {
  quality: "optimal" | "warning" | "critical" | "unknown";
  label: string;
} {
  const match = String(rxRaw || "").match(/-?\d+(?:\.\d+)?/);
  if (!match) return { quality: "unknown", label: "Sin lectura" };
  const val = Number(match[0]);
  if (!Number.isFinite(val) || val === 0) return { quality: "unknown", label: "Sin señal" };
  if (val >= -25 && val <= -8) return { quality: "optimal", label: "Óptima" };
  if ((val < -25 && val >= -27.5) || val > -8) return { quality: "warning", label: "Advertencia" };
  return { quality: "critical", label: "Crítica" };
}

export async function lookupOnuDiagnostics(
  tenantId: string,
  query: {
    externalId?: string;
    serial?: string;
    customerCode?: string;
    name?: string;
    force?: boolean;
  }
): Promise<SmartOltOnuDiagnostics | null> {
  const cfg = await getSmartOltConfig(tenantId);
  if (!cfg.enabled || !cfg.subdomain || !cfg.apiKey) return null;

  const list = await getCachedAllOnus(tenantId, cfg, Boolean(query.force));
  const qExt = String(query.externalId || "").trim().toLowerCase();
  const qSn = String(query.serial || "").trim().toLowerCase();
  const qCode = String(query.customerCode || "").trim().toLowerCase();
  const qName = String(query.name || "").trim().toLowerCase();

  let matched: any = null;
  if (qExt) {
    matched = list.find(
      (o) =>
        String(o.unique_external_id || "").toLowerCase() === qExt ||
        String(o.sn || "").toLowerCase() === qExt
    );
  }
  if (!matched && qSn) {
    matched = list.find(
      (o) =>
        String(o.sn || "").toLowerCase() === qSn ||
        String(o.unique_external_id || "").toLowerCase() === qSn
    );
  }
  if (!matched && qCode) {
    matched = list.find(
      (o) =>
        String(o.unique_external_id || "").toLowerCase().includes(qCode) ||
        String(o.name || "").toLowerCase().includes(qCode)
    );
  }
  if (!matched && qName && qName.length >= 4) {
    matched = list.find((o) => String(o.name || "").toLowerCase().includes(qName));
  }

  if (!matched) {
    return null;
  }

  const extId = String(matched.unique_external_id || matched.sn || "").trim();
  let liveStatus = String(matched.status || matched.onu_status || "Unknown");
  let rxPower = String(matched.signal_1310 || matched.onu_signal_value || matched.rx_power || "");
  let txPower = String(matched.signal_1490 || matched.tx_power || "");

  let detailObj: any = matched;
  if (extId) {
    const [stRes, sigRes, fullRes, spRes] = await Promise.all([
      smartOltRequest<any>(cfg, `/onu/get_onu_status/${encodeURIComponent(extId)}`, "GET").catch(() => null),
      smartOltRequest<any>(cfg, `/onu/get_onu_signal/${encodeURIComponent(extId)}`, "GET").catch(() => null),
      smartOltRequest<any>(cfg, `/onu/get_onu_details/${encodeURIComponent(extId)}`, "GET").catch(() => null),
      smartOltRequest<any>(cfg, `/onu/get_onu_speed_profiles/${encodeURIComponent(extId)}`, "GET").catch(() => null),
    ]);
    if (stRes?.onu_status) liveStatus = String(stRes.onu_status);
    if (sigRes) {
      rxPower = String(sigRes.onu_signal_1310 || sigRes.onu_signal_value || rxPower || "");
      txPower = String(sigRes.onu_signal_1490 || txPower || "");
    }
    if (fullRes?.onu_details) {
      detailObj = { ...matched, ...fullRes.onu_details };
    }
    if (spRes) {
      if (spRes.upload_speed_profile_name) detailObj.upload_speed_profile_name = spRes.upload_speed_profile_name;
      if (spRes.download_speed_profile_name) detailObj.download_speed_profile_name = spRes.download_speed_profile_name;
    }
  }

  const sig = classifyOpticalSignal(rxPower);
  const servicePorts = Array.isArray(detailObj.service_ports) ? detailObj.service_ports : [];
  const ethernetPorts = Array.isArray(detailObj.ethernet_ports) ? detailObj.ethernet_ports : [];

  return {
    found: true,
    externalId: extId,
    sn: String(detailObj.sn || ""),
    name: String(detailObj.name || ""),
    oltName: String(detailObj.olt_name || detailObj.olt_id || ""),
    board: String(detailObj.board || ""),
    port: String(detailObj.port || ""),
    onuId: String(detailObj.onu || ""),
    gponChannel: String(detailObj.pon_type || detailObj.gpon_channel || "GPON").toUpperCase(),
    onuType: String(detailObj.onu_type_name || detailObj.onu_type || "—"),
    status: liveStatus,
    adminStatus: String(detailObj.administrative_status || "enabled"),
    rxPower: rxPower || "—",
    txPower: txPower || "—",
    signalQuality: sig.quality,
    signalLabel: sig.label,
    zone: String(detailObj.zone_name || "—"),
    odb: String(detailObj.odb_name || detailObj.splitter || "—"),
    address: String(detailObj.address || ""),
    authorizationDate: String(detailObj.authorization_date || "—"),
    mode: String(detailObj.mode || "Routing"),
    wanVlan: String(detailObj.wan_vlan || detailObj.vlan || "—"),
    mgmtIp: String(detailObj.mgmt_ip || detailObj.ip_address || "—"),
    attachedVlans: Array.isArray(detailObj.attached_vlans)
      ? detailObj.attached_vlans.join(", ")
      : String(detailObj.attached_vlans || detailObj.vlan || "—"),
    tr069Profile: String(detailObj.tr069_profile || "Inactive"),
    downloadProfile: String(detailObj.download_speed_profile_name || servicePorts[0]?.download_speed || "—"),
    uploadProfile: String(detailObj.upload_speed_profile_name || servicePorts[0]?.upload_speed || "—"),
    distance: String(detailObj.distance || detailObj.onu_distance || ""),
    uptime: String(detailObj.uptime || detailObj.onu_uptime || ""),
    servicePorts,
    ethernetPorts,
  };
}

export async function fetchSmartOltGraphBuffer(
  tenantId: string,
  externalId: string,
  kind: "traffic" | "signal",
  period = "hourly"
): Promise<{ contentType: string; buffer: Buffer } | null> {
  const cfg = await getSmartOltConfig(tenantId);
  const base = normalizeSmartOltBaseUrl(cfg.subdomain);
  if (!cfg.enabled || !base || !cfg.apiKey) return null;
  const safeId = encodeURIComponent(String(externalId || "").trim());
  const endpoint =
    kind === "traffic"
      ? `/onu/get_onu_traffic_graph/${safeId}/${encodeURIComponent(period)}`
      : `/onu/get_onu_signal_graph/${safeId}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(`${base}${endpoint}`, {
      headers: { "X-Token": cfg.apiKey },
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const ct = res.headers.get("content-type") || "image/png";
    if (!ct.startsWith("image/")) return null;
    const ab = await res.arrayBuffer();
    return { contentType: ct, buffer: Buffer.from(ab) };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function runSmartOltOnuAction(
  tenantId: string,
  externalId: string,
  action: "reboot" | "enable" | "disable" | "resync"
): Promise<{ success: boolean; message: string }> {
  const cfg = await getSmartOltConfig(tenantId);
  if (!cfg.enabled || !cfg.subdomain || !cfg.apiKey) {
    throw new Error("SmartOLT no está activo.");
  }
  const safeId = encodeURIComponent(String(externalId || "").trim());
  if (!safeId) throw new Error("Falta el identificador de la ONU.");

  const endpoint =
    action === "resync" ? `/onu/resync_config/${safeId}` : `/onu/${action}/${safeId}`;
  await smartOltRequest(cfg, endpoint, "POST");
  onuCache.delete(tenantId);

  const labels = {
    reboot: "Reinicio remoto enviado a la ONU.",
    enable: "Servicio habilitado en SmartOLT.",
    disable: "Servicio suspendido en SmartOLT.",
    resync: "Resincronización de configuración enviada a la ONU.",
  };
  return { success: true, message: labels[action] };
}
