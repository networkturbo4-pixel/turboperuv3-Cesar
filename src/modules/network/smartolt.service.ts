import https from "https";
import http from "http";
import fs from "fs";
import path from "path";
import { omnichannelDb as db } from "../messages/omnichannel-db";
import { getTenantFilePath } from "../tenants/tenants.service";

// Agente HTTPS persistente IPv4 (evita UND_ERR_CONNECT_TIMEOUT de undici/IPv6 y satura menos SmartOLT)
const smartOltHttpsAgent = new https.Agent({
  keepAlive: true,
  keepAliveMsecs: 15_000,
  maxSockets: 3,
  maxFreeSockets: 2,
  timeout: 45_000,
});

const smartOltHttpAgent = new http.Agent({
  keepAlive: true,
  maxSockets: 3,
  timeout: 45_000,
});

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
  telnet_port?: string;
  snmp_port?: string;
}

export interface SmartOltCardItem {
  slot: string;
  type: string;
  real_type?: string;
  ports: string;
  software_version?: string;
  status: string;
  role?: string;
}

export interface SmartOltPonPortItem {
  board: string;
  pon_port: string;
  pon_type: string;
  admin_status: string;
  operational_status: string;
  description: string;
  min_range?: string;
  max_range?: string;
  tx_power?: string;
  onus_count: number;
  online_onus_count: number;
  average_signal?: string;
}

export interface SmartOltOnuSummary {
  externalId: string;
  sn: string;
  name: string;
  oltId: string;
  oltName: string;
  board: string;
  port: string;
  onuId: string;
  ponType: string;
  onuType: string;
  zone: string;
  odb: string;
  address: string;
  status: string;
  adminStatus: string;
  rxPower: string;
  txPower: string;
  signalQuality: "optimal" | "warning" | "critical" | "unknown";
  signalLabel: string;
  mode: string;
  wanVlan: string;
  downloadProfile: string;
  uploadProfile: string;
  authorizationDate: string;
  distance: string;
  uptime: string;
  catvStatus: string;
}

export interface SmartOltOnuDiagnostics {
  found: boolean;
  externalId: string;
  sn: string;
  name: string;
  oltId: string;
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
  catvStatus: string;
  servicePorts: any[];
  ethernetPorts: any[];
}

export interface SmartOltUnconfiguredOnu {
  pon_type: string;
  board: string;
  port: string;
  onu: string;
  sn: string;
  onu_type_name: string;
  onu_type_id: string;
  olt_id: string;
  olt_name?: string;
  is_disabled?: string;
}

export interface SmartOltCatalogs {
  olts: SmartOltOltItem[];
  zones: Array<{ id: string; name: string }>;
  odbs: Array<{ id: string; name: string; zone_id?: string; zone_name?: string; nr_of_ports?: string }>;
  onuTypes: Array<{ id: string; name: string; pon_type?: string; capability?: string }>;
  speedProfiles: Array<{ id: string; name: string; speed?: string; direction?: string; type?: string }>;
  tr069Profiles: Array<{ id: string; name: string }>;
}

const onuCache = new Map<string, { fetchedAt: number; list: any[] }>();
const statusCache = new Map<string, { fetchedAt: number; map: Map<string, any> }>();
const oltCache = new Map<string, { fetchedAt: number; olts: SmartOltOltItem[] }>();
const unconfCache = new Map<string, { fetchedAt: number; list: SmartOltUnconfiguredOnu[] }>();
const catalogCache = new Map<string, { fetchedAt: number; data: SmartOltCatalogs }>();
const rateLimitUntil = new Map<string, number>(); // key = `${tenantId}:${bucket}`
const loadedFromDisk = new Set<string>();

const inflightOnus = new Map<string, Promise<any[]>>();
const inflightStatuses = new Map<string, Promise<Map<string, any>>>();
const inflightOlts = new Map<string, Promise<SmartOltOltItem[]>>();
const inflightCatalogs = new Map<string, Promise<SmartOltCatalogs>>();

// TTLs optimizados para los límites estrictos (HTTP 429) de SmartOLT API
const ONU_DETAILS_TTL_MS = 20 * 60_000; // 20 min (endpoint pesado: 2500+ ONUs)
const ONU_STATUS_TTL_MS = 5 * 60_000;   // 5 min (estados y señales en vivo)
const OLT_CACHE_TTL_MS = 10 * 60_000;   // 10 min (OLTs + temp + uptime)
const UNCONF_CACHE_TTL_MS = 2 * 60_000; // 2 min (ONUs sin autorizar)
const CATALOG_CACHE_TTL_MS = 60 * 60_000; // 60 min (catálogos estáticos)
const MIN_FORCE_DETAILS_INTERVAL_MS = 2 * 60_000; // mínimo 2 min entre force en get_all_onus_details

function snapshotPath(tenantId: string): string {
  return getTenantFilePath(tenantId, "smartolt_snapshot.json");
}

function hydrateFromDisk(tenantId: string) {
  if (loadedFromDisk.has(tenantId)) return;
  loadedFromDisk.add(tenantId);
  try {
    const fp = snapshotPath(tenantId);
    if (!fs.existsSync(fp)) return;
    const raw = JSON.parse(fs.readFileSync(fp, "utf-8"));
    if (Array.isArray(raw?.onus) && raw.onus.length) {
      onuCache.set(tenantId, { fetchedAt: Number(raw.onusFetchedAt || 0), list: raw.onus });
    }
    if (raw?.statuses && typeof raw.statuses === "object") {
      const m = new Map<string, any>(Object.entries(raw.statuses));
      statusCache.set(tenantId, { fetchedAt: Number(raw.statusesFetchedAt || 0), map: m });
    }
    if (Array.isArray(raw?.olts) && raw.olts.length) {
      oltCache.set(tenantId, { fetchedAt: Number(raw.oltsFetchedAt || 0), olts: raw.olts });
    }
    if (Array.isArray(raw?.unconfigured)) {
      unconfCache.set(`${tenantId}:all`, {
        fetchedAt: Number(raw.unconfFetchedAt || 0),
        list: raw.unconfigured,
      });
    }
    if (raw?.catalogs && typeof raw.catalogs === "object") {
      catalogCache.set(tenantId, { fetchedAt: Number(raw.catalogsFetchedAt || 0), data: raw.catalogs });
    }
  } catch {
    // ignorar snapshot corrupto
  }
}

let persistTimers = new Map<string, NodeJS.Timeout>();
function schedulePersistSnapshot(tenantId: string) {
  const prev = persistTimers.get(tenantId);
  if (prev) clearTimeout(prev);
  const t = setTimeout(() => {
    persistTimers.delete(tenantId);
    try {
      const fp = snapshotPath(tenantId);
      const dir = path.dirname(fp);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      const stEntry = statusCache.get(tenantId);
      const stObj: Record<string, any> = {};
      if (stEntry) {
        for (const [k, v] of stEntry.map.entries()) stObj[k] = v;
      }
      const payload = {
        savedAt: Date.now(),
        onusFetchedAt: onuCache.get(tenantId)?.fetchedAt || 0,
        onus: onuCache.get(tenantId)?.list || [],
        statusesFetchedAt: stEntry?.fetchedAt || 0,
        statuses: stObj,
        oltsFetchedAt: oltCache.get(tenantId)?.fetchedAt || 0,
        olts: oltCache.get(tenantId)?.olts || [],
        unconfFetchedAt: unconfCache.get(`${tenantId}:all`)?.fetchedAt || 0,
        unconfigured: unconfCache.get(`${tenantId}:all`)?.list || [],
        catalogsFetchedAt: catalogCache.get(tenantId)?.fetchedAt || 0,
        catalogs: catalogCache.get(tenantId)?.data || null,
      };
      fs.writeFileSync(fp, JSON.stringify(payload), "utf-8");
    } catch {
      // no bloquear por error de escritura
    }
  }, 500);
  persistTimers.set(tenantId, t);
}

function checkCooldown(tenantId: string, bucket: string): number {
  const until = rateLimitUntil.get(`${tenantId}:${bucket}`) || 0;
  return until > Date.now() ? Math.ceil((until - Date.now()) / 1000) : 0;
}

function setCooldown(tenantId: string, bucket: string, seconds = 180) {
  rateLimitUntil.set(`${tenantId}:${bucket}`, Date.now() + seconds * 1000);
}

export function getSmartOltLastSync(tenantId: string): number | null {
  hydrateFromDisk(tenantId);
  return (
    statusCache.get(tenantId)?.fetchedAt ||
    onuCache.get(tenantId)?.fetchedAt ||
    oltCache.get(tenantId)?.fetchedAt ||
    null
  );
}

export function clearSmartOltCache(tenantId?: string) {
  if (tenantId) {
    onuCache.delete(tenantId);
    statusCache.delete(tenantId);
    oltCache.delete(tenantId);
    unconfCache.delete(`${tenantId}:all`);
    catalogCache.delete(tenantId);
    inflightOnus.delete(tenantId);
    inflightStatuses.delete(tenantId);
    inflightOlts.delete(tenantId);
    inflightCatalogs.delete(tenantId);
  } else {
    onuCache.clear();
    statusCache.clear();
    oltCache.clear();
    unconfCache.clear();
    catalogCache.clear();
    inflightOnus.clear();
    inflightStatuses.clear();
    inflightOlts.clear();
    inflightCatalogs.clear();
  }
}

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

  clearSmartOltCache(tenantId);
  return { enabled: nextEnabled, subdomain: nextSubdomain, apiKey: nextApiKey };
}

function rawHttpRequest(
  urlStr: string,
  options: {
    method: "GET" | "POST";
    headers: Record<string, string>;
    body?: string;
    timeoutMs: number;
  }
): Promise<{ status: number; headers: http.IncomingHttpHeaders; buffer: Buffer }> {
  return new Promise((resolve, reject) => {
    const parsed = new URL(urlStr);
    const isHttps = parsed.protocol === "https:";
    const mod = isHttps ? https : http;
    const reqHeaders: Record<string, string | number> = { ...options.headers };
    if (options.body !== undefined) {
      reqHeaders["Content-Length"] = Buffer.byteLength(options.body);
    }

    const req = mod.request(
      {
        protocol: parsed.protocol,
        hostname: parsed.hostname,
        port: parsed.port || (isHttps ? 443 : 80),
        path: `${parsed.pathname}${parsed.search}`,
        method: options.method,
        headers: reqHeaders,
        agent: isHttps ? smartOltHttpsAgent : smartOltHttpAgent,
        family: 4, // Forzar IPv4 para evitar cuelgues IPv6 en VPS
        timeout: options.timeoutMs,
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("end", () => {
          resolve({
            status: res.statusCode || 0,
            headers: res.headers,
            buffer: Buffer.concat(chunks),
          });
        });
      }
    );

    req.on("timeout", () => {
      req.destroy(new Error(`ETIMEDOUT (${Math.round(options.timeoutMs / 1000)}s)`));
    });
    req.on("error", (err) => reject(err));

    if (options.body) {
      req.write(options.body);
    }
    req.end();
  });
}

async function smartOltRequest<T = any>(
  cfg: SmartOltConfig,
  endpoint: string,
  method: "GET" | "POST" = "GET",
  body?: Record<string, any>,
  timeoutMs = 35000
): Promise<T> {
  const base = normalizeSmartOltBaseUrl(cfg.subdomain);
  if (!base || !cfg.apiKey) {
    throw new Error("SmartOLT no está configurado (falta subdominio o API Key X-Token).");
  }
  const url = `${base}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;
  const headers: Record<string, string> = {
    "X-Token": cfg.apiKey,
    Accept: "application/json",
    "User-Agent": "TurboNetwork-SaaS/3.0",
  };
  let payload: string | undefined;
  if (method === "POST" && body) {
    headers["Content-Type"] = "application/x-www-form-urlencoded";
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(body)) {
      if (v !== undefined && v !== null && String(v) !== "") {
        params.append(k, String(v));
      }
    }
    payload = params.toString();
  }

  let lastErr: any = null;
  const maxAttempts = method === "GET" ? 3 : 1;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await rawHttpRequest(url, { method, headers, body: payload, timeoutMs });
      const text = res.buffer.toString("utf-8");
      let json: any = null;
      try {
        json = text ? JSON.parse(text) : {};
      } catch {
        throw new Error(`Respuesta inválida de SmartOLT (HTTP ${res.status})`);
      }
      if (res.status === 429) {
        const retryAfter = Number(res.headers["retry-after"] || 0);
        const e: any = new Error(
          `Límite temporal de API SmartOLT (HTTP 429). Reintentando automáticamente en ${retryAfter > 0 ? retryAfter : 180}s.`
        );
        e.isRateLimit = true;
        e.retryAfterSec = retryAfter > 0 ? retryAfter : 180;
        throw e;
      }
      if (res.status < 200 || res.status >= 300 || json?.status === false) {
        if (attempt < maxAttempts && res.status >= 500) {
          await new Promise((r) => setTimeout(r, 900 * attempt));
          continue;
        }
        throw new Error(json?.error || json?.message || `Error SmartOLT HTTP ${res.status}`);
      }
      return json as T;
    } catch (err: any) {
      if (err?.isRateLimit) throw err; // NUNCA reintentar inmediatamente un 429
      lastErr = err;
      const code = String(err?.code || err?.message || "");
      const isTransient = /ETIMEDOUT|ECONNRESET|EPIPE|EAI_AGAIN|socket hang up/i.test(code);
      if (attempt < maxAttempts && isTransient) {
        await new Promise((r) => setTimeout(r, 800 * attempt));
        continue;
      }
      const hostHint = (() => {
        try {
          return new URL(url).host;
        } catch {
          return cfg.subdomain;
        }
      })();
      throw new Error(`SmartOLT (${hostHint}): ${err?.code || err?.message || "Error de conexión"}`);
    }
  }
  throw lastErr;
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
    telnet_port: String(o.telnet_port || ""),
    snmp_port: String(o.snmp_port || ""),
  }));
  return { ok: true, olts };
}

export async function getSmartOltHealth(tenantId: string, force = false): Promise<SmartOltOltItem[]> {
  hydrateFromDisk(tenantId);
  const cfg = await getSmartOltConfig(tenantId);
  if (!cfg.enabled || !cfg.subdomain || !cfg.apiKey) return [];
  const cached = oltCache.get(tenantId);
  const cooldown = checkCooldown(tenantId, "olts");
  if (cooldown > 0 && cached) return cached.olts;
  if (!force && cached && Date.now() - cached.fetchedAt < OLT_CACHE_TTL_MS) {
    return cached.olts;
  }
  if (inflightOlts.has(tenantId)) {
    return inflightOlts.get(tenantId)!;
  }
  const promise = (async () => {
    try {
      const { olts } = await testSmartOltConnection(cfg.subdomain, cfg.apiKey);
      const enriched: SmartOltOltItem[] = [];
      for (const olt of olts.slice(0, 12)) {
        try {
          const info = await smartOltRequest<any>(
            cfg,
            `/olt/get_olt_uptime_and_env_temperature/${encodeURIComponent(olt.id)}`,
            "GET",
            undefined,
            15000
          );
          const r = info?.response || info || {};
          enriched.push({
            ...olt,
            uptime: String(r.uptime || r.olt_uptime || ""),
            env_temp: String(r.env_temp || r.temperature || ""),
          });
        } catch (e: any) {
          if (e?.isRateLimit) setCooldown(tenantId, "olts", e.retryAfterSec || 180);
          enriched.push(olt);
        }
      }
      oltCache.set(tenantId, { fetchedAt: Date.now(), olts: enriched });
      schedulePersistSnapshot(tenantId);
      return enriched;
    } catch (err: any) {
      if (err?.isRateLimit) setCooldown(tenantId, "olts", err.retryAfterSec || 180);
      if (cached) return cached.olts;
      throw err;
    } finally {
      inflightOlts.delete(tenantId);
    }
  })();
  inflightOlts.set(tenantId, promise);
  return promise;
}

export async function getOltCardsAndPorts(
  tenantId: string,
  oltId: string
): Promise<{ cards: SmartOltCardItem[]; ponPorts: SmartOltPonPortItem[]; vlans: any[] }> {
  const cfg = await getSmartOltConfig(tenantId);
  if (!cfg.enabled || !cfg.subdomain || !cfg.apiKey) {
    throw new Error("SmartOLT no está activo.");
  }
  const safeOlt = encodeURIComponent(String(oltId || "").trim());
  const [cardsRes, portsRes, vlansRes] = await Promise.all([
    smartOltRequest<any>(cfg, `/system/get_olt_cards_details/${safeOlt}`, "GET").catch(() => null),
    smartOltRequest<any>(cfg, `/system/get_olt_pon_ports_details/${safeOlt}`, "GET").catch(() => null),
    smartOltRequest<any>(cfg, `/system/get_olt_vlans/${safeOlt}`, "GET").catch(() => null),
  ]);

  const rawCards = Array.isArray(cardsRes?.response) ? cardsRes.response : [];
  const cards: SmartOltCardItem[] = rawCards.map((c: any) => ({
    slot: String(c.slot ?? ""),
    type: String(c.type || c.real_type || "—"),
    real_type: String(c.real_type || ""),
    ports: String(c.ports ?? "0"),
    software_version: String(c.software_version || ""),
    status: String(c.status || "Unknown"),
    role: String(c.role || ""),
  }));

  const rawPorts = Array.isArray(portsRes?.response) ? portsRes.response : [];
  const ponPorts: SmartOltPonPortItem[] = rawPorts.map((p: any) => ({
    board: String(p.board ?? ""),
    pon_port: String(p.pon_port ?? p.port ?? ""),
    pon_type: String(p.pon_type || "GPON").toUpperCase(),
    admin_status: String(p.admin_status || "Enabled"),
    operational_status: String(p.operational_status || "Unknown"),
    description: String(p.description || ""),
    min_range: String(p.min_range || ""),
    max_range: String(p.max_range || ""),
    tx_power: String(p.tx_power || ""),
    onus_count: Number(p.onus_count ?? 0) || 0,
    online_onus_count: Number(p.online_onus_count ?? 0) || 0,
    average_signal: String(p.average_signal || ""),
  }));

  const vlans = Array.isArray(vlansRes?.response) ? vlansRes.response : [];
  return { cards, ponPorts, vlans };
}

export async function getSmartOltCatalogs(
  tenantId: string,
  force = false
): Promise<SmartOltCatalogs> {
  hydrateFromDisk(tenantId);
  const cfg = await getSmartOltConfig(tenantId);
  if (!cfg.enabled || !cfg.subdomain || !cfg.apiKey) {
    return { olts: [], zones: [], odbs: [], onuTypes: [], speedProfiles: [], tr069Profiles: [] };
  }
  const cached = catalogCache.get(tenantId);
  const cooldown = checkCooldown(tenantId, "catalogs");
  if (cooldown > 0 && cached) return cached.data;
  if (!force && cached && Date.now() - cached.fetchedAt < CATALOG_CACHE_TTL_MS) {
    return cached.data;
  }
  if (inflightCatalogs.has(tenantId)) {
    return inflightCatalogs.get(tenantId)!;
  }

  const promise = (async () => {
    try {
      const [oltsRes, zonesRes, odbsRes, typesRes, speedsRes, tr069Res] = await Promise.all([
        testSmartOltConnection(cfg.subdomain, cfg.apiKey).catch(() => ({ ok: false, olts: [] })),
        smartOltRequest<any>(cfg, "/system/get_zones", "GET").catch(() => null),
        smartOltRequest<any>(cfg, "/system/get_odbs", "GET").catch(() => null),
        smartOltRequest<any>(cfg, "/system/get_onu_types", "GET").catch(() => null),
        smartOltRequest<any>(cfg, "/system/get_speed_profiles", "GET").catch(() => null),
        smartOltRequest<any>(cfg, "/system/get_tr069_profiles", "GET").catch(() => null),
      ]);

      const data: SmartOltCatalogs = {
        olts: oltsRes.olts || [],
        zones: (Array.isArray(zonesRes?.response) ? zonesRes.response : []).map((z: any) => ({
          id: String(z.id ?? ""),
          name: String(z.name || ""),
        })),
        odbs: (Array.isArray(odbsRes?.response) ? odbsRes.response : []).map((o: any) => ({
          id: String(o.id ?? ""),
          name: String(o.name || ""),
          zone_id: String(o.zone_id ?? ""),
          zone_name: String(o.zone_name || ""),
          nr_of_ports: String(o.nr_of_ports ?? ""),
        })),
        onuTypes: (Array.isArray(typesRes?.response) ? typesRes.response : []).map((t: any) => ({
          id: String(t.id ?? ""),
          name: String(t.name || ""),
          pon_type: String(t.pon_type || "gpon"),
          capability: String(t.capability || ""),
        })),
        speedProfiles: (Array.isArray(speedsRes?.response) ? speedsRes.response : []).map((s: any) => ({
          id: String(s.id ?? ""),
          name: String(s.name || ""),
          speed: String(s.speed ?? ""),
          direction: String(s.direction || s.type || ""),
          type: String(s.type || ""),
        })),
        tr069Profiles: (Array.isArray(tr069Res?.response) ? tr069Res.response : []).map((p: any) => ({
          id: String(p.id ?? ""),
          name: String(p.name || ""),
        })),
      };

      const hasAny =
        data.zones.length || data.odbs.length || data.onuTypes.length || data.speedProfiles.length;
      if (hasAny || !cached) {
        catalogCache.set(tenantId, { fetchedAt: Date.now(), data });
        schedulePersistSnapshot(tenantId);
        return data;
      }
      return cached.data;
    } catch (err: any) {
      if (err?.isRateLimit) setCooldown(tenantId, "catalogs", err.retryAfterSec || 180);
      if (cached) return cached.data;
      throw err;
    } finally {
      inflightCatalogs.delete(tenantId);
    }
  })();

  inflightCatalogs.set(tenantId, promise);
  return promise;
}

export async function getCachedAllOnus(
  tenantId: string,
  cfg: SmartOltConfig,
  force = false
): Promise<any[]> {
  hydrateFromDisk(tenantId);
  const cached = onuCache.get(tenantId);
  const cooldown = checkCooldown(tenantId, "onus_details");
  if (cooldown > 0) {
    if (cached && cached.list.length) return cached.list;
    throw new Error(`SmartOLT en espera por límite de peticiones (429). Reintento disponible en ${cooldown}s.`);
  }
  const age = cached ? Date.now() - cached.fetchedAt : Infinity;
  // Si no se fuerza y está dentro de 20 min, devolver instantáneo desde memoria/disco
  if (!force && cached && cached.list.length && age < ONU_DETAILS_TTL_MS) {
    return cached.list;
  }
  // Incluso con force=true, proteger get_all_onus_details con mínimo 2 min si ya tenemos lista
  if (force && cached && cached.list.length && age < MIN_FORCE_DETAILS_INTERVAL_MS) {
    return cached.list;
  }
  if (inflightOnus.has(tenantId)) {
    return inflightOnus.get(tenantId)!;
  }
  const promise = (async () => {
    try {
      const res = await smartOltRequest<{ onus?: any[]; response?: any[] }>(
        cfg,
        "/onu/get_all_onus_details",
        "GET",
        undefined,
        40000
      );
      const list = Array.isArray(res?.onus)
        ? res.onus
        : Array.isArray(res?.response)
        ? res.response
        : [];
      onuCache.set(tenantId, { fetchedAt: Date.now(), list });
      schedulePersistSnapshot(tenantId);
      return list;
    } catch (err: any) {
      if (err?.isRateLimit) setCooldown(tenantId, "onus_details", err.retryAfterSec || 180);
      if (cached && cached.list.length) return cached.list;
      throw err;
    } finally {
      inflightOnus.delete(tenantId);
    }
  })();
  inflightOnus.set(tenantId, promise);
  return promise;
}

async function getCachedStatusesMap(
  tenantId: string,
  cfg: SmartOltConfig,
  force = false
): Promise<Map<string, any>> {
  hydrateFromDisk(tenantId);
  const cached = statusCache.get(tenantId);
  const cooldown = checkCooldown(tenantId, "onus_status");
  if (cooldown > 0 && cached) {
    return cached.map;
  }
  if (!force && cached && Date.now() - cached.fetchedAt < ONU_STATUS_TTL_MS) {
    return cached.map;
  }
  if (inflightStatuses.has(tenantId)) {
    return inflightStatuses.get(tenantId)!;
  }
  const promise = (async () => {
    const map = new Map<string, any>(cached?.map || []);
    let updated = false;
    try {
      const stRes = await smartOltRequest<any>(cfg, "/onu/get_onus_statuses", "GET", undefined, 30000).catch((e) => {
        if (e?.isRateLimit) setCooldown(tenantId, "onus_status", e.retryAfterSec || 180);
        return null;
      });
      const stList = Array.isArray(stRes?.response) ? stRes.response : [];
      if (stList.length) {
        updated = true;
        for (const s of stList) {
          const key = String(s.unique_external_id || s.sn || "").trim();
          if (key) map.set(key, { ...(map.get(key) || {}), ...s });
        }
      }
      if (checkCooldown(tenantId, "onus_status") === 0) {
        const sigRes = await smartOltRequest<any>(cfg, "/onu/get_onus_signals", "GET", undefined, 30000).catch((e) => {
          if (e?.isRateLimit) setCooldown(tenantId, "onus_status", e.retryAfterSec || 180);
          return null;
        });
        const sigList = Array.isArray(sigRes?.response) ? sigRes.response : [];
        if (sigList.length) {
          updated = true;
          for (const g of sigList) {
            const key = String(g.unique_external_id || g.sn || "").trim();
            if (key) map.set(key, { ...(map.get(key) || {}), ...g });
          }
        }
      }
    } catch {
      // mantener caché anterior
    } finally {
      inflightStatuses.delete(tenantId);
    }
    if (updated || !cached) {
      statusCache.set(tenantId, { fetchedAt: Date.now(), map });
      if (updated) schedulePersistSnapshot(tenantId);
    }
    return map;
  })();
  inflightStatuses.set(tenantId, promise);
  return promise;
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

export function parseSignalNumeric(rxRaw: string): number | null {
  const match = String(rxRaw || "").match(/-?\d+(?:\.\d+)?/);
  if (!match) return null;
  const val = Number(match[0]);
  if (!Number.isFinite(val) || val === 0) return null;
  return val;
}

export async function listAllOnusSummary(
  tenantId: string,
  force = false
): Promise<{ enabled: boolean; onus: SmartOltOnuSummary[] }> {
  const cfg = await getSmartOltConfig(tenantId);
  if (!cfg.enabled || !cfg.subdomain || !cfg.apiKey) {
    return { enabled: false, onus: [] };
  }
  const [rawList, liveMap] = await Promise.all([
    getCachedAllOnus(tenantId, cfg, force),
    getCachedStatusesMap(tenantId, cfg, force),
  ]);

  const onus: SmartOltOnuSummary[] = rawList.map((o: any) => {
    const extId = String(o.unique_external_id || o.sn || "").trim();
    const live = liveMap.get(extId) || liveMap.get(String(o.sn || "").trim()) || {};
    const rxPower = String(
      live.signal_1310 ||
        live.onu_signal_1310 ||
        live.signal_value ||
        o.signal_1310 ||
        o.onu_signal_value ||
        o.rx_power ||
        ""
    ).trim();
    const txPower = String(
      live.signal_1490 || live.onu_signal_1490 || o.signal_1490 || o.tx_power || ""
    ).trim();
    const status = String(live.status || o.status || o.onu_status || "Unknown");
    const sig = classifyOpticalSignal(rxPower);
    const servicePorts = Array.isArray(o.service_ports) ? o.service_ports : [];

    return {
      externalId: extId,
      sn: String(o.sn || ""),
      name: String(o.name || ""),
      oltId: String(o.olt_id || ""),
      oltName: String(o.olt_name || o.olt_id || ""),
      board: String(o.board || ""),
      port: String(o.port || ""),
      onuId: String(o.onu || ""),
      ponType: String(o.pon_type || "GPON").toUpperCase(),
      onuType: String(o.onu_type_name || o.onu_type || "—"),
      zone: String(o.zone_name || "—"),
      odb: String(o.odb_name || o.splitter || "—"),
      address: String(o.address || ""),
      status,
      adminStatus: String(o.administrative_status || "enabled"),
      rxPower: rxPower || "—",
      txPower: txPower || "—",
      signalQuality: sig.quality,
      signalLabel: sig.label,
      mode: String(o.mode || "Routing"),
      wanVlan: String(o.wan_vlan || o.vlan || "—"),
      downloadProfile: String(o.download_speed_profile_name || servicePorts[0]?.download_speed || "—"),
      uploadProfile: String(o.upload_speed_profile_name || servicePorts[0]?.upload_speed || "—"),
      authorizationDate: String(o.authorization_date || "—"),
      distance: String(o.distance || o.onu_distance || ""),
      uptime: String(o.uptime || o.onu_uptime || ""),
      catvStatus: String(o.catv || o.catv_status || "—"),
    };
  });

  return { enabled: true, onus };
}

export async function getUnconfiguredOnus(
  tenantId: string,
  oltId?: string,
  force = false
): Promise<SmartOltUnconfiguredOnu[]> {
  hydrateFromDisk(tenantId);
  const cfg = await getSmartOltConfig(tenantId);
  if (!cfg.enabled || !cfg.subdomain || !cfg.apiKey) return [];
  const cacheKey = `${tenantId}:${oltId || "all"}`;
  const cached = unconfCache.get(cacheKey);
  const cooldown = checkCooldown(tenantId, "unconf");
  if (cooldown > 0 && cached) return cached.list;
  if (!force && cached && Date.now() - cached.fetchedAt < UNCONF_CACHE_TTL_MS) {
    return cached.list;
  }
  const endpoint = oltId
    ? `/onu/unconfigured_onus_for_olt/${encodeURIComponent(oltId)}`
    : "/onu/unconfigured_onus";
  try {
    const res = await smartOltRequest<any>(cfg, endpoint, "GET", undefined, 25000);
    const raw = Array.isArray(res?.response) ? res.response : [];
    const list = raw.map((u: any) => ({
      pon_type: String(u.pon_type || "gpon"),
      board: String(u.board ?? ""),
      port: String(u.port ?? ""),
      onu: String(u.onu ?? ""),
      sn: String(u.sn || ""),
      onu_type_name: String(u.onu_type_name || u.onu_type || ""),
      onu_type_id: String(u.onu_type_id || ""),
      olt_id: String(u.olt_id || oltId || ""),
      olt_name: String(u.olt_name || ""),
      is_disabled: String(u.is_disabled || "0"),
    }));
    unconfCache.set(cacheKey, { fetchedAt: Date.now(), list });
    if (!oltId) schedulePersistSnapshot(tenantId);
    return list;
  } catch (err: any) {
    if (err?.isRateLimit) setCooldown(tenantId, "unconf", err.retryAfterSec || 180);
    if (cached) return cached.list;
    throw err;
  }
}

export interface AuthorizeOnuPayload {
  olt_id: string;
  pon_type: string;
  board: string;
  port: string;
  sn: string;
  onu_type: string;
  onu_mode: "Routing" | "Bridging";
  vlan: string;
  zone: string;
  odb?: string;
  name: string;
  address_or_comment?: string;
  onu_external_id?: string;
  upload_speed_profile_name?: string;
  download_speed_profile_name?: string;
}

export async function authorizeSmartOltOnu(
  tenantId: string,
  payload: AuthorizeOnuPayload
): Promise<{ success: boolean; message: string; raw?: any }> {
  const cfg = await getSmartOltConfig(tenantId);
  if (!cfg.enabled || !cfg.subdomain || !cfg.apiKey) {
    throw new Error("SmartOLT no está activo.");
  }
  const body: Record<string, any> = {
    olt_id: payload.olt_id,
    pon_type: (payload.pon_type || "gpon").toLowerCase(),
    board: payload.board,
    port: payload.port,
    sn: payload.sn,
    onu_type: payload.onu_type,
    onu_mode: payload.onu_mode || "Routing",
    vlan: payload.vlan,
    zone: payload.zone,
    odb: payload.odb || "",
    name: payload.name,
    address_or_comment: payload.address_or_comment || "",
    onu_external_id: payload.onu_external_id || payload.sn,
    upload_speed_profile_name: payload.upload_speed_profile_name || "",
    download_speed_profile_name: payload.download_speed_profile_name || "",
  };
  const res = await smartOltRequest<any>(cfg, "/onu/authorize_onu", "POST", body, 25000);
  clearSmartOltCache(tenantId);
  return {
    success: true,
    message: res?.response || "ONU autorizada correctamente en SmartOLT.",
    raw: res,
  };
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
  let catvStatus = String(matched.catv || matched.catv_status || "—");

  let detailObj: any = matched;
  if (extId) {
    const [stRes, sigRes, fullRes, spRes, catvRes] = await Promise.all([
      smartOltRequest<any>(cfg, `/onu/get_onu_status/${encodeURIComponent(extId)}`, "GET").catch(() => null),
      smartOltRequest<any>(cfg, `/onu/get_onu_signal/${encodeURIComponent(extId)}`, "GET").catch(() => null),
      smartOltRequest<any>(cfg, `/onu/get_onu_details/${encodeURIComponent(extId)}`, "GET").catch(() => null),
      smartOltRequest<any>(cfg, `/onu/get_onu_speed_profiles/${encodeURIComponent(extId)}`, "GET").catch(() => null),
      smartOltRequest<any>(cfg, `/onu/get_onu_catv_status/${encodeURIComponent(extId)}`, "GET").catch(() => null),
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
    if (catvRes?.onu_catv_status) {
      catvStatus = String(catvRes.onu_catv_status);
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
    oltId: String(detailObj.olt_id || ""),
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
    catvStatus,
    servicePorts,
    ethernetPorts,
  };
}

export async function getOnuAdvancedInfo(
  tenantId: string,
  externalId: string
): Promise<{ fullStatus: string; runningConfig: string; macs: string[] }> {
  const cfg = await getSmartOltConfig(tenantId);
  if (!cfg.enabled || !cfg.subdomain || !cfg.apiKey) {
    throw new Error("SmartOLT no está activo.");
  }
  const safeId = encodeURIComponent(String(externalId || "").trim());
  const [fullRes, runRes] = await Promise.all([
    smartOltRequest<any>(cfg, `/onu/get_onu_full_status_info/${safeId}`, "GET").catch(() => null),
    smartOltRequest<any>(cfg, `/onu/get_onu_running_config/${safeId}`, "GET").catch(() => null),
  ]);

  const fullStatus = String(fullRes?.full_status_info || fullRes?.response || "").trim();
  const runningConfig = String(runRes?.running_config || runRes?.response || "").trim();

  // Extraer direcciones MAC del full_status_info si existen
  const macMatches = fullStatus.match(/([0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}|([0-9A-Fa-f]{4}\.){2}[0-9A-Fa-f]{4}/g) || [];
  const macs = Array.from(new Set(macMatches.map((m) => m.toUpperCase())));

  return { fullStatus, runningConfig, macs };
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
  try {
    const res = await rawHttpRequest(`${base}${endpoint}`, {
      method: "GET",
      headers: { "X-Token": cfg.apiKey, "User-Agent": "TurboNetwork-SaaS/3.0" },
      timeoutMs: 15000,
    });
    if (res.status < 200 || res.status >= 300) return null;
    const ct = String(res.headers["content-type"] || "image/png");
    if (!ct.startsWith("image/")) return null;
    return { contentType: ct, buffer: res.buffer };
  } catch {
    return null;
  }
}

export async function runSmartOltOnuAction(
  tenantId: string,
  externalId: string,
  action: "reboot" | "enable" | "disable" | "resync" | "factory_reset" | "delete" | "enable_catv" | "disable_catv"
): Promise<{ success: boolean; message: string }> {
  const cfg = await getSmartOltConfig(tenantId);
  if (!cfg.enabled || !cfg.subdomain || !cfg.apiKey) {
    throw new Error("SmartOLT no está activo.");
  }
  const safeId = encodeURIComponent(String(externalId || "").trim());
  if (!safeId) throw new Error("Falta el identificador de la ONU.");

  const endpointMap: Record<typeof action, string> = {
    reboot: `/onu/reboot/${safeId}`,
    enable: `/onu/enable/${safeId}`,
    disable: `/onu/disable/${safeId}`,
    resync: `/onu/resync_config/${safeId}`,
    factory_reset: `/onu/restore_factory_defaults/${safeId}`,
    delete: `/onu/delete/${safeId}`,
    enable_catv: `/onu/enable_catv/${safeId}`,
    disable_catv: `/onu/disable_catv/${safeId}`,
  };

  await smartOltRequest(cfg, endpointMap[action], "POST");
  clearSmartOltCache(tenantId);

  const labels: Record<typeof action, string> = {
    reboot: "Reinicio remoto enviado a la ONU.",
    enable: "Servicio habilitado en SmartOLT.",
    disable: "Servicio suspendido en SmartOLT.",
    resync: "Resincronización de configuración enviada a la ONU.",
    factory_reset: "Restauración de fábrica enviada a la ONU.",
    delete: "ONU desautorizada y eliminada de la OLT.",
    enable_catv: "Puerto CATV habilitado en la ONU.",
    disable_catv: "Puerto CATV deshabilitado en la ONU.",
  };
  return { success: true, message: labels[action] };
}

export async function updateOnuSpeedProfiles(
  tenantId: string,
  externalId: string,
  uploadProfile: string,
  downloadProfile: string
): Promise<{ success: boolean; message: string }> {
  const cfg = await getSmartOltConfig(tenantId);
  if (!cfg.enabled || !cfg.subdomain || !cfg.apiKey) {
    throw new Error("SmartOLT no está activo.");
  }
  const safeId = encodeURIComponent(String(externalId || "").trim());
  await smartOltRequest(cfg, `/onu/update_onu_speed_profiles/${safeId}`, "POST", {
    upload_speed_profile_name: uploadProfile,
    download_speed_profile_name: downloadProfile,
  });
  clearSmartOltCache(tenantId);
  return {
    success: true,
    message: `Perfiles aplicados en OLT (Down: ${downloadProfile} / Up: ${uploadProfile}).`,
  };
}

export async function toggleOnuEthernetPort(
  tenantId: string,
  externalId: string,
  ethernetPort: string,
  enable: boolean
): Promise<{ success: boolean; message: string }> {
  const cfg = await getSmartOltConfig(tenantId);
  if (!cfg.enabled || !cfg.subdomain || !cfg.apiKey) {
    throw new Error("SmartOLT no está activo.");
  }
  const safeId = encodeURIComponent(String(externalId || "").trim());
  const endpoint = enable
    ? `/onu/enable_ethernet_port/${safeId}`
    : `/onu/disable_ethernet_port/${safeId}`;
  await smartOltRequest(cfg, endpoint, "POST", { ethernet_port: ethernetPort });
  clearSmartOltCache(tenantId);
  return {
    success: true,
    message: `Puerto Ethernet ${ethernetPort} ${enable ? "habilitado" : "deshabilitado"}.`,
  };
}

export async function updateOnuLocationDetails(
  tenantId: string,
  externalId: string,
  patch: {
    name?: string;
    address_or_comment?: string;
    zone?: string;
    odb?: string;
    odb_port?: string;
    contact?: string;
  }
): Promise<{ success: boolean; message: string }> {
  const cfg = await getSmartOltConfig(tenantId);
  if (!cfg.enabled || !cfg.subdomain || !cfg.apiKey) {
    throw new Error("SmartOLT no está activo.");
  }
  const safeId = encodeURIComponent(String(externalId || "").trim());
  await smartOltRequest(cfg, `/onu/update_location_details/${safeId}`, "POST", patch);
  clearSmartOltCache(tenantId);
  return { success: true, message: "Ubicación y detalles de ONU actualizados en SmartOLT." };
}
