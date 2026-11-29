import crypto from "crypto";
import fs from "fs";
import path from "path";
import { env } from "../../config/env";

const DATA_DIR = path.resolve(process.cwd(), "data");
const SESSIONS_FILE = path.join(DATA_DIR, ".sessions.json");
const IP_RULES_FILE = path.join(DATA_DIR, "ip_access_rules.json");

const SCRYPT_PREFIX = "scrypt$";
const LOGIN_WINDOW_MS = 10 * 60 * 1000; // 10 minutos
const LOGIN_MAX_ATTEMPTS = 5;
const LOGIN_LOCKOUT_MS = 10 * 60 * 1000; // 10 minutos de bloqueo tras exceder intentos

export interface SessionRecord {
  jti: string;
  userId: number;
  tenantId: string;
  ip: string;
  countryCode?: string;
  userAgent: string;
  deviceLabel?: string;
  deviceType?: "desktop" | "mobile" | "tablet" | "unknown";
  browser?: string;
  os?: string;
  lastPath?: string;
  createdAt: number;
  lastActivityAt: number;
  idleTimeoutMs: number;
  maxExpiresAt: number;
  revoked: boolean;
}

export interface IpAccessRule {
  id: string;
  tenantId: string; // "*" para global
  ruleType: "block" | "allow";
  matchType: "ip" | "cidr" | "country";
  value: string;
  reason: string;
  active: boolean;
  createdBy?: string;
  createdAt: string;
  expiresAt?: string | null;
}

interface RateLimitBucket {
  failures: number;
  firstFailureAt: number;
  lockedUntil: number;
}

const sessionsMap = new Map<string, SessionRecord>();
const rateLimitMap = new Map<string, RateLimitBucket>();
let ipRulesCache: IpAccessRule[] = [];
let flushTimer: NodeJS.Timeout | null = null;
let lastDiskMtimeMs = 0;

function loadIpRulesFromDisk(): void {
  try {
    if (!fs.existsSync(IP_RULES_FILE)) {
      ipRulesCache = [];
      return;
    }
    const parsed = JSON.parse(fs.readFileSync(IP_RULES_FILE, "utf-8"));
    ipRulesCache = Array.isArray(parsed) ? parsed : [];
  } catch {
    ipRulesCache = [];
  }
}

function saveIpRulesToDisk(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmp = `${IP_RULES_FILE}.tmp.${process.pid}`;
    fs.writeFileSync(tmp, JSON.stringify(ipRulesCache, null, 2), { encoding: "utf-8", mode: 0o600 });
    fs.renameSync(tmp, IP_RULES_FILE);
  } catch {}
}

function normalizeIp(rawIp: string): string {
  const s = String(rawIp || "").trim();
  if (s.startsWith("::ffff:")) return s.slice(7);
  return s;
}

function ipv4ToInt(ip: string): number | null {
  const parts = ip.split(".");
  if (parts.length !== 4) return null;
  let num = 0;
  for (const p of parts) {
    const n = Number(p);
    if (!Number.isInteger(n) || n < 0 || n > 255) return null;
    num = (num << 8) + n;
  }
  return num >>> 0;
}

function ipMatchesCidr(ip: string, cidr: string): boolean {
  const [net, bitsStr] = cidr.split("/");
  const bits = Number(bitsStr);
  if (!Number.isInteger(bits) || bits < 0 || bits > 32) return false;
  const ipInt = ipv4ToInt(ip);
  const netInt = ipv4ToInt(net);
  if (ipInt === null || netInt === null) return false;
  if (bits === 0) return true;
  const mask = (~0 << (32 - bits)) >>> 0;
  return (ipInt & mask) === (netInt & mask);
}

function parseUserAgentInfo(uaRaw: string): {
  deviceLabel: string;
  deviceType: "desktop" | "mobile" | "tablet" | "unknown";
  browser: string;
  os: string;
} {
  const ua = String(uaRaw || "");
  if (!ua) {
    return { deviceLabel: "Cliente API / Desconocido", deviceType: "unknown", browser: "Desconocido", os: "Desconocido" };
  }

  let os = "Otro OS";
  if (/Windows NT/i.test(ua)) os = "Windows";
  else if (/Android/i.test(ua)) os = "Android";
  else if (/iPhone|iPad|iPod/i.test(ua)) os = "iOS";
  else if (/Mac OS X|Macintosh/i.test(ua)) os = "macOS";
  else if (/Linux/i.test(ua)) os = "Linux";

  let browser = "Navegador";
  if (/Edg\//i.test(ua)) browser = "Edge";
  else if (/OPR\/|Opera/i.test(ua)) browser = "Opera";
  else if (/Chrome\//i.test(ua) && !/Chromium/i.test(ua)) browser = "Chrome";
  else if (/Firefox\//i.test(ua)) browser = "Firefox";
  else if (/Safari\//i.test(ua) && !/Chrome/i.test(ua)) browser = "Safari";
  else if (/Electron/i.test(ua)) browser = "TurboNetwork Desktop";
  else if (/Capacitor/i.test(ua)) browser = "App Móvil";

  let deviceType: "desktop" | "mobile" | "tablet" | "unknown" = "desktop";
  if (/iPad|Tablet|PlayBook/i.test(ua)) deviceType = "tablet";
  else if (/Mobile|Android|iPhone|iPod/i.test(ua)) deviceType = "mobile";

  return {
    deviceLabel: `${browser} en ${os}`,
    deviceType,
    browser,
    os,
  };
}

function loadSessionsFromDisk(): void {
  try {
    if (!fs.existsSync(SESSIONS_FILE)) return;
    const stat = fs.statSync(SESSIONS_FILE);
    lastDiskMtimeMs = stat.mtimeMs;
    const raw = fs.readFileSync(SESSIONS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const now = Date.now();
      for (const item of parsed) {
        if (item && item.jti && !item.revoked && item.maxExpiresAt > now) {
          sessionsMap.set(item.jti, item as SessionRecord);
        }
      }
    }
  } catch {
    // Si el archivo de sesiones está corrupto, iniciar limpio
  }
}

function reloadSessionsFromDiskIfChanged(): void {
  try {
    if (!fs.existsSync(SESSIONS_FILE)) return;
    const stat = fs.statSync(SESSIONS_FILE);
    if (stat.mtimeMs <= lastDiskMtimeMs) return;
    lastDiskMtimeMs = stat.mtimeMs;
    const raw = fs.readFileSync(SESSIONS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const now = Date.now();
      for (const item of parsed) {
        if (item && item.jti && !item.revoked && item.maxExpiresAt > now) {
          if (!sessionsMap.has(item.jti)) {
            sessionsMap.set(item.jti, item as SessionRecord);
          }
        }
      }
    }
  } catch {
    // Ignorar errores transitorios de lectura concurrente
  }
}

function flushSessionsNowSync(): void {
  try {
    if (flushTimer) {
      clearTimeout(flushTimer);
      flushTimer = null;
    }
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const now = Date.now();
    const active: SessionRecord[] = [];
    for (const [jti, s] of sessionsMap.entries()) {
      if (s.revoked || now >= s.maxExpiresAt || now - s.lastActivityAt > s.idleTimeoutMs) {
        sessionsMap.delete(jti);
      } else {
        active.push(s);
      }
    }
    const tmpFile = `${SESSIONS_FILE}.tmp.${process.pid}`;
    fs.writeFileSync(tmpFile, JSON.stringify(active, null, 2), { encoding: "utf-8", mode: 0o600 });
    fs.renameSync(tmpFile, SESSIONS_FILE);
    try {
      lastDiskMtimeMs = fs.statSync(SESSIONS_FILE).mtimeMs;
    } catch {}
  } catch {
    // Fallback: programar flush asíncrono si falló el sync
    scheduleSessionsFlush();
  }
}

function scheduleSessionsFlush(): void {
  if (flushTimer) return;
  flushTimer = setTimeout(async () => {
    flushTimer = null;
    try {
      if (!fs.existsSync(DATA_DIR)) {
        await fs.promises.mkdir(DATA_DIR, { recursive: true });
      }
      const now = Date.now();
      const active: SessionRecord[] = [];
      for (const [jti, s] of sessionsMap.entries()) {
        if (s.revoked || now >= s.maxExpiresAt || now - s.lastActivityAt > s.idleTimeoutMs) {
          sessionsMap.delete(jti);
        } else {
          active.push(s);
        }
      }
      await fs.promises.writeFile(SESSIONS_FILE, JSON.stringify(active, null, 2), { encoding: "utf-8", mode: 0o600 });
    } catch {
      // No bloquear operaciones por fallo de flush en disco
    }
  }, 5000);
  if (flushTimer.unref) flushTimer.unref();
}

loadSessionsFromDisk();
loadIpRulesFromDisk();

export class SecurityService {
  public static getIdleTimeoutMs(): number {
    return env.SESSION_IDLE_TIMEOUT_MINUTES * 60 * 1000;
  }

  public static getMaxSessionMs(): number {
    return env.SESSION_MAX_HOURS * 60 * 60 * 1000;
  }

  /**
   * Genera un hash criptográfico con sal aleatoria usando scrypt nativo.
   */
  public static hashPin(pin: string): string {
    const salt = crypto.randomBytes(16).toString("hex");
    const derived = crypto.scryptSync(pin, salt, 32).toString("hex");
    return `${SCRYPT_PREFIX}${salt}$${derived}`;
  }

  /**
   * Genera un identificador determinista HMAC-SHA256 para búsqueda rápida O(1)
   * y compatibilidad con marcaciones biométricas ZKTeco sin guardar el PIN en texto plano.
   */
  public static hmacPinLookup(pin: string): string {
    return crypto
      .createHmac("sha256", `${env.JWT_SECRET}:pin-lookup-v1`)
      .update(String(pin).trim())
      .digest("hex");
  }

  public static isHashedPin(value?: string): boolean {
    return typeof value === "string" && value.startsWith(SCRYPT_PREFIX);
  }

  /**
   * Verifica un PIN contra su hash scrypt o contra un PIN legado en texto plano.
   */
  public static verifyPin(
    candidatePin: string,
    user: { pin?: string; pinHash?: string }
  ): { valid: boolean; needsMigration: boolean } {
    const hashValue = user.pinHash || (this.isHashedPin(user.pin) ? user.pin : undefined);
    if (hashValue && hashValue.startsWith(SCRYPT_PREFIX)) {
      const parts = hashValue.slice(SCRYPT_PREFIX.length).split("$");
      if (parts.length === 2) {
        const [salt, storedHex] = parts;
        try {
          const derived = crypto.scryptSync(candidatePin, salt, 32);
          const storedBuf = Buffer.from(storedHex, "hex");
          if (derived.length === storedBuf.length && crypto.timingSafeEqual(derived, storedBuf)) {
            return { valid: true, needsMigration: Boolean(user.pin && !this.isHashedPin(user.pin)) };
          }
        } catch {
          return { valid: false, needsMigration: false };
        }
      }
      return { valid: false, needsMigration: false };
    }

    // Compatibilidad transparente con PIN legado en texto plano (se migra al instante)
    if (typeof user.pin === "string" && /^\d{8}$/.test(user.pin)) {
      const a = Buffer.from(candidatePin, "utf-8");
      const b = Buffer.from(user.pin, "utf-8");
      if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
        return { valid: true, needsMigration: true };
      }
    }

    return { valid: false, needsMigration: false };
  }

  /**
   * Control de fuerza bruta por IP en login por PIN / 2FA.
   */
  public static checkLoginRateLimit(ip: string): { allowed: boolean; retryAfterSeconds: number } {
    const key = ip || "unknown";
    const bucket = rateLimitMap.get(key);
    if (!bucket) return { allowed: true, retryAfterSeconds: 0 };

    const now = Date.now();
    if (bucket.lockedUntil > now) {
      return {
        allowed: false,
        retryAfterSeconds: Math.max(1, Math.ceil((bucket.lockedUntil - now) / 1000)),
      };
    }

    if (now - bucket.firstFailureAt > LOGIN_WINDOW_MS) {
      rateLimitMap.delete(key);
    }

    return { allowed: true, retryAfterSeconds: 0 };
  }

  public static recordLoginFailure(ip: string): { locked: boolean; retryAfterSeconds: number; remainingAttempts: number } {
    const key = ip || "unknown";
    const now = Date.now();
    let bucket = rateLimitMap.get(key);

    if (!bucket || now - bucket.firstFailureAt > LOGIN_WINDOW_MS) {
      bucket = { failures: 1, firstFailureAt: now, lockedUntil: 0 };
    } else {
      bucket.failures += 1;
    }

    if (bucket.failures >= LOGIN_MAX_ATTEMPTS) {
      bucket.lockedUntil = now + LOGIN_LOCKOUT_MS;
      rateLimitMap.set(key, bucket);
      return {
        locked: true,
        retryAfterSeconds: Math.ceil(LOGIN_LOCKOUT_MS / 1000),
        remainingAttempts: 0,
      };
    }

    rateLimitMap.set(key, bucket);
    return {
      locked: false,
      retryAfterSeconds: 0,
      remainingAttempts: Math.max(0, LOGIN_MAX_ATTEMPTS - bucket.failures),
    };
  }

  public static clearLoginFailures(ip: string): void {
    rateLimitMap.delete(ip || "unknown");
  }

  /**
   * Registra una nueva sesión autenticada con control de inactividad y vida máxima.
   */
  public static createSession(params: {
    userId: number;
    tenantId: string;
    ip: string;
    userAgent: string;
    countryCode?: string;
  }): SessionRecord {
    const now = Date.now();
    const uaInfo = parseUserAgentInfo(params.userAgent || "");
    const record: SessionRecord = {
      jti: crypto.randomUUID(),
      userId: params.userId,
      tenantId: params.tenantId,
      ip: normalizeIp(params.ip),
      countryCode: params.countryCode ? String(params.countryCode).toUpperCase().slice(0, 4) : undefined,
      userAgent: (params.userAgent || "").slice(0, 200),
      deviceLabel: uaInfo.deviceLabel,
      deviceType: uaInfo.deviceType,
      browser: uaInfo.browser,
      os: uaInfo.os,
      createdAt: now,
      lastActivityAt: now,
      idleTimeoutMs: this.getIdleTimeoutMs(),
      maxExpiresAt: now + this.getMaxSessionMs(),
      revoked: false,
    };
    sessionsMap.set(record.jti, record);
    reloadSessionsFromDiskIfChanged();
    flushSessionsNowSync();
    return record;
  }

  /**
   * Valida si la sesión sigue vigente (no revocada, dentro de tiempo máximo y sin superar inactividad).
   */
  public static validateSession(
    jti: string,
    touch = true
  ): { valid: boolean; reason?: "not_found" | "revoked" | "expired_max" | "expired_idle"; session?: SessionRecord } {
    if (!jti) return { valid: false, reason: "not_found" };
    let session = sessionsMap.get(jti);
    if (!session) {
      reloadSessionsFromDiskIfChanged();
      session = sessionsMap.get(jti);
    }
    if (!session) return { valid: false, reason: "not_found" };
    if (session.revoked) {
      sessionsMap.delete(jti);
      return { valid: false, reason: "revoked" };
    }

    const now = Date.now();
    if (now >= session.maxExpiresAt) {
      sessionsMap.delete(jti);
      scheduleSessionsFlush();
      return { valid: false, reason: "expired_max" };
    }

    if (now - session.lastActivityAt > session.idleTimeoutMs) {
      sessionsMap.delete(jti);
      scheduleSessionsFlush();
      return { valid: false, reason: "expired_idle" };
    }

    if (touch && now - session.lastActivityAt > 10_000) {
      session.lastActivityAt = now;
      scheduleSessionsFlush();
    }

    return { valid: true, session };
  }

  public static revokeSession(jti?: string): boolean {
    if (!jti) return false;
    const s = sessionsMap.get(jti);
    if (!s) return false;
    s.revoked = true;
    sessionsMap.delete(jti);
    flushSessionsNowSync();
    return true;
  }

  public static revokeAllUserSessions(userId: number): number {
    let count = 0;
    for (const [jti, s] of sessionsMap.entries()) {
      if (s.userId === userId) {
        s.revoked = true;
        sessionsMap.delete(jti);
        count++;
      }
    }
    if (count > 0) flushSessionsNowSync();
    return count;
  }

  public static revokeOtherUserSessions(userId: number, exceptJti?: string): number {
    let count = 0;
    for (const [jti, s] of sessionsMap.entries()) {
      if (s.userId === userId && jti !== exceptJti) {
        s.revoked = true;
        sessionsMap.delete(jti);
        count++;
      }
    }
    if (count > 0) flushSessionsNowSync();
    return count;
  }

  public static listUserSessions(userId: number, currentJti?: string): Array<SessionRecord & { isCurrent: boolean }> {
    reloadSessionsFromDiskIfChanged();
    const now = Date.now();
    const items: Array<SessionRecord & { isCurrent: boolean }> = [];
    for (const [jti, s] of sessionsMap.entries()) {
      if (s.revoked || now >= s.maxExpiresAt || now - s.lastActivityAt > s.idleTimeoutMs) {
        sessionsMap.delete(jti);
        continue;
      }
      if (s.userId === userId) {
        const ua = s.deviceLabel ? null : parseUserAgentInfo(s.userAgent);
        items.push({
          ...s,
          deviceLabel: s.deviceLabel || ua?.deviceLabel || "Navegador Web",
          deviceType: s.deviceType || ua?.deviceType || "desktop",
          browser: s.browser || ua?.browser || "Navegador",
          os: s.os || ua?.os || "Desconocido",
          isCurrent: Boolean(currentJti && s.jti === currentJti),
        });
      }
    }
    return items.sort((a, b) => Number(b.isCurrent) - Number(a.isCurrent) || b.lastActivityAt - a.lastActivityAt);
  }

  public static listAllActiveSessions(tenantId?: string, currentJti?: string): Array<SessionRecord & { isCurrent: boolean }> {
    reloadSessionsFromDiskIfChanged();
    const now = Date.now();
    const items: Array<SessionRecord & { isCurrent: boolean }> = [];
    for (const [jti, s] of sessionsMap.entries()) {
      if (s.revoked || now >= s.maxExpiresAt || now - s.lastActivityAt > s.idleTimeoutMs) {
        sessionsMap.delete(jti);
        continue;
      }
      if (tenantId && tenantId !== "*" && s.tenantId !== tenantId) continue;
      const ua = s.deviceLabel ? null : parseUserAgentInfo(s.userAgent);
      items.push({
        ...s,
        deviceLabel: s.deviceLabel || ua?.deviceLabel || "Navegador Web",
        deviceType: s.deviceType || ua?.deviceType || "desktop",
        browser: s.browser || ua?.browser || "Navegador",
        os: s.os || ua?.os || "Desconocido",
        isCurrent: Boolean(currentJti && s.jti === currentJti),
      });
    }
    return items.sort((a, b) => b.lastActivityAt - a.lastActivityAt);
  }

  public static revokeSessionByOwnership(jti: string, actorUserId: number, canRevokeAny: boolean): boolean {
    const s = sessionsMap.get(jti);
    if (!s) return false;
    if (!canRevokeAny && s.userId !== actorUserId) return false;
    return this.revokeSession(jti);
  }

  // ============================================================================
  // REGLAS DE BLOQUEO / ACCESO POR IP, CIDR Y PAÍS
  // ============================================================================
  public static listIpAccessRules(tenantId?: string): IpAccessRule[] {
    const now = Date.now();
    return ipRulesCache.filter((r) => {
      if (r.expiresAt && new Date(r.expiresAt).getTime() <= now) return false;
      if (!tenantId || tenantId === "*") return true;
      return r.tenantId === "*" || r.tenantId === tenantId;
    });
  }

  public static addIpAccessRule(input: {
    tenantId?: string;
    ruleType: "block" | "allow";
    matchType: "ip" | "cidr" | "country";
    value: string;
    reason?: string;
    createdBy?: string;
    expiresAt?: string | null;
  }): IpAccessRule {
    const rule: IpAccessRule = {
      id: `ipr_${crypto.randomUUID().slice(0, 10)}`,
      tenantId: (input.tenantId || "*").trim().toLowerCase(),
      ruleType: input.ruleType,
      matchType: input.matchType,
      value:
        input.matchType === "country"
          ? String(input.value).trim().toUpperCase()
          : normalizeIp(String(input.value).trim()),
      reason: String(input.reason || "").trim(),
      active: true,
      createdBy: input.createdBy || "Admin",
      createdAt: new Date().toISOString(),
      expiresAt: input.expiresAt || null,
    };
    ipRulesCache.unshift(rule);
    saveIpRulesToDisk();
    return rule;
  }

  public static deleteIpAccessRule(id: string): boolean {
    const before = ipRulesCache.length;
    ipRulesCache = ipRulesCache.filter((r) => r.id !== id);
    if (ipRulesCache.length !== before) {
      saveIpRulesToDisk();
      return true;
    }
    return false;
  }

  public static evaluateAccessPolicy(params: {
    ip: string;
    countryCode?: string;
    tenantId?: string;
  }): { allowed: boolean; matchedRule?: IpAccessRule } {
    const ip = normalizeIp(params.ip);
    // Nunca bloquear loopback local para evitar auto-bloqueo administrativo en el VPS
    if (ip === "127.0.0.1" || ip === "::1" || ip === "localhost") {
      return { allowed: true };
    }

    const country = params.countryCode ? String(params.countryCode).trim().toUpperCase() : "";
    const rules = this.listIpAccessRules(params.tenantId).filter((r) => r.active);
    if (rules.length === 0) return { allowed: true };

    const matches = (r: IpAccessRule): boolean => {
      if (r.matchType === "ip") return normalizeIp(r.value) === ip;
      if (r.matchType === "cidr") return ipMatchesCidr(ip, r.value);
      if (r.matchType === "country") return Boolean(country) && r.value.toUpperCase() === country;
      return false;
    };

    // Las reglas "allow" explícitas tienen prioridad sobre "block"
    const allowHit = rules.find((r) => r.ruleType === "allow" && matches(r));
    if (allowHit) return { allowed: true, matchedRule: allowHit };

    const blockHit = rules.find((r) => r.ruleType === "block" && matches(r));
    if (blockHit) return { allowed: false, matchedRule: blockHit };

    return { allowed: true };
  }

  public static migrateUserIdInSessions(oldUserId: number, newUserId: number): number {
    if (!oldUserId || !newUserId || oldUserId === newUserId) return 0;
    let count = 0;
    for (const [, s] of sessionsMap.entries()) {
      if (s.userId === oldUserId) {
        s.userId = newUserId;
        count++;
      }
    }
    if (count > 0) {
      try {
        if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
        const now = Date.now();
        const active: SessionRecord[] = [];
        for (const [jti, s] of sessionsMap.entries()) {
          if (s.revoked || now >= s.maxExpiresAt || now - s.lastActivityAt > s.idleTimeoutMs) {
            sessionsMap.delete(jti);
          } else {
            active.push(s);
          }
        }
        fs.writeFileSync(SESSIONS_FILE, JSON.stringify(active, null, 2), { encoding: "utf-8", mode: 0o600 });
      } catch {}
      scheduleSessionsFlush();
    }
    return count;
  }

  public static buildSessionCookie(token: string, isSecureRequest = false): string {
    const maxAgeSec = Math.floor(this.getMaxSessionMs() / 1000);
    const parts = [
      `tn_session=${encodeURIComponent(token)}`,
      "Path=/",
      "HttpOnly",
      "SameSite=Lax",
      `Max-Age=${maxAgeSec}`,
    ];
    if (isSecureRequest) {
      parts.push("Secure");
    }
    return parts.join("; ");
  }

  public static buildClearSessionCookie(): string {
    return "tn_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0";
  }

  public static parseCookie(cookieHeader: string | undefined, name: string): string | null {
    if (!cookieHeader) return null;
    const pairs = cookieHeader.split(";");
    for (const pair of pairs) {
      const idx = pair.indexOf("=");
      if (idx === -1) continue;
      const k = pair.slice(0, idx).trim();
      if (k === name) {
        try {
          return decodeURIComponent(pair.slice(idx + 1).trim());
        } catch {
          return pair.slice(idx + 1).trim();
        }
      }
    }
    return null;
  }
}
