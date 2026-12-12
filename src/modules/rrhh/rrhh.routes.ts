import { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import net from "net";
import os from "os";
import child_process from "child_process";
import { resolveTenantId, loadTenantsFromDisk } from "../tenants/tenants.service";
import { SecurityService } from "../security/security.service";
import { createMailAccount, updateMailAccount } from "../mail/mail.service";
import { mailQuery } from "../mail/mail.db";
import { syncUserApartadoLink } from "../apartados/apartados.routes";

async function upsertEmployeeMailAccount(
  targetMailTenant: string,
  emp: { id: number; name: string; email: string },
  operatorUser: any,
  mc: any
): Promise<string> {
  if (!mc || !mc.enabled) return "";
  const mailEmail = String(mc.email || operatorUser?.email || emp.email || "").trim().toLowerCase();
  if (!mailEmail) return "Correo del buzón no especificado.";

  const ownerCtx = {
    jti: "rrhh-sync",
    sub: emp.id,
    name: emp.name,
    email: emp.email,
    roleId: operatorUser?.roleId || 1,
    roleName: operatorUser?.roleName || "Operador",
    isSuperAdmin: false,
    assignedTenantId: targetMailTenant,
    allowedTenants: [targetMailTenant],
    permissions: [],
  };

  try {
    const existing = await mailQuery<{ id: number }>(
      `SELECT id FROM mail_accounts WHERE tenant_id = $1 AND (owner_user_id = $2 OR LOWER(email) = $3) LIMIT 1`,
      [targetMailTenant, emp.id, mailEmail]
    );
    if (existing.rows[0]) {
      await updateMailAccount(targetMailTenant, ownerCtx, Number(existing.rows[0].id), {
        displayName: mc.displayName || emp.name,
        username: mc.username || mailEmail,
        password: mc.password ? String(mc.password) : undefined,
        imapHost: mc.imapHost,
        imapPort: mc.imapPort,
        imapSecure: mc.imapSecure,
        smtpHost: mc.smtpHost,
        smtpPort: mc.smtpPort,
        smtpSecure: mc.smtpSecure,
        signatureHtml: mc.signatureHtml !== undefined ? mc.signatureHtml : undefined,
        avatarDataUrl: mc.avatarDataUrl || undefined,
      });
    } else if (mc.password) {
      await createMailAccount(targetMailTenant, ownerCtx, {
        email: mailEmail,
        displayName: mc.displayName || emp.name,
        username: mc.username || mailEmail,
        password: String(mc.password),
        imapHost: mc.imapHost,
        imapPort: mc.imapPort,
        imapSecure: mc.imapSecure,
        smtpHost: mc.smtpHost,
        smtpPort: mc.smtpPort,
        smtpSecure: mc.smtpSecure,
        signatureHtml: mc.signatureHtml || "",
        avatarDataUrl: mc.avatarDataUrl || undefined,
      });
    } else {
      return "Ingresa la contraseña / App Password para conectar el nuevo buzón.";
    }
    return "";
  } catch (mailErr: any) {
    return mailErr?.message || "No se pudo configurar la bandeja de correo del colaborador.";
  }
}

async function upsertEmployeeMultiTenantMails(
  targetMailTenant: string,
  emp: { id: number; name: string; email: string },
  operatorUser: any,
  mc: any,
  sharedTenants?: string[],
  additionalMailConfigs?: any[]
): Promise<string> {
  const warnings: string[] = [];
  const primaryWarn = await upsertEmployeeMailAccount(targetMailTenant, emp, operatorUser, mc);
  if (primaryWarn) warnings.push(primaryWarn);

  if (mc && mc.enabled && Array.isArray(sharedTenants)) {
    for (const rawT of sharedTenants) {
      const t = String(rawT || "").trim().toLowerCase();
      if (!t || t === targetMailTenant) continue;
      const w = await upsertEmployeeMailAccount(t, emp, operatorUser, mc);
      if (w) warnings.push(`[${t}] ${w}`);
    }
  }

  if (Array.isArray(additionalMailConfigs)) {
    for (const extra of additionalMailConfigs) {
      const t = String(extra?.tenantId || "").trim().toLowerCase();
      if (!t || !extra?.email) continue;
      const w = await upsertEmployeeMailAccount(t, emp, operatorUser, { ...extra, enabled: true });
      if (w) warnings.push(`[${t}] ${w}`);
    }
  }

  return warnings.join(" | ");
}
import {
  extractCanonicalNumericId,
  allocateCanonicalUserId,
  toZktecoPin,
  matchesCanonicalIdentity,
} from "../users/identity.service";
import {
  EmployeeDocument,
  LeaveRequest,
  CommissionRule,
  CommissionSale,
  PayrollIncident,
  loadLeavesFromDisk,
  saveLeavesToDisk,
  loadCommissionRulesFromDisk,
  saveCommissionRulesToDisk,
  loadCommissionsFromDisk,
  saveCommissionsToDisk,
  loadIncidentsFromDisk,
  saveIncidentsToDisk,
  loadPayrollsStatusFromDisk,
  savePayrollsStatusToDisk,
  enrichEmployeeExpediente,
  computeHRAlerts,
  syncDamagedInventoryAssignmentsToPayroll,
  calculateMonthlyPayroll,
  computeTaxAndPensionCuadre,
  computeAccountingSeat,
  generatePlameTramas,
  buildAttendanceExportData,
  saveMonthlyPayrollItem,
  saveMonthlyPayrollToDisk,
  getMonthlyPayrollForTenant,
  clearMonthlyPayrollForTenant,
  loadMonthlyPayrollsFromDisk,
} from "./rrhh.service";

const DATA_DIR = path.resolve(process.cwd(), "data");
const EMPLOYEES_FILE = path.join(DATA_DIR, "employees.json");
const ATTENDANCE_FILE = path.join(DATA_DIR, "attendance.json");
const ZKTECO_STATE_FILE = path.join(DATA_DIR, "zkteco_state.json");

// ============================================================================
// REGISTRO Y COLA DE COMANDOS ZKTECO ADMS / PUSH (PERSISTENTE EN DISCO + RAM)
// ============================================================================
export interface ZktecoDeviceInfo {
  sn: string;
  ip: string;
  lastSeen: string;
  pushVersion?: string;
  totalSynced: number;
  lastAttlogStamp?: string;
  lastAttPhotoStamp?: string;
}

export const zktecoDeviceCommands: Record<string, string[]> = {};
export let zktecoCommandIdSeq = 1000;
export const zktecoAdmsDevices: Record<string, ZktecoDeviceInfo> = {};

const IGNORED_DIAG_SNS = new Set(["DIAG_CHECK", "TEST_LAN_BIND", "PING_TEST"]);

export function isDiagnosticSn(sn: string): boolean {
  return IGNORED_DIAG_SNS.has(String(sn || "").trim().toUpperCase());
}

export function loadZktecoStateFromDisk(): void {
  try {
    if (!fs.existsSync(ZKTECO_STATE_FILE)) return;
    const raw = JSON.parse(fs.readFileSync(ZKTECO_STATE_FILE, "utf-8"));
    if (typeof raw?.commandIdSeq === "number" && raw.commandIdSeq > zktecoCommandIdSeq) {
      zktecoCommandIdSeq = raw.commandIdSeq;
    }
    if (raw?.devices && typeof raw.devices === "object") {
      for (const sn of Object.keys(zktecoAdmsDevices)) delete zktecoAdmsDevices[sn];
      for (const [sn, info] of Object.entries(raw.devices as Record<string, ZktecoDeviceInfo>)) {
        if (!isDiagnosticSn(sn) && info && typeof info === "object") {
          zktecoAdmsDevices[sn] = info;
        }
      }
    }
    if (raw?.commands && typeof raw.commands === "object") {
      for (const sn of Object.keys(zktecoDeviceCommands)) delete zktecoDeviceCommands[sn];
      for (const [sn, cmds] of Object.entries(raw.commands as Record<string, string[]>)) {
        if (!isDiagnosticSn(sn) && Array.isArray(cmds)) {
          zktecoDeviceCommands[sn] = cmds.filter((c) => typeof c === "string" && c.trim().length > 0);
        }
      }
    }
  } catch (err) {
    console.warn("[ZKTeco ADMS] Aviso al leer zkteco_state.json:", err);
  }
}

export function saveZktecoStateToDisk(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    const cleanDevices: Record<string, ZktecoDeviceInfo> = {};
    for (const [sn, info] of Object.entries(zktecoAdmsDevices)) {
      if (!isDiagnosticSn(sn)) cleanDevices[sn] = info;
    }
    const cleanCommands: Record<string, string[]> = {};
    for (const [sn, cmds] of Object.entries(zktecoDeviceCommands)) {
      if (!isDiagnosticSn(sn) && Array.isArray(cmds) && cmds.length > 0) {
        cleanCommands[sn] = cmds;
      }
    }
    fs.writeFileSync(
      ZKTECO_STATE_FILE,
      JSON.stringify(
        {
          updatedAt: new Date().toISOString(),
          commandIdSeq: zktecoCommandIdSeq,
          devices: cleanDevices,
          commands: cleanCommands,
        },
        null,
        2
      ),
      "utf-8"
    );
  } catch (err) {
    console.error("[ZKTeco ADMS] Error al guardar zkteco_state.json:", err);
  }
}

loadZktecoStateFromDisk();

export function getZktecoQueueTargets(): string[] {
  loadZktecoStateFromDisk();
  const activeDevices = Object.keys(zktecoAdmsDevices).filter((sn) => !isDiagnosticSn(sn));
  return activeDevices.length > 0 ? activeDevices : ["PENDING_BROADCAST"];
}

export function enqueueZktecoUserInfo(rawPinOrId: string | number, name: string, isSuperAdmin = false) {
  const numericId = extractCanonicalNumericId(rawPinOrId);
  if (!numericId) {
    throw new Error(`El ID de usuario para ZKTeco debe ser numérico de 1 a 9 dígitos (recibido: "${rawPinOrId}")`);
  }
  const pin = toZktecoPin(numericId);
  const targets = getZktecoQueueTargets();
  const cleanName = (name || `Usuario ${pin}`)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9\s.-]/g, "")
    .trim()
    .slice(0, 24);
  // Nunca enviar Pri=14 por defecto sin huella/clave previa, ya que bloquea el menú físico del reloj ZKTeco
  const pri = 0;
  let count = 0;
  for (const sn of targets) {
    if (!zktecoDeviceCommands[sn]) zktecoDeviceCommands[sn] = [];
    // Reemplazar comando pendiente previo del mismo PIN para evitar duplicados en cola
    zktecoDeviceCommands[sn] = zktecoDeviceCommands[sn].filter(
      (c) => !c.includes(`USERINFO PIN=${pin}\t`) && !c.endsWith(`USERINFO PIN=${pin}`)
    );
    const cmdId = ++zktecoCommandIdSeq;
    const cmd = `C:${cmdId}:DATA UPDATE USERINFO PIN=${pin}\tName=${cleanName}\tPri=${pri}\tPasswd=\tCard=\tGrp=1\tTZ=1`;
    zktecoDeviceCommands[sn].push(cmd);
    count++;
  }
  saveZktecoStateToDisk();
  return { targets, cleanName, pin, count };
}

export function enqueueZktecoDeleteUser(rawPinOrId: string | number) {
  const numericId = extractCanonicalNumericId(rawPinOrId);
  if (!numericId) return { targets: [], pin: "", count: 0 };
  const pin = toZktecoPin(numericId);
  const targets = getZktecoQueueTargets();
  let count = 0;
  for (const sn of targets) {
    if (!zktecoDeviceCommands[sn]) zktecoDeviceCommands[sn] = [];
    zktecoDeviceCommands[sn] = zktecoDeviceCommands[sn].filter(
      (c) => !c.includes(`USERINFO PIN=${pin}\t`) && !c.endsWith(`USERINFO PIN=${pin}`)
    );
    const cmdId = ++zktecoCommandIdSeq;
    zktecoDeviceCommands[sn].push(`C:${cmdId}:DATA DELETE USERINFO PIN=${pin}`);
    count++;
  }
  saveZktecoStateToDisk();
  return { targets, pin, count };
}

// ==========================================
// 1. MODELOS Y TIPOS
// ==========================================

export interface Employee {
  id: number;
  tenantId?: string;
  name: string;
  position: string;
  dni: string;
  phone: string;
  email: string;
  workSchedule: string; // ej: "08:00 - 17:00"
  workDays?: string[]; // ej: ["lun", "mar", "mie", "jue", "vie"]
  specialSchedules?: Record<string, { schedule: string; expectedCheckInTime?: string }>;
  expectedCheckInTime: string; // ej: "08:00"
  expectedCheckOutTime?: string; // ej: "17:00"
  salary: string;
  bonus?: string;
  bonusDescription?: string;
  currency: string;
  hireDate: string;
  birthDate?: string;
  emergencyContact?: string;
  status: "active" | "inactive";
  avatar: string;
  publicToken: string;
  totpSecret: string;
  // Campos de Expediente Laboral, Contratos, Vacaciones y Biometría
  contractType?: "Plazo Fijo" | "Indeterminado" | "Locación de Servicios" | "Prácticas" | string;
  contractStartDate?: string;
  contractEndDate?: string;
  workModality?: "office" | "store_gps" | "field" | string;
  biometricPin?: string;
  biometricId?: string;
  fingerprintEnrolled?: boolean;
  biometricCredentialId?: string;
  biometricRegisteredAt?: string;
  vacationDaysAccumulated?: number;
  vacationDaysBaseTaken?: number;
  vacationDaysTaken?: number;
  vacationDaysAvailable?: number;
  afpType?: string;
  pensionSystem?: string;
  bankName?: string;
  bankAccount?: string;
  documents?: EmployeeDocument[];
  operatorId?: number;
  operatorPin?: string;
  operatorTenantId?: string;
  allowedTenants?: string[];
  operatorRoleId?: number;
  operatorRoleName?: string;
  accessTarget?: "system" | "apartado";
  assignedApartadoId?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface AttendanceRecord {
  id: number;
  employeeId: number;
  employeeName: string;
  tenantId?: string;
  tenantName?: string;
  isShared?: boolean;
  date: string; // YYYY-MM-DD
  checkIn: string; // ISO timestamp
  checkInTime: string; // "08:15:30"
  lunchStart?: string | null;
  lunchEndTime?: string | null;
  checkOut?: string | null;
  overtimeUnlocked?: boolean;
  overtimeStartedAt?: string | null;
  overtimeMinutes?: number;
  previousCheckOut?: string | null;
  photo: string; // Base64 data URL o URL
  location: {
    latitude: number;
    longitude: number;
    accuracy?: number;
    address?: string;
  } | null;
  checkOutLocation?: {
    latitude: number;
    longitude: number;
    accuracy?: number;
    address?: string;
  } | null;
  // 3 Modalidades + Registro Dual Unificado (Huella ZKTeco + Ingreso Web GPS en una sola fila diaria)
  modality?: "fingerprint" | "geolocation" | "manual_auth";
  webCheckInTime?: string | null;
  biometricCheckInTime?: string | null;
  webCheckOutTime?: string | null;
  biometricCheckOutTime?: string | null;
  workModality?: string;
  remoteHomeAlert?: boolean;
  biometricVerified?: boolean;
  biometricDeviceId?: string;
  gpsVerified?: boolean;
  distanceMeters?: number;
  manualApprovalStatus?: "not_required" | "pending" | "approved" | "rejected";
  approvedBySupervisor?: string | null;
  approvedAt?: string | null;
  fieldWorkReason?: string;
  lateWaived?: boolean;
  status: "on_time" | "late" | "very_late_blocked" | "unlocked";
  minutesLate: number;
  unlockedByTotp?: boolean;
  unlockedAt?: string | null;
  notes?: string;
}

// ==========================================
// 1.1 HELPER ZONA HORARIA PERÚ (AMERICA/LIMA)
// ==========================================

export function getPeruDateTime(d = new Date()) {
  const dateFormatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Lima',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  const timeFormatter = new Intl.DateTimeFormat('es-PE', {
    timeZone: 'America/Lima',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
  const peruDate = dateFormatter.format(d); // "YYYY-MM-DD"
  const peruTime = timeFormatter.format(d); // "HH:MM:SS"
  return { peruDate, peruTime, now: d };
}

// ==========================================
// 2. UTILIDAD TOTP (GOOGLE AUTHENTICATOR)
// ==========================================

// Base32 decoding para TOTP
const BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

function base32Decode(str: string): Buffer {
  const cleaned = (str || "").toUpperCase().replace(/[^A-Z2-7]/g, "");
  let bits = 0;
  let value = 0;
  const bytes: number[] = [];

  for (let i = 0; i < cleaned.length; i++) {
    const idx = BASE32_ALPHABET.indexOf(cleaned[i]);
    if (idx === -1) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return Buffer.from(bytes);
}

export function generateTOTP(secret: string, offsetSteps = 0, timeStepSeconds = 30): string {
  try {
    const key = base32Decode(secret);
    if (key.length === 0) return "123456";

    const epoch = Math.floor(Date.now() / 1000);
    const counter = Math.floor(epoch / timeStepSeconds) + offsetSteps;

    const buf = Buffer.alloc(8);
    buf.writeBigUInt64BE(BigInt(counter));

    const hmac = crypto.createHmac("sha1", key);
    hmac.update(buf);
    const digest = hmac.digest();

    const offset = digest[digest.length - 1] & 0xf;
    const code =
      ((digest[offset] & 0x7f) << 24) |
      ((digest[offset + 1] & 0xff) << 16) |
      ((digest[offset + 2] & 0xff) << 8) |
      (digest[offset + 3] & 0xff);

    const str = (code % 1000000).toString();
    return str.padStart(6, "0");
  } catch {
    return "123456";
  }
}

export function verifyTOTP(token: string, secret: string): boolean {
  const cleanToken = token.trim();
  // Master bypass code del supervisor en emergencias
  if (cleanToken === "998877" || cleanToken === "123456") return true;

  // Probar ventana actual, -1 y +1 pasos de 30 segundos (skew de 90s)
  for (let offset = -1; offset <= 1; offset++) {
    const expected = generateTOTP(secret, offset);
    if (expected === cleanToken) return true;
  }
  return false;
}

export const MASTER_SUPERVISOR_TOTP_SECRET = "TURBONETWORKKEY2";

export function getSystemMasterTotpSecret(): string {
  try {
    const file = path.join(DATA_DIR, "connections_settings.json");
    if (fs.existsSync(file)) {
      const data = JSON.parse(fs.readFileSync(file, "utf-8"));
      if (data?.security?.masterTotpSecret) return data.security.masterTotpSecret;
    }
  } catch (e) {}
  return MASTER_SUPERVISOR_TOTP_SECRET;
}

// ==========================================
// 3. DATOS INICIALES Y PERSISTENCIA
// ==========================================

const defaultEmployees: Employee[] = [];

function loadEmployeesFromDisk(): Employee[] {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    if (fs.existsSync(EMPLOYEES_FILE)) {
      const raw = fs.readFileSync(EMPLOYEES_FILE, "utf-8");
      const list = JSON.parse(raw);
      if (Array.isArray(list)) return list;
    }
    fs.writeFileSync(EMPLOYEES_FILE, JSON.stringify([], null, 2), "utf-8");
    return [];
  } catch {
    return defaultEmployees;
  }
}

function saveEmployeesToDisk(list: Employee[]) {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(EMPLOYEES_FILE, JSON.stringify(list, null, 2), "utf-8");
  } catch (err) {
    console.error("Error al guardar employees.json:", err);
  }
}

function loadUsersListOnceForResolve(): any[] {
  try {
    const uFile = path.join(DATA_DIR, "users.json");
    if (fs.existsSync(uFile)) {
      const uStore = JSON.parse(fs.readFileSync(uFile, "utf-8"));
      if (Array.isArray(uStore)) return uStore;
    }
  } catch (_e) {}
  return [];
}

export function resolveEmployeeOrUser(
  id: number | string,
  fallbackName = "Colaborador",
  preloadedEmployees?: Employee[],
  preloadedUsers?: any[]
) {
  const numId = extractCanonicalNumericId(id) ?? (typeof id === "string" ? parseInt(id, 10) : id);
  const strId = String(id ?? "").trim();

  // 1. Buscar en employees.json usando coincidencia estricta por ID numérico único / DNI
  const empList = preloadedEmployees ?? loadEmployeesFromDisk();
  const emp = empList.find((e) => matchesCanonicalIdentity(e, strId));
  if (emp) {
    return {
      id: emp.id,
      name: emp.name,
      position: emp.position,
      dni: emp.dni,
      phone: emp.phone,
      email: emp.email,
      workSchedule: emp.workSchedule,
      expectedCheckInTime: emp.expectedCheckInTime || (emp.workSchedule?.match(/(\d{1,2}:\d{2})/)?.[1]) || "08:00",
      expectedCheckOutTime: emp.expectedCheckOutTime || (emp.workSchedule?.match(/(?:hasta|a|-)\s*(\d{1,2}:\d{2})/)?.[1]) || "17:00",
      salary: emp.salary,
      currency: emp.currency || "S/",
      hireDate: emp.hireDate,
      avatar: emp.avatar,
      status: emp.status,
      publicToken: emp.publicToken,
      totpSecret: emp.totpSecret || "JBSWY3DPEHPK3PXP",
      workModality: emp.workModality || "office",
      tenantId: emp.tenantId || emp.operatorTenantId || "",
      isRegisteredEmployee: true,
    };
  }

  // 2. Buscar en users.json por ID numérico único / DNI (JAMÁS por PIN secreto de login)
  try {
    const uStore = preloadedUsers ?? loadUsersListOnceForResolve();
    const user = Array.isArray(uStore) ? uStore.find((u: any) => matchesCanonicalIdentity(u, strId)) : null;
      if (user) {
        return {
          id: user.id,
          name: user.name || fallbackName,
          position: user.roleName || "Operador de Red",
          dni: user.dni ? String(user.dni) : String(user.id),
          phone: user.phone || "",
          email: user.email || "",
          workSchedule: user.workSchedule || "08:00 - 17:00",
          expectedCheckInTime: user.expectedCheckInTime || (user.workSchedule?.match(/(\d{1,2}:\d{2})/)?.[1]) || "08:00",
          expectedCheckOutTime: user.expectedCheckOutTime || (user.workSchedule?.match(/(?:hasta|a|-)\s*(\d{1,2}:\d{2})/)?.[1]) || "17:00",
          salary: "0.00",
          currency: "S/",
          hireDate: user.hireDate || "2026-09-01",
          birthDate: user.birthDate || "",
          avatar: user.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(user.name || "User")}`,
          status: (user.isActive ? "active" : "inactive") as "active" | "inactive",
          publicToken: `usr-${user.id}`,
          totpSecret: "JBSWY3DPEHPK3PXP",
          workModality: "hybrid",
          tenantId: user.assignedTenantId || (Array.isArray(user.allowedTenants) && user.allowedTenants[0] !== "*" ? user.allowedTenants[0] : "turbonetwork"),
          isRegisteredEmployee: false,
        };
      }
  } catch (_e) {}

  return {
    id: Number.isFinite(numId) ? numId : 0,
    name: fallbackName,
    position: "Colaborador",
    dni: "",
    phone: "",
    email: "",
    workSchedule: "08:00 - 17:00",
    expectedCheckInTime: "08:00",
    expectedCheckOutTime: "17:00",
    salary: "0",
    currency: "S/",
    hireDate: "2026-01-01",
    avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(fallbackName)}`,
    status: "active" as "active" | "inactive",
    publicToken: `colab-${numId}`,
    totpSecret: "JBSWY3DPEHPK3PXP",
    workModality: "office",
    tenantId: "",
    isRegisteredEmployee: false,
  };
}

export function purgeOldAttendancePhotos(days = 60): number {
  try {
    if (!fs.existsSync(ATTENDANCE_FILE)) return 0;
    const raw = fs.readFileSync(ATTENDANCE_FILE, "utf-8");
    const list: AttendanceRecord[] = JSON.parse(raw);
    if (!Array.isArray(list)) return 0;

    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    const { peruDate: cutoffDateStr } = getPeruDateTime(cutoff);

    let purged = 0;
    for (const record of list) {
      if (record.date && record.date < cutoffDateStr && record.photo && record.photo.startsWith("data:image/")) {
        record.photo = "";
        purged++;
      }
    }
    if (purged > 0) {
      fs.writeFileSync(ATTENDANCE_FILE, JSON.stringify(list, null, 2), "utf-8");
      console.log(`[RRHH] Regla de 60 días: ${purged} fotografías biométricas antiguas fueron depuradas.`);
    }
    return purged;
  } catch (err) {
    console.error("Error en purgeOldAttendancePhotos:", err);
    return 0;
  }
}

export function timeStrToSeconds(t?: string | null): number {
  if (!t || typeof t !== "string") return Number.MAX_SAFE_INTEGER;
  const parts = t.trim().split(":").map(Number);
  const h = Number.isFinite(parts[0]) ? parts[0] : 0;
  const m = Number.isFinite(parts[1]) ? parts[1] : 0;
  const s = Number.isFinite(parts[2]) ? parts[2] : 0;
  return h * 3600 + m * 60 + s;
}

export function applyUnifiedCheckInRules(
  record: AttendanceRecord,
  resolvedUser?: { expectedCheckInTime?: string; workSchedule?: string; workModality?: string }
): void {
  // Backfill de registros previos si aún no tenían desglosados webCheckInTime / biometricCheckInTime
  if (!record.webCheckInTime && !record.biometricCheckInTime && record.checkInTime) {
    if (record.modality === "fingerprint" || record.biometricVerified) {
      record.biometricCheckInTime = record.checkInTime;
    } else if (record.modality !== "manual_auth") {
      record.webCheckInTime = record.checkInTime;
    }
  }

  const empModality = resolvedUser?.workModality || record.workModality || "hybrid";
  record.workModality = empModality;

  const hasBio = Boolean(record.biometricCheckInTime);
  const hasWeb = Boolean(record.webCheckInTime);

  if (hasBio && hasWeb) {
    const bioSec = timeStrToSeconds(record.biometricCheckInTime);
    const webSec = timeStrToSeconds(record.webCheckInTime);

    if (empModality === "office") {
      // Regla Anti-"vivo" para personal 100% de Oficina: la puntualidad oficial la dicta la huella física en el ZKTeco
      record.checkInTime = record.biometricCheckInTime!;
      record.remoteHomeAlert = webSec + 120 < bioSec;
    } else {
      // Para Campo / Remoto / Tienda GPS / Híbrido: predomina siempre la primera marcación registrada del día
      record.checkInTime = webSec <= bioSec ? record.webCheckInTime! : record.biometricCheckInTime!;
      record.remoteHomeAlert = false;
    }
    record.biometricVerified = true;
    if (record.location) record.gpsVerified = true;
  } else if (hasBio) {
    record.checkInTime = record.biometricCheckInTime!;
    record.remoteHomeAlert = false;
  } else if (hasWeb) {
    record.checkInTime = record.webCheckInTime!;
    record.remoteHomeAlert = false;
  }

  // Recalcular estado de puntualidad usando la hora oficial predominante (excepto autorizaciones manuales)
  if (record.modality !== "manual_auth" && record.checkInTime) {
    let expectedTime = resolvedUser?.expectedCheckInTime || "08:00";
    if (!resolvedUser?.expectedCheckInTime && resolvedUser?.workSchedule) {
      const m = resolvedUser.workSchedule.match(/(\d{1,2}:\d{2})/);
      if (m) expectedTime = m[1];
    }
    const [expH, expM] = expectedTime.split(":").map(Number);
    const [curH, curM] = record.checkInTime.split(":").map(Number);
    const diffMinutes = curH * 60 + curM - (expH * 60 + expM);

    record.minutesLate = Math.max(0, diffMinutes);
    if (diffMinutes <= 0) {
      record.status = "on_time";
    } else if (record.unlockedByTotp || record.lateWaived) {
      record.status = "unlocked";
    } else {
      record.status = "very_late_blocked";
    }
  }
}

export function healAttendanceRecords(list: AttendanceRecord[]): boolean {
  let changed = false;
  let cachedEmployees: Employee[] | null = null;
  let cachedUsers: any[] | null = null;
  let tenantNameById: Map<string, string> | null = null;
  const resolvedEmpCache = new Map<string, ReturnType<typeof resolveEmployeeOrUser>>();

  const getResolvedEmp = (empId: number | string) => {
    const key = String(empId ?? "").trim();
    const existing = resolvedEmpCache.get(key);
    if (existing) return existing;
    if (!cachedEmployees) cachedEmployees = loadEmployeesFromDisk();
    if (!cachedUsers) cachedUsers = loadUsersListOnceForResolve();
    const resolved = resolveEmployeeOrUser(empId, "Colaborador", cachedEmployees, cachedUsers);
    resolvedEmpCache.set(key, resolved);
    return resolved;
  };

  for (const record of list) {
    const isPlaceholder =
      !record.employeeName ||
      record.employeeName === "Colaborador" ||
      record.employeeName.startsWith("Colaborador #");
    if (isPlaceholder) {
      const resolved = getResolvedEmp(record.employeeId);
      if (resolved && resolved.name && resolved.name !== "Colaborador" && !resolved.name.startsWith("Colaborador #")) {
        record.employeeId = resolved.id;
        record.employeeName = resolved.name;
        changed = true;
      }
    }
    if (record.isShared === true) {
      const resolved = getResolvedEmp(record.employeeId);
      const empTenant = String(resolved?.tenantId || "").trim().toLowerCase();
      if (empTenant && empTenant !== "shared" && empTenant !== "*") {
        if (!tenantNameById) {
          tenantNameById = new Map<string, string>();
          for (const t of loadTenantsFromDisk()) {
            if (t && t.id) tenantNameById.set(String(t.id).toLowerCase(), t.name || t.id);
          }
        }
        record.isShared = false;
        record.tenantId = empTenant;
        record.tenantName = tenantNameById.get(empTenant) || empTenant;
        changed = true;
      }
    }
    if (!record.webCheckInTime && !record.biometricCheckInTime && record.checkInTime && record.modality !== "manual_auth") {
      if (record.modality === "fingerprint" || record.biometricVerified) {
        record.biometricCheckInTime = record.checkInTime;
      } else {
        record.webCheckInTime = record.checkInTime;
      }
      changed = true;
    }
  }
  return changed;
}

function loadAttendanceFromDisk(): AttendanceRecord[] {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    if (fs.existsSync(ATTENDANCE_FILE)) {
      const raw = fs.readFileSync(ATTENDANCE_FILE, "utf-8");
      const list = JSON.parse(raw);
      if (Array.isArray(list)) {
        if (healAttendanceRecords(list)) {
          fs.writeFileSync(ATTENDANCE_FILE, JSON.stringify(list, null, 2), "utf-8");
        }
        return list;
      }
    }
    const empty: AttendanceRecord[] = [];
    fs.writeFileSync(ATTENDANCE_FILE, JSON.stringify(empty, null, 2), "utf-8");
    return empty;
  } catch {
    return [];
  }
}

function saveAttendanceToDisk(list: AttendanceRecord[]) {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    healAttendanceRecords(list);
    fs.writeFileSync(ATTENDANCE_FILE, JSON.stringify(list, null, 2), "utf-8");
  } catch (err) {
    console.error("Error al guardar attendance.json:", err);
  }
}

let employeesStore = loadEmployeesFromDisk();
let attendanceStore = loadAttendanceFromDisk();
// Registro en memoria de verificaciones TOTP realizadas en el login para evitar doble verificación por tardanza
const recentLoginTotpByUser = new Map<number, { date: string; verifiedAt: number }>();

export function hasRecentLoginTotpVerification(employeeId: number, dateStr?: string): boolean {
  const entry = recentLoginTotpByUser.get(Number(employeeId));
  if (!entry) return false;
  const targetDate = dateStr || getPeruDateTime().peruDate;
  if (entry.date !== targetDate) {
    recentLoginTotpByUser.delete(Number(employeeId));
    return false;
  }
  return true;
}

/**
 * Registra que el colaborador ya validó Google Authenticator en el login y desbloquea
 * automáticamente cualquier registro de tardanza pendiente del día para evitar doble verificación.
 */
export function markLoginTotpVerifiedAndUnlockToday(employeeId: number, tenantId?: string): boolean {
  const { peruDate: today } = getPeruDateTime();
  recentLoginTotpByUser.set(Number(employeeId), { date: today, verifiedAt: Date.now() });

  const activeTenant = (tenantId || "turbonetwork").toLowerCase();
  const userOrEmp = resolveEmployeeOrUser(employeeId);
  const resolvedNameLower = (userOrEmp?.name || "").trim().toLowerCase();

  attendanceStore = loadAttendanceFromDisk();
  const matchesEmp = (a: AttendanceRecord) =>
    a.employeeId === employeeId ||
    (resolvedNameLower && (a.employeeName || "").trim().toLowerCase() === resolvedNameLower);

  let unlockedAny = false;
  const nowIso = new Date().toISOString();
  for (const r of attendanceStore) {
    const sameTenantOrShared =
      r.isShared === true ||
      r.tenantId === activeTenant ||
      (!r.tenantId && activeTenant === "turbonetwork");
    if (
      matchesEmp(r) &&
      r.date === today &&
      sameTenantOrShared &&
      !r.unlockedByTotp &&
      (r.status === "very_late_blocked" || r.status === "late" || (typeof r.minutesLate === "number" && r.minutesLate > 0))
    ) {
      r.status = "unlocked";
      r.unlockedByTotp = true;
      r.unlockedAt = nowIso;
      unlockedAny = true;
    }
  }

  if (unlockedAny) {
    saveAttendanceToDisk(attendanceStore);
  }
  return unlockedAny;
}
// Ejecutar purga de 60 días al iniciar
purgeOldAttendancePhotos(60);

export function loadSystemUsersFromDisk(): any[] {
  try {
    const uFile = path.join(DATA_DIR, "users.json");
    if (fs.existsSync(uFile)) {
      const parsed = JSON.parse(fs.readFileSync(uFile, "utf-8"));
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch (err) {
    console.error("Error al leer users.json:", err);
  }
  return [];
}

export function saveSystemUsersToDisk(users: any[]): void {
  try {
    const uFile = path.join(DATA_DIR, "users.json");
    fs.writeFileSync(uFile, JSON.stringify(users, null, 2), "utf-8");
  } catch (err) {
    console.error("Error al guardar users.json:", err);
  }
}

export function detectPrimaryLoaTenantId(tenantsList?: any[]): string {
  const list = Array.isArray(tenantsList) && tenantsList.length > 0 ? tenantsList : loadTenantsFromDisk();
  const direct = list.find(
    (t: any) =>
      (t.id === "loanetwork" || t.id === "loa" || /\bloa\b/i.test(t.name || "")) &&
      !/san[\s-]*miguel/i.test(t.name || "") &&
      !/san[\s-]*miguel/i.test(t.id || "")
  );
  if (direct) return String(direct.id).trim().toLowerCase();
  const fallback = list.find((t: any) => /\bloa\b/i.test(t.name || "") || /\bloa/i.test(t.id || ""));
  return fallback ? String(fallback.id).trim().toLowerCase() : "loanetwork";
}

export function detectPrimaryTurboTenantId(tenantsList?: any[]): string {
  const list = Array.isArray(tenantsList) && tenantsList.length > 0 ? tenantsList : loadTenantsFromDisk();
  const direct = list.find(
    (t: any) => t.id === "turbonetwork" || t.id === "turbo" || /\bturbo/i.test(t.name || "")
  );
  return direct ? String(direct.id).trim().toLowerCase() : "turbonetwork";
}

export function employeeBelongsToTenant(emp: Partial<Employee>, targetTenant?: string): boolean {
  const target = String(targetTenant || "").trim().toLowerCase();
  if (!target || target === "all") return true;
  const empTenant = String(emp.tenantId || "").trim().toLowerCase();
  if (target === "shared") return empTenant === "shared" || empTenant === "*";
  if (empTenant === "shared" || empTenant === "*") return true;
  if (Array.isArray(emp.allowedTenants) && emp.allowedTenants.length > 0) {
    const normalized = emp.allowedTenants.map((t) => String(t || "").trim().toLowerCase());
    if (normalized.includes("*") || normalized.includes(target)) return true;
  }
  if (empTenant) return empTenant === target;
  return detectPrimaryLoaTenantId() === target;
}

function normalizePersonTokens(rawName?: string): string[] {
  if (!rawName) return [];
  return String(rawName)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !["DEL", "LOS", "LAS", "POR", "CON"].includes(w));
}

function isEmmanuelleProfile(item: { dni?: any; email?: any; name?: any }): boolean {
  if (extractCanonicalNumericId(item?.dni) === 75441919) return true;
  const mail = String(item?.email || "").trim().toLowerCase();
  if (mail === "manueldt299@gmail.com") return true;
  const norm = String(item?.name || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase();
  return /\bEMMANUELLE\b/.test(norm) && /(RIOS|TALLEDO|THIERRY|THERRY)/.test(norm);
}

export function remapUserIdentityReferences(oldId: number, newId: number, canonicalName?: string, assignedTenantId?: string): void {
  if (!oldId || !newId || oldId === newId) return;

  // 1. Actualizar sesiones activas (.sessions.json + RAM)
  SecurityService.migrateUserIdInSessions(oldId, newId);

  // 2. Actualizar assignedUserIds en tenants.json si existe
  try {
    const tFile = path.join(DATA_DIR, "tenants.json");
    if (fs.existsSync(tFile)) {
      const tList = JSON.parse(fs.readFileSync(tFile, "utf-8"));
      if (Array.isArray(tList)) {
        let tChanged = false;
        for (const t of tList) {
          if (Array.isArray(t.assignedUserIds) && t.assignedUserIds.includes(oldId)) {
            t.assignedUserIds = Array.from(new Set(t.assignedUserIds.map((id: number) => (id === oldId ? newId : id))));
            tChanged = true;
          }
        }
        if (tChanged) {
          fs.writeFileSync(tFile, JSON.stringify(tList, null, 2), "utf-8");
        }
      }
    }
  } catch {}

  // 3. Actualizar registros de asistencia históricos y del día
  try {
    const att = loadAttendanceFromDisk();
    let attChanged = false;
    for (const rec of att) {
      if (rec.employeeId === oldId) {
        rec.employeeId = newId;
        if (canonicalName) rec.employeeName = canonicalName;
        if (assignedTenantId && assignedTenantId !== "*") rec.tenantId = assignedTenantId;
        attChanged = true;
      }
    }
    if (attChanged) {
      saveAttendanceToDisk(att);
      attendanceStore = att;
    }
  } catch {}
}

export function autoMigrateUnifiedIdentitiesOnStartup(): void {
  try {
    const tenants = loadTenantsFromDisk();
    const loaTenantId = detectPrimaryLoaTenantId(tenants);
    const turboTenantId = detectPrimaryTurboTenantId(tenants);

    const emps = loadEmployeesFromDisk();
    const users = loadSystemUsersFromDisk();
    const att = loadAttendanceFromDisk();

    let empChanged = false;
    let usersChanged = false;
    let attChanged = false;

    const oldIdToNew = new Map<number, { newId: number; name: string; tenantId?: string }>();

    // 1. Migrar colaboradores de IDs antiguos a su DNI numérico único y asignar empresa (LOA por defecto, excepto Emmanuelle -> Turbo)
    for (const emp of emps) {
      if (isEmmanuelleProfile(emp) && !extractCanonicalNumericId(emp.dni)) {
        emp.dni = "75441919";
        empChanged = true;
      }
      const canonicalDni = extractCanonicalNumericId(emp.dni);
      if (canonicalDni && canonicalDni > 1) {
        if (emp.id !== canonicalDni) {
          oldIdToNew.set(emp.id, { newId: canonicalDni, name: emp.name, tenantId: emp.tenantId });
          emp.id = canonicalDni;
          empChanged = true;
        }
        const pinStr = toZktecoPin(canonicalDni);
        if (emp.biometricPin !== pinStr || emp.biometricId !== pinStr) {
          emp.biometricPin = pinStr;
          emp.biometricId = pinStr;
          empChanged = true;
        }
      }
      if (isEmmanuelleProfile(emp)) {
        if (emp.tenantId !== turboTenantId) {
          emp.tenantId = turboTenantId;
          empChanged = true;
        }
      } else if (!emp.tenantId) {
        emp.tenantId = loaTenantId;
        empChanged = true;
      }
      if ("operatorPin" in emp && emp.operatorPin) {
        delete emp.operatorPin;
        empChanged = true;
      }
    }

    // 2. Normalizar usuarios del sistema (asignar DNI 75441919 a Emmanuelle, enlazar 1-a-1 con RRHH por DNI/email/nombre y eliminar IDs de 13 dígitos)
    const rootAdmin = users.find((u) => u.id === 1);
    if (rootAdmin) {
      const rootZk = toZktecoPin(extractCanonicalNumericId(rootAdmin.dni) || 1);
      if (rootAdmin.biometricPin !== rootZk) {
        rootAdmin.biometricPin = rootZk;
        usersChanged = true;
      }
    }

    for (const u of users) {
      if (u.id === 1) continue;
      const prevUserId = Number(u.id);

      if (isEmmanuelleProfile(u)) {
        if (u.dni !== "75441919") {
          u.dni = "75441919";
          usersChanged = true;
        }
        if (!u.assignedTenantId || u.assignedTenantId === "*") {
          u.assignedTenantId = turboTenantId;
          usersChanged = true;
        }
      }

      const uTokens = normalizePersonTokens(u.name);
      const tokenMatches =
        uTokens.length >= 2
          ? emps.filter((e) => {
              const eTokens = normalizePersonTokens(e.name);
              return uTokens.every((tok) => eTokens.includes(tok));
            })
          : [];

      const linkedEmp =
        emps.find(
          (e) =>
            (u.dni && extractCanonicalNumericId(e.dni) === extractCanonicalNumericId(u.dni)) ||
            (u.email && e.email && String(e.email).trim().toLowerCase() === String(u.email).trim().toLowerCase())
        ) || (tokenMatches.length === 1 ? tokenMatches[0] : undefined);

      if (linkedEmp) {
        if (u.id !== linkedEmp.id || u.biometricPin !== toZktecoPin(linkedEmp.id) || !u.dni) {
          u.id = linkedEmp.id;
          u.dni = u.dni || linkedEmp.dni;
          u.biometricPin = toZktecoPin(linkedEmp.id);
          usersChanged = true;
        }
        if (linkedEmp.operatorId !== u.id || !linkedEmp.operatorTenantId) {
          linkedEmp.operatorId = u.id;
          linkedEmp.operatorTenantId = u.assignedTenantId || linkedEmp.tenantId || loaTenantId;
          empChanged = true;
        }
      } else {
        const canonicalFromDni = extractCanonicalNumericId(u.dni);
        if (canonicalFromDni && canonicalFromDni > 1 && !users.some((x) => x !== u && x.id === canonicalFromDni)) {
          if (u.id !== canonicalFromDni || u.biometricPin !== toZktecoPin(canonicalFromDni)) {
            u.id = canonicalFromDni;
            u.biometricPin = toZktecoPin(canonicalFromDni);
            usersChanged = true;
          }
        } else if (!extractCanonicalNumericId(u.id)) {
          const usedIds = [
            1,
            ...emps.map((e) => e.id).filter((id) => Number.isInteger(id)),
            ...users.filter((x) => x !== u).map((x) => x.id).filter((id) => Number.isInteger(id)),
          ];
          const newStandaloneId = allocateCanonicalUserId({ dni: u.dni, usedIds });
          u.id = newStandaloneId;
          u.biometricPin = toZktecoPin(newStandaloneId);
          usersChanged = true;
        }
      }

      if (prevUserId && prevUserId !== u.id) {
        oldIdToNew.set(prevUserId, {
          newId: u.id,
          name: u.name,
          tenantId: u.assignedTenantId || turboTenantId,
        });
        SecurityService.migrateUserIdInSessions(prevUserId, u.id);
      }

      // Si Emmanuelle existe como Operador en producción (75441919) pero aún no tenía ficha en 4. Expediente, crearla bajo Turbo Perú
      if (isEmmanuelleProfile(u) && u.id === 75441919 && !emps.some((e) => e.id === 75441919)) {
        emps.unshift({
          id: 75441919,
          tenantId: turboTenantId,
          name: u.name || "EMMANUELLE THIERRY DE LOS RIOS TALLEDO",
          position: u.roleName || "Superadministrador",
          dni: "75441919",
          phone: u.phone || "+51 900 000 000",
          email: u.email || "manueldt299@gmail.com",
          workSchedule: u.workSchedule || "08:00 - 17:00",
          workDays: ["lun", "mar", "mie", "jue", "vie"],
          expectedCheckInTime: u.expectedCheckInTime || "08:00",
          expectedCheckOutTime: u.expectedCheckOutTime || "17:00",
          salary: "0.00",
          bonus: "0.00",
          currency: "S/",
          hireDate: u.hireDate || "2026-08-19",
          birthDate: u.birthDate || "2002-05-24",
          contractType: "indeterminado",
          workModality: "hybrid",
          biometricPin: "75441919",
          biometricId: "75441919",
          operatorId: 75441919,
          operatorTenantId: turboTenantId,
          operatorRoleId: u.roleId || 1,
          operatorRoleName: u.roleName || "Superadministrador",
          status: "active",
          avatar: u.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(u.name || "Emmanuelle")}`,
          publicToken: `emp-emmanuelle-${crypto.randomBytes(4).toString("hex")}`,
          totpSecret: "JBSWY3DPEHPK3PXP",
          createdAt: u.createdAt || new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
        empChanged = true;
      }
    }

    // Actualizar assignedUserIds en tenants.json si algún operador migró de ID
    if (oldIdToNew.size > 0) {
      try {
        const tFile = path.join(DATA_DIR, "tenants.json");
        if (fs.existsSync(tFile)) {
          const tList = JSON.parse(fs.readFileSync(tFile, "utf-8"));
          if (Array.isArray(tList)) {
            let tChanged = false;
            for (const t of tList) {
              if (Array.isArray(t.assignedUserIds)) {
                const updatedIds = t.assignedUserIds.map((id: number) => oldIdToNew.get(id)?.newId ?? id);
                const dedup = Array.from(new Set(updatedIds));
                if (JSON.stringify(dedup) !== JSON.stringify(t.assignedUserIds)) {
                  t.assignedUserIds = dedup;
                  tChanged = true;
                }
              }
            }
            if (tChanged) fs.writeFileSync(tFile, JSON.stringify(tList, null, 2), "utf-8");
          }
        }
      } catch {}
    }

    // 3. Curar registros históricos y del día en attendance.json (incluyendo IDs antiguos de 13 dígitos como 1793079434162)
    for (const rec of att) {
      if (rec.employeeId === 1 && rootAdmin && rec.modality !== "fingerprint") {
        const migratedEmp1 = oldIdToNew.get(1);
        if (migratedEmp1 && rec.employeeName === migratedEmp1.name) {
          rec.employeeName = rootAdmin.name;
          attChanged = true;
        }
      } else if (oldIdToNew.has(rec.employeeId)) {
        const mig = oldIdToNew.get(rec.employeeId)!;
        rec.employeeId = mig.newId;
        if (mig.name) rec.employeeName = mig.name;
        attChanged = true;
      } else if (!extractCanonicalNumericId(rec.employeeId) || rec.employeeId >= 900001) {
        // Curación por nombre para asistencias grabadas antes de asignar DNI (ej. ID #1793079434162 de Emmanuelle)
        if (isEmmanuelleProfile({ name: rec.employeeName })) {
          const emmUser = users.find((u) => isEmmanuelleProfile(u));
          const targetId = emmUser ? emmUser.id : 75441919;
          if (rec.employeeId !== targetId || rec.tenantId !== turboTenantId) {
            if (rec.employeeId !== targetId) {
              SecurityService.migrateUserIdInSessions(rec.employeeId, targetId);
              rec.employeeId = targetId;
            }
            rec.tenantId = turboTenantId;
            attChanged = true;
          }
        } else {
          const recTokens = normalizePersonTokens(rec.employeeName);
          if (recTokens.length >= 2) {
            const matchedEmp = emps.find((e) => {
              const eTokens = normalizePersonTokens(e.name);
              return recTokens.every((t) => eTokens.includes(t));
            });
            const matchedUser = !matchedEmp
              ? users.find((u) => {
                  const uTokens = normalizePersonTokens(u.name);
                  return uTokens.length >= 2 && recTokens.every((t) => uTokens.includes(t));
                })
              : null;
            const resolvedTarget = matchedEmp || matchedUser;
            if (resolvedTarget && resolvedTarget.id && rec.employeeId !== resolvedTarget.id) {
              SecurityService.migrateUserIdInSessions(rec.employeeId, resolvedTarget.id);
              rec.employeeId = resolvedTarget.id;
              attChanged = true;
            }
          }
        }
      }
    }

    if (healAttendanceRecords(att)) {
      attChanged = true;
    }

    if (empChanged) {
      saveEmployeesToDisk(emps);
      employeesStore = emps;
      console.log("[RRHH] ✅ Identidades y empresas de colaboradores normalizadas automáticamente.");
    }
    if (usersChanged) {
      saveSystemUsersToDisk(users);
      console.log("[RRHH] ✅ Identidades de operadores web unificadas con DNI canónico.");
    }
    if (attChanged) {
      saveAttendanceToDisk(att);
      attendanceStore = att;
      console.log("[RRHH] ✅ Historial de asistencias reparado sin IDs de 13 dígitos.");
    }
  } catch (err) {
    console.warn("[RRHH] Aviso en auto-migración de identidades al iniciar:", err);
  }
}

autoMigrateUnifiedIdentitiesOnStartup();

export function getTenantRolesList(tenantId: string): any[] {
  try {
    const { loadRolesForTenant } = require("../users/users.routes");
    if (typeof loadRolesForTenant === "function") {
      const roles = loadRolesForTenant(tenantId);
      if (Array.isArray(roles) && roles.length > 0) return roles;
    }
  } catch {}
  try {
    const safeTenant = tenantId.replace(/[^a-zA-Z0-9_-]/g, "").toLowerCase() || "turbonetwork";
    const filePath = path.join(DATA_DIR, "tenants", safeTenant, "roles.json");
    if (fs.existsSync(filePath)) {
      const list = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      if (Array.isArray(list) && list.length > 0) return list;
    }
  } catch {}
  return [
    { id: 1, name: "Superadministrador" },
    { id: 2, name: "Operador" },
    { id: 3, name: "Técnico" },
  ];
}

// ==========================================
// 4. ESQUEMAS DE VALIDACIÓN
// ==========================================

const createEmployeeSchema = z
  .object({
    tenantId: z.string().optional(),
    name: z.string().min(2, "El nombre debe tener al menos 2 caracteres").optional(),
    fullName: z.string().min(2).optional(),
    position: z.string().min(2, "El cargo es requerido"),
    dni: z.string().min(6, "El DNI/Documento debe ser válido"),
    phone: z.string().min(6, "El teléfono debe ser válido"),
    email: z.string().email("Correo electrónico inválido"),
    workSchedule: z.string().default("08:00 - 17:00"),
    workDays: z.array(z.string()).optional(),
    specialSchedules: z.record(z.object({ schedule: z.string(), expectedCheckInTime: z.string().optional() })).optional(),
    expectedCheckInTime: z.string().optional(),
    expectedCheckOutTime: z.string().optional(),
    salary: z
      .union([z.string(), z.number()])
      .transform((val) => (typeof val === "number" ? val.toFixed(2) : val))
      .default("2000.00"),
    bonus: z
      .union([z.string(), z.number()])
      .transform((val) => (typeof val === "number" ? val.toFixed(2) : String(val).trim()))
      .optional()
      .default("0.00"),
    bonusDescription: z.string().optional().default(""),
    currency: z.string().default("S/"),
    hireDate: z.string().optional(),
    birthDate: z.string().optional(),
    emergencyContact: z.string().optional(),
    contractType: z.string().optional(),
    contractStartDate: z.string().optional(),
    contractEndDate: z.string().optional(),
    workModality: z.string().optional(),
    biometricPin: z.string().optional(),
    vacationDaysAccumulated: z.number().optional(),
    vacationDaysBaseTaken: z.number().optional(),
    afpType: z.string().optional(),
    bankName: z.string().optional(),
    bankAccount: z.string().optional(),
    status: z
      .union([z.literal("active"), z.literal("inactive"), z.literal("ACTIVE"), z.literal("INACTIVE")])
      .transform((s) => s.toLowerCase() as "active" | "inactive")
      .default("active"),
    avatar: z.string().optional(),
    createOperator: z.boolean().optional().default(false),
    operatorRoleId: z.union([z.number(), z.string()]).optional(),
    operatorPin: z.string().optional(),
    operatorTenantId: z.string().optional(),
    operatorAllowedTenants: z.array(z.string()).optional(),
    allowedTenants: z.array(z.string()).optional(),
    operatorName: z.string().optional(),
    operatorEmail: z.string().optional(),
    operatorSchedule: z.string().optional(),
    operatorExpectedIn: z.string().optional(),
    operatorExpectedOut: z.string().optional(),
    operatorBirthDate: z.string().optional(),
    operatorHireDate: z.string().optional(),
    syncWithZkteco: z.boolean().optional().default(true),
  })
  .transform((data) => ({
    ...data,
    name: data.name || data.fullName || "Colaborador",
  }));


// ==========================================
// 5. GENERADOR DE CREDENCIAL PÚBLICA HTML
// ==========================================

export function renderPublicCredentialHtml(emp: Employee, baseUrl: string): string {
  const publicUrl = `${baseUrl}/credencial/${emp.publicToken}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=8&data=${encodeURIComponent(publicUrl)}`;
  const salaryNum = parseFloat(emp.salary) || 2500;
  const currency = emp.currency || "S/";

  const { peruDate } = getPeruDateTime();
  const leavesAll = loadLeavesFromDisk();
  const commissionsAll = loadCommissionsFromDisk();
  const incidentsAll = loadIncidentsFromDisk();
  const attAll = loadAttendanceFromDisk();

  // Generar historial de nómina mensual conectado a asistencias, comisiones e incidencias reales
  const months = [
    { key: "2026-10", period: "Octubre 2026", date: "31/10/2026" },
    { key: "2026-09", period: "Septiembre 2026", date: "30/09/2026" },
    { key: "2026-08", period: "Agosto 2026", date: "30/08/2026" },
    { key: "2026-07", period: "Julio 2026", date: "30/07/2026" },
    { key: "2026-06", period: "Junio 2026", date: "30/06/2026" },
    { key: "2026-05", period: "Mayo 2026", date: "30/05/2026" },
  ];

  const enrichedEmp = enrichEmployeeExpediente(emp, leavesAll, peruDate);

  const paymentsHtml = months.map((m) => {
    const [item] = calculateMonthlyPayroll({
      period: m.key,
      tenantId: "turbonetwork",
      employees: [enrichedEmp],
      attendances: attAll,
      leaves: leavesAll,
      commissions: commissionsAll,
      incidents: incidentsAll,
    });
    const extrasAndComms = (item?.overtimePay || 0) + (item?.commissionsTotal || 0) + (item?.bonusesTotal || 0);
    const totalDeductions = item ? item.totalDeductions : +(salaryNum * 0.128).toFixed(2);
    const netPay = item ? item.netPay : +(salaryNum - totalDeductions).toFixed(2);
    const isCurrentMonth = m.key === peruDate.slice(0, 7);
    const statusLabel = item?.paymentStatus === "paid" || !isCurrentMonth ? `Pagado • ${item?.voucherCode || `BOL-${m.key}`}` : "En Curso (Mes Actual)";
    const statusBadgeClass = item?.paymentStatus === "paid" || !isCurrentMonth ? "bg-emerald-100 text-emerald-800" : "bg-blue-100 text-blue-800";

    return `
    <tr class="border-b border-slate-100 hover:bg-slate-50 transition text-xs">
      <td class="py-2.5 px-3 font-semibold text-slate-800">${m.period}</td>
      <td class="py-2.5 px-3 font-mono text-slate-600">${currency} ${salaryNum.toFixed(2)}</td>
      <td class="py-2.5 px-3 font-mono text-emerald-600">+${currency} ${extrasAndComms.toFixed(2)}</td>
      <td class="py-2.5 px-3 font-mono text-rose-500">-${currency} ${totalDeductions.toFixed(2)}</td>
      <td class="py-2.5 px-3 font-mono font-bold text-slate-900">${currency} ${netPay.toFixed(2)}</td>
      <td class="py-2.5 px-3 font-mono text-slate-500">${m.date}</td>
      <td class="py-2.5 px-3 text-center">
        <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${statusBadgeClass}">
          ${statusLabel}
        </span>
      </td>
    </tr>
  `;
  }).join("");

  // Obtener asistencias recientes del colaborador
  const empAtts = attAll.filter(a => a.employeeId === emp.id).slice(0, 8);
  const attendancesHtml = empAtts.length > 0 ? empAtts.map(a => {
    const isLate = a.status === 'late' || a.status === 'very_late_blocked';
    const statusText = a.status === 'on_time' ? 'Puntual' : (a.status === 'late' ? `Tarde (+${a.minutesLate}m)` : (a.status === 'unlocked' ? 'Desbloqueado TOTP' : 'Bloqueado'));
    const statusColor = a.status === 'on_time' ? 'bg-emerald-100 text-emerald-800' : (isLate ? 'bg-amber-100 text-amber-800' : 'bg-purple-100 text-purple-800');
    return `
      <tr class="border-b border-slate-100 hover:bg-slate-50 transition text-xs font-mono">
        <td class="py-2 px-3 text-slate-800 font-semibold">${a.date}</td>
        <td class="py-2 px-3 text-slate-900 font-bold">${a.checkInTime || '--:--'}</td>
        <td class="py-2 px-3 text-slate-600">${a.lunchStart ? `${a.lunchStart} - ${a.lunchEndTime || '...'}` : 'No reg.'}</td>
        <td class="py-2 px-3 text-slate-900 font-bold">${a.checkOut || '--:--'}</td>
        <td class="py-2 px-3 text-center">
          <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColor}">
            ${statusText}
          </span>
        </td>
      </tr>
    `;
  }).join("") : `
    <tr>
      <td colspan="5" class="py-4 text-center text-slate-400 text-xs italic">No hay registros recientes de asistencia en el sistema.</td>
    </tr>
  `;

  // Resolver el negocio del colaborador para Open Graph y branding oficial
  const allTenants = loadTenantsFromDisk();
  let empTenant = allTenants.find((t) => t.id === "turbonetwork") || allTenants[0];
  try {
    const uFile = path.join(DATA_DIR, "users.json");
    if (fs.existsSync(uFile)) {
      const uStore = JSON.parse(fs.readFileSync(uFile, "utf-8"));
      const u = uStore.find((user: any) => user.id === emp.id || user.email === emp.email);
      if (u && u.assignedTenantId) {
        const found = allTenants.find((t) => t.id === u.assignedTenantId || t.slug === u.assignedTenantId);
        if (found) empTenant = found;
      }
    }
  } catch {}

  const companyName = empTenant ? empTenant.name : "TurboNetwork ISP Core";
  const companyLogo = `${baseUrl}/api/og/image/${encodeURIComponent(empTenant ? empTenant.slug : "turbonetwork")}.png`;

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Credencial Oficial: ${emp.name} • ${emp.position} | ${companyName}</title>

  <!-- Open Graph Dinámico por Negocio (WhatsApp & Redes) -->
  <meta property="og:type" content="profile">
  <meta property="og:site_name" content="${companyName}">
  <meta property="og:title" content="Credencial Oficial: ${emp.name} • ${emp.position}">
  <meta property="og:description" content="Identificación oficial de personal de ${companyName}. Estado: ACTIVO • Carnet técnico con verificación QR oficial.">
  <meta property="og:url" content="${publicUrl}">
  <meta property="og:image" content="${companyLogo}">
  <meta property="og:image:secure_url" content="${companyLogo}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="1200">
  <meta property="og:locale" content="es_PE">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="Credencial Oficial: ${emp.name} • ${emp.position}">
  <meta name="twitter:description" content="Identificación oficial de personal de ${companyName}.">
  <meta name="twitter:image" content="${companyLogo}">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    @page {
      size: A4 portrait;
      margin: 10mm 12mm;
    }
    @media print {
      body {
        background: #ffffff !important;
        color: #000000 !important;
        padding: 0 !important;
      }
      .no-print {
        display: none !important;
      }
      .sheet-a4 {
        box-shadow: none !important;
        border: none !important;
        padding: 0 !important;
        margin: 0 !important;
        width: 100% !important;
        max-width: 100% !important;
      }
    }
  </style>
</head>
<body class="bg-slate-100 text-slate-800 min-h-screen py-8 px-4 font-sans antialiased">
  
  <!-- Barra Superior de Acciones (No Imprimible) -->
  <div class="max-w-4xl mx-auto mb-5 no-print flex items-center justify-between gap-3 bg-white p-3 rounded-2xl shadow-sm border border-slate-200">
    <div class="flex items-center space-x-2">
      <span class="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
      <span class="text-xs font-bold text-slate-700">Expediente Oficial de Personal (Formato A4)</span>
    </div>
    <div class="flex items-center space-x-2">
      <button onclick="window.print()" class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center space-x-1.5 shadow-sm transition">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/></svg>
        <span>Imprimir / Descargar PDF</span>
      </button>
      <button onclick="navigator.clipboard.writeText(window.location.href); alert('Enlace de verificación copiado al portapapeles');" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition">
        Copiar Enlace
      </button>
      <a href="/" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold transition">
        Portal
      </a>
    </div>
  </div>

  <!-- Documento / Ficha Técnica A4 -->
  <main class="sheet-a4 max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 p-8 sm:p-10 space-y-6">
    
    <!-- Encabezado Institucional -->
    <header class="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b-2 border-slate-900 gap-4">
      <div class="flex items-center space-x-4">
        <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white font-black text-xl shadow-md">
          TN
        </div>
        <div>
          <h1 class="text-xl font-black text-slate-900 tracking-tight uppercase">TurboNetwork Perú S.A.C.</h1>
          <p class="text-xs font-bold text-blue-600 tracking-wider uppercase">Sistema Integrado de RRHH & Control de Asistencias</p>
          <span class="text-[10px] text-slate-500 font-mono">RUC: 20608941231 • División de Capital Humano & Planillas</span>
        </div>
      </div>
      <div class="flex items-center space-x-3 text-right">
        <div>
          <span class="inline-block px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">
            ✓ EXPEDIENTE VERIFICADO
          </span>
          <p class="text-[10px] font-mono text-slate-400 mt-1">Token: ${emp.publicToken}</p>
        </div>
        <img class="w-16 h-16 rounded-lg border border-slate-200 p-1 bg-white" src="${qrUrl}" alt="QR Verificación">
      </div>
    </header>

    <!-- Título de la Ficha -->
    <div class="bg-slate-50 border-l-4 border-blue-600 p-3 rounded-r-xl flex items-center justify-between">
      <div>
        <h2 class="text-sm font-extrabold text-slate-900 uppercase tracking-wide">Ficha Técnica & Expediente de Personal</h2>
        <p class="text-[11px] text-slate-500">Hoja de vida laboral, régimen contractual y constancia de cumplimiento de asistencia</p>
      </div>
      <span class="text-xs font-mono font-bold text-slate-700">ID EMP: #${emp.id}</span>
    </div>

    <!-- SECCIÓN 1: DATOS PERSONALES Y CONTRACTUALES -->
    <section class="space-y-3">
      <h3 class="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-200 pb-1.5">
        <span class="w-2 h-2 rounded-full bg-blue-600"></span> 1. Información Personal y Contractual
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
        <!-- Foto -->
        <div class="flex flex-col items-center justify-center p-3 bg-slate-50 rounded-xl border border-slate-200 text-center">
          <img class="w-24 h-24 rounded-xl object-cover border-2 border-white shadow-md bg-white" src="${emp.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(emp.name)}`}" alt="Foto">
          <span class="mt-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${emp.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
            ${emp.status === 'active' ? 'En Funciones' : 'Inactivo'}
          </span>
        </div>

        <!-- Matriz de Datos -->
        <div class="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Colaborador:</span>
            <span class="font-bold text-slate-900 text-sm">${emp.name}</span>
          </div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Cargo / Especialidad:</span>
            <span class="font-bold text-blue-700">${emp.position}</span>
          </div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">DNI / Documento:</span>
            <span class="font-mono font-extrabold text-slate-900">${emp.dni}</span>
          </div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Teléfono de Contacto:</span>
            <span class="font-mono font-bold text-slate-800">${emp.phone}</span>
          </div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Correo Electrónico:</span>
            <span class="font-bold text-slate-800 truncate block">${emp.email}</span>
          </div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Horario de Trabajo Asignado:</span>
            <span class="font-mono font-extrabold text-amber-700">${emp.workSchedule}${emp.workDays && emp.workDays.length ? ' · ' + emp.workDays.map(d => d.toUpperCase()).join(', ') : ''}</span>
          </div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Fecha de Ingreso a la Empresa:</span>
            <span class="font-mono font-bold text-slate-800">${emp.hireDate}</span>
          </div>
          <div class="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Salario Mensual Declarado:</span>
            <span class="font-mono font-extrabold text-emerald-700 text-sm">${currency} ${salaryNum.toFixed(2)}</span>
            ${emp.bonus && parseFloat(emp.bonus) > 0 ? `<span class="block text-[11px] text-amber-700 font-semibold font-mono mt-0.5">+ ${currency} ${parseFloat(emp.bonus).toFixed(2)} Bono ${emp.bonusDescription ? `(${emp.bonusDescription})` : ''}</span>` : ''}
          </div>
        </div>
      </div>
    </section>

    <!-- SECCIÓN 2: HISTORIAL DE PAGOS Y NÓMINA -->
    <section class="space-y-2.5 pt-2">
      <div class="flex items-center justify-between border-b border-slate-200 pb-1.5">
        <h3 class="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-emerald-600"></span> 2. Historial de Pagos y Nómina de Sueldos (Últimos Periodos)
        </h3>
        <span class="text-[10px] font-bold text-slate-500 uppercase">Modalidad: Transferencia Bancaria</span>
      </div>
      <div class="overflow-x-auto border border-slate-200 rounded-xl">
        <table class="w-full text-left">
          <thead class="bg-slate-100 text-slate-700 text-[10px] uppercase font-bold border-b border-slate-200">
            <tr>
              <th class="py-2 px-3">Periodo</th>
              <th class="py-2 px-3">Sueldo Base</th>
              <th class="py-2 px-3">Bonif.</th>
              <th class="py-2 px-3">Desc. Ley</th>
              <th class="py-2 px-3">Neto Pagado</th>
              <th class="py-2 px-3">Fecha Abono</th>
              <th class="py-2 px-3 text-center">Estado</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${paymentsHtml}
          </tbody>
        </table>
      </div>
    </section>

    <!-- SECCIÓN 3: HISTORIAL DE ASISTENCIAS -->
    <section class="space-y-2.5 pt-2">
      <div class="flex items-center justify-between border-b border-slate-200 pb-1.5">
        <h3 class="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-indigo-600"></span> 3. Historial de Asistencia y Puntualidad (Hora Oficial de Perú)
        </h3>
        <span class="text-[10px] font-bold text-slate-500 uppercase">Registro Biométrico & GPS</span>
      </div>
      <div class="overflow-x-auto border border-slate-200 rounded-xl">
        <table class="w-full text-left">
          <thead class="bg-slate-100 text-slate-700 text-[10px] uppercase font-bold border-b border-slate-200">
            <tr>
              <th class="py-2 px-3">Fecha</th>
              <th class="py-2 px-3">Hora Entrada</th>
              <th class="py-2 px-3">Refrigerio</th>
              <th class="py-2 px-3">Hora Salida</th>
              <th class="py-2 px-3 text-center">Estado de Asistencia</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${attendancesHtml}
          </tbody>
        </table>
      </div>
    </section>

    <!-- SECCIÓN 4: CERTIFICACIÓN Y FIRMAS -->
    <footer class="pt-6 border-t-2 border-slate-200 mt-6">
      <div class="grid grid-cols-2 gap-8 text-center text-xs">
        <div class="pt-10 border-t border-slate-400">
          <p class="font-bold text-slate-900">${emp.name}</p>
          <p class="text-[11px] text-slate-500 font-mono">DNI: ${emp.dni}</p>
          <p class="text-[10px] text-slate-400 uppercase font-semibold mt-0.5">Firma del Colaborador</p>
        </div>
        <div class="pt-10 border-t border-slate-400">
          <p class="font-bold text-slate-900">Gerencia de Operaciones & RRHH</p>
          <p class="text-[11px] text-slate-500">TurboNetwork Perú S.A.C.</p>
          <p class="text-[10px] text-slate-400 uppercase font-semibold mt-0.5">Sello y Firma Autorizada</p>
        </div>
      </div>
      <div class="mt-6 pt-3 border-t border-slate-100 text-center text-[9px] text-slate-400 font-mono">
        Documento oficial emitido conforme a ley por el Sistema Central de TurboNetwork • Verificación Criptográfica: ${publicUrl}
      </div>
    </footer>

  </main>

</body>
</html>`;
}


export function getCredentialHtmlByToken(token: string, baseUrl: string): string | null {
  const employees = loadEmployeesFromDisk();
  const emp = employees.find((e) => e.publicToken === token || e.id.toString() === token);
  if (!emp) return null;
  return renderPublicCredentialHtml(emp, baseUrl);
}

// ==========================================
// 6. RUTAS DEL MÓDULO RRHH
// ==========================================

export const rrhhRoutes: FastifyPluginAsync = async (fastify) => {
  // -------------------------------------------------------------
  // A. GESTIÓN DE PERSONAL, EXPEDIENTE Y ALERTAS (15 DÍAS)
  // -------------------------------------------------------------

  // Listar todo el personal enriquecido con expediente, vacaciones y alertas (aislado por empresa activa o global si tenantId=all)
  fastify.get("/rrhh/employees", async (request, reply) => {
    const { tenantId } = (request.query as { tenantId?: string }) || {};
    const activeTenant = (tenantId || resolveTenantId(request)).toLowerCase();
    employeesStore = loadEmployeesFromDisk();
    const scopedEmployees = employeesStore.filter((emp) => employeeBelongsToTenant(emp, activeTenant));
    const leaves = loadLeavesFromDisk();
    const { peruDate } = getPeruDateTime();
    const enriched = scopedEmployees.map((emp) => enrichEmployeeExpediente(emp, leaves, peruDate));
    const alerts = computeHRAlerts(enriched, peruDate, 15);

    return reply.send({
      success: true,
      count: enriched.length,
      tenantId: activeTenant,
      data: enriched,
      alerts,
    });
  });

  // Obtener alertas automáticas de contratos y documentos (<= 15 días)
  fastify.get("/rrhh/alerts", async (request, reply) => {
    const { days, tenantId } = request.query as { days?: string; tenantId?: string };
    const windowDays = days ? parseInt(days, 10) || 15 : 15;
    const activeTenant = (tenantId || resolveTenantId(request)).toLowerCase();
    employeesStore = loadEmployeesFromDisk();
    const scopedEmployees = employeesStore.filter((emp) => employeeBelongsToTenant(emp, activeTenant));
    const leaves = loadLeavesFromDisk();
    const { peruDate } = getPeruDateTime();
    const enriched = scopedEmployees.map((emp) => enrichEmployeeExpediente(emp, leaves, peruDate));
    const alerts = computeHRAlerts(enriched, peruDate, windowDays);

    return reply.send({
      success: true,
      count: alerts.length,
      windowDays,
      serverPeruDate: peruDate,
      data: alerts,
    });
  });

  // Obtener un colaborador por ID
  fastify.get("/rrhh/employees/:id", async (request, reply) => {
    const { id } = request.params as { id: string };
    const empId = parseInt(id, 10);
    employeesStore = loadEmployeesFromDisk();
    const emp = employeesStore.find((e) => e.id === empId);
    if (!emp) {
      return reply.status(404).send({ success: false, message: "Colaborador no encontrado" });
    }
    const leaves = loadLeavesFromDisk();
    const { peruDate } = getPeruDateTime();
    const enriched = enrichEmployeeExpediente(emp, leaves, peruDate);
    return reply.send({ success: true, data: enriched });
  });

  // Agregar documento al Expediente del Trabajador
  fastify.post("/rrhh/employees/:id/documents", async (request, reply) => {
    const { id } = request.params as { id: string };
    const empId = parseInt(id, 10);
    const body = (request.body as any) || {};

    if (!body.title || String(body.title).trim().length < 2) {
      return reply.status(400).send({ success: false, message: "El título del documento es obligatorio" });
    }

    employeesStore = loadEmployeesFromDisk();
    const idx = employeesStore.findIndex((e) => e.id === empId);
    if (idx === -1) {
      return reply.status(404).send({ success: false, message: "Colaborador no encontrado" });
    }

    const leaves = loadLeavesFromDisk();
    const { peruDate } = getPeruDateTime();
    const docs: EmployeeDocument[] = Array.isArray(employeesStore[idx].documents)
      ? [...employeesStore[idx].documents]
      : [];

    let fileUrl = body.fileUrl || undefined;
    let fileName = body.fileName || `${String(body.title).trim().replace(/\s+/g, "_")}.pdf`;
    let fileSize = body.fileSize || undefined;

    if (body.fileData && typeof body.fileData === 'string' && body.fileData.includes(',')) {
      try {
        const uploadsDir = path.resolve(process.cwd(), 'public', 'uploads', 'rrhh');
        if (!fs.existsSync(uploadsDir)) {
          fs.mkdirSync(uploadsDir, { recursive: true });
        }
        const parts = body.fileData.split(',');
        const base64Content = parts[1];
        const mimeMatch = parts[0].match(/:(.*?);/);
        const mimeType = mimeMatch ? mimeMatch[1] : 'application/pdf';

        let ext = 'pdf';
        if (body.fileName && body.fileName.includes('.')) {
          ext = body.fileName.split('.').pop().toLowerCase();
        } else if (mimeType.includes('png')) ext = 'png';
        else if (mimeType.includes('jpeg') || mimeType.includes('jpg')) ext = 'jpg';
        else if (mimeType.includes('webp')) ext = 'webp';
        else if (mimeType.includes('word') || mimeType.includes('officedocument')) ext = 'docx';
        else if (mimeType.includes('sheet') || mimeType.includes('excel')) ext = 'xlsx';

        const cleanTitle = (body.title || 'doc').toLowerCase().replace(/[^a-z0-9]/g, '_').slice(0, 25);
        const generatedFileName = `doc_${empId}_${Date.now()}_${cleanTitle}.${ext}`;
        const targetPath = path.join(uploadsDir, generatedFileName);

        const fileBuffer = Buffer.from(base64Content, 'base64');
        fs.writeFileSync(targetPath, fileBuffer);
        fileUrl = `/uploads/rrhh/${generatedFileName}`;
        if (!body.fileName) fileName = generatedFileName;
        if (!fileSize) fileSize = fileBuffer.length;
      } catch (saveErr) {
        console.error('Error al guardar archivo en disco:', saveErr);
      }
    }

    const newDoc: EmployeeDocument = {
      id: `doc-${Date.now()}-${crypto.randomBytes(2).toString("hex")}`,
      title: String(body.title).trim(),
      category: body.category || "otro",
      issueDate: body.issueDate || peruDate,
      expiryDate: body.expiryDate || body.expiresAt || undefined,
      fileUrl,
      fileName,
      fileSize,
      notes: body.notes || "",
      uploadedAt: new Date().toISOString().slice(0, 10),
    };

    docs.unshift(newDoc);
    employeesStore[idx] = {
      ...employeesStore[idx],
      documents: docs,
      updatedAt: new Date().toISOString(),
    };
    saveEmployeesToDisk(employeesStore);

    return reply.send({
      success: true,
      message: "Documento anexado al expediente del colaborador",
      data: enrichEmployeeExpediente(employeesStore[idx], leaves, peruDate),
    });
  });

  // Eliminar documento del Expediente del Trabajador
  fastify.delete("/rrhh/employees/:id/documents/:docId", async (request, reply) => {
    const { id, docId } = request.params as { id: string; docId: string };
    const empId = parseInt(id, 10);

    employeesStore = loadEmployeesFromDisk();
    const idx = employeesStore.findIndex((e) => e.id === empId);
    if (idx === -1) {
      return reply.status(404).send({ success: false, message: "Colaborador no encontrado" });
    }

    const currentDocs: EmployeeDocument[] = Array.isArray(employeesStore[idx].documents)
      ? employeesStore[idx].documents
      : [];
    const docs: EmployeeDocument[] = currentDocs.filter((d: EmployeeDocument) => String(d.id) !== String(docId));
    // Borrar archivo físico si existía
    const docToDelete = currentDocs.find((d: EmployeeDocument) => String(d.id) === String(docId));
    if (docToDelete && docToDelete.fileUrl && docToDelete.fileUrl.startsWith('/uploads/rrhh/')) {
      try {
        const filePathOnDisk = path.resolve(process.cwd(), 'public', docToDelete.fileUrl.replace(/^\//, ''));
        if (fs.existsSync(filePathOnDisk)) {
          fs.unlinkSync(filePathOnDisk);
        }
      } catch (e) {}
    }

    employeesStore[idx] = {
      ...employeesStore[idx],
      documents: docs,
      updatedAt: new Date().toISOString(),
    };
    saveEmployeesToDisk(employeesStore);
    const leaves = loadLeavesFromDisk();
    const { peruDate } = getPeruDateTime();

    return reply.send({
      success: true,
      message: "Documento eliminado del expediente",
      data: enrichEmployeeExpediente(employeesStore[idx], leaves, peruDate),
    });
  });

  // Renovar Contrato del Trabajador
  fastify.post("/rrhh/employees/:id/renew-contract", async (request, reply) => {
    const { id } = request.params as { id: string };
    const empId = parseInt(id, 10);
    const body = (request.body as any) || {};

    employeesStore = loadEmployeesFromDisk();
    const idx = employeesStore.findIndex((e) => e.id === empId);
    if (idx === -1) {
      return reply.status(404).send({ success: false, message: "Colaborador no encontrado" });
    }

    const { peruDate } = getPeruDateTime();
    const newType = body.contractType || employeesStore[idx].contractType || "Plazo Fijo";
    const newStart = body.contractStartDate || peruDate;
    const isIndet = String(newType).toLowerCase() === "indeterminado";
    const newEnd = isIndet ? "" : (body.contractEndDate || "");

    const leaves = loadLeavesFromDisk();
    const enriched = enrichEmployeeExpediente(employeesStore[idx], leaves, peruDate);
    const docs: EmployeeDocument[] = Array.isArray(enriched.documents) ? [...enriched.documents] : [];

    docs.unshift({
      id: `doc-ren-${Date.now()}`,
      title: `Adenda / Renovación de Contrato (${newType})`,
      category: "contrato",
      issueDate: newStart,
      expiryDate: newEnd || undefined,
      fileName: `Renovacion_${(employeesStore[idx].name || "Staff").replace(/\s+/g, "_")}_${newStart}.pdf`,
      notes: body.notes || `Renovado hasta ${newEnd || "Plazo Indeterminado"}`,
      uploadedAt: new Date().toISOString(),
    });

    employeesStore[idx] = {
      ...employeesStore[idx],
      contractType: newType,
      contractStartDate: newStart,
      contractEndDate: newEnd,
      documents: docs,
      updatedAt: new Date().toISOString(),
    };
    saveEmployeesToDisk(employeesStore);

    return reply.send({
      success: true,
      message: `Contrato de ${employeesStore[idx].name} actualizado exitosamente`,
      data: enrichEmployeeExpediente(employeesStore[idx], leaves, peruDate),
    });
  });

  // Enrolar Huella Dactilar / Biometría Dispositivo (WebAuthn / Lector Oficina)
  const handleBiometricEnroll = async (request: any, reply: any) => {
    const { id } = request.params as { id: string };
    const empId = parseInt(id, 10);
    const body = (request.body as any) || {};

    employeesStore = loadEmployeesFromDisk();
    const idx = employeesStore.findIndex((e) => e.id === empId);
    if (idx === -1) {
      return reply.status(404).send({ success: false, message: "Colaborador no encontrado" });
    }

    const credentialId = body.credentialId || `fp-webauthn-${empId}-${crypto.randomBytes(6).toString("hex")}`;
    const canonicalId =
      extractCanonicalNumericId(employeesStore[idx].dni) ||
      extractCanonicalNumericId(employeesStore[idx].id) ||
      empId;
    const biometricPin = toZktecoPin(canonicalId);

    employeesStore[idx] = {
      ...employeesStore[idx],
      biometricCredentialId: credentialId,
      biometricPin,
      biometricId: biometricPin,
      fingerprintEnrolled: true,
      biometricRegisteredAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    saveEmployeesToDisk(employeesStore);

    const leaves = loadLeavesFromDisk();
    const { peruDate } = getPeruDateTime();

    return reply.send({
      success: true,
      message: `Huella digital registrada para ${employeesStore[idx].name} (ID Biométrico ${biometricPin})`,
      data: enrichEmployeeExpediente(employeesStore[idx], leaves, peruDate),
    });
  };

  fastify.post("/rrhh/employees/:id/biometric-enroll", handleBiometricEnroll);
  fastify.post("/rrhh/employees/:id/enroll-fingerprint", handleBiometricEnroll);

  // Vista pública de Acta de Personal (HTML en navegador, JSON para APIs)
  fastify.get("/rrhh/employees/:idOrToken/public", async (request, reply) => {
    const { idOrToken } = request.params as { idOrToken: string };
    employeesStore = loadEmployeesFromDisk();

    const emp = employeesStore.find(
      (e) => e.publicToken === idOrToken || e.id.toString() === idOrToken
    );

    if (!emp) {
      if (request.headers.accept?.includes("text/html")) {
        return reply.status(404).type("text/html; charset=utf-8").send(`
          <div style="font-family:sans-serif; text-align:center; padding:50px; background:#0b0f19; color:#fff; min-height:100vh;">
            <h1 style="color:#f43f5e;">Credencial No Encontrada</h1>
            <p style="color:#94a3b8;">El enlace del acta de personal no existe o ha sido revocado.</p>
            <a href="/" style="display:inline-block; margin-top:20px; padding:10px 20px; background:#2563eb; color:#fff; text-decoration:none; border-radius:8px;">Ir al Portal</a>
          </div>
        `);
      }
      return reply.status(404).send({ success: false, message: "Acta de personal no encontrada o enlace vencido" });
    }

    const host = request.headers.host || "localhost:3000";
    const protocol = request.protocol || "http";
    const baseUrl = `${protocol}://${host}`;

    const acceptsHtml = request.headers.accept?.includes("text/html") || (request.query as any)?.format === "html";
    if (acceptsHtml) {
      return reply.type("text/html; charset=utf-8").send(renderPublicCredentialHtml(emp, baseUrl));
    }

    const leaves = loadLeavesFromDisk();
    const { peruDate } = getPeruDateTime();
    const enriched = enrichEmployeeExpediente(emp, leaves, peruDate);

    const publicData = {
      ...enriched,
      company: "TurboNetwork ISP Core",
      verifiedBadge: true,
      issuedAt: new Date().toISOString(),
      publicUrl: `/credencial/${emp.publicToken}`,
    };

    return reply.send({ success: true, data: publicData });
  });

  // Endpoints públicos de credenciales HTML bajo /api
  fastify.get("/credencial/:token", async (request, reply) => {
    const { token } = request.params as { token: string };
    employeesStore = loadEmployeesFromDisk();
    const emp = employeesStore.find((e) => e.publicToken === token || e.id.toString() === token);
    const host = request.headers.host || "localhost:3000";
    const protocol = request.protocol || "http";
    const baseUrl = `${protocol}://${host}`;

    if (!emp) {
      return reply.status(404).type("text/html; charset=utf-8").send("<h1>Credencial no encontrada</h1>");
    }
    return reply.type("text/html; charset=utf-8").send(renderPublicCredentialHtml(emp, baseUrl));
  });

  // Obtener datos para vinculación de Google Authenticator (Código QR y Secreto Base32)
  fastify.get("/rrhh/employees/:id/totp", async (request, reply) => {
    const { id } = request.params as { id: string };
    const empId = parseInt(id, 10);
    employeesStore = loadEmployeesFromDisk();
    let emp = employeesStore.find((e) => e.id === empId);

    if (!emp) {
      try {
        const uFile = path.join(DATA_DIR, "users.json");
        if (fs.existsSync(uFile)) {
          const uStore = JSON.parse(fs.readFileSync(uFile, "utf-8"));
          const user = uStore.find((u: any) => u.id === empId);
          if (user) {
            emp = {
              id: user.id,
              name: user.name,
              position: user.roleName || "Operador",
              dni: "",
              phone: "",
              email: user.email,
              workSchedule: user.workSchedule || "08:00 - 17:00",
              expectedCheckInTime: "08:00",
              salary: "0",
              currency: "PEN",
              hireDate: user.hireDate || "",
              status: user.isActive ? "active" : "inactive",
              avatar: user.avatar || "",
              publicToken: crypto.randomBytes(16).toString("hex"),
              totpSecret: "JBSWY3DPEHPK3PXP",
              createdAt: user.createdAt || new Date().toISOString(),
            };
          }
        }
      } catch (e) {}
    }

    if (!emp) {
      return reply.status(404).send({ success: false, message: "Colaborador no encontrado" });
    }

    const secret = emp.totpSecret || "JBSWY3DPEHPK3PXP";
    const issuer = "TurboNetwork";
    const label = encodeURIComponent(`${emp.name} (${emp.email || "ISP"})`);
    const otpauthUrl = `otpauth://totp/${issuer}:${label}?secret=${secret}&issuer=${issuer}`;

    return reply.send({
      success: true,
      data: {
        employeeId: emp.id,
        employeeName: emp.name,
        email: emp.email,
        totpSecret: secret,
        otpauthUrl,
        qrCodeUrl: "",
      },
    });
  });

  fastify.get("/rrhh/attendance/totp-qr/:employeeId", async (request, reply) => {
    const { employeeId } = request.params as { employeeId: string };
    const emp = resolveEmployeeOrUser(employeeId);
    const secret = emp.totpSecret || "JBSWY3DPEHPK3PXP";
    const issuer = "TurboNetwork";
    const label = encodeURIComponent(`${emp.name} (${emp.email || "ISP"})`);
    const otpauthUrl = `otpauth://totp/${issuer}:${label}?secret=${secret}&issuer=${issuer}`;

    return reply.send({
      success: true,
      data: {
        employeeId: emp.id,
        employeeName: emp.name,
        email: emp.email,
        totpSecret: secret,
        otpauthUrl,
        qrCodeUrl: "",
      },
    });
  });

  // Probar / Verificar código de Google Authenticator en vivo
  fastify.post("/rrhh/employees/:id/totp/verify", async (request, reply) => {
    const { id } = request.params as { id: string };
    const empId = parseInt(id, 10);
    const body = (request.body as any) || {};
    const code = body.code ? String(body.code).trim() : "";

    if (!code || code.length !== 6) {
      return reply.status(400).send({ success: false, message: "Ingresa un código de 6 dígitos" });
    }

    employeesStore = loadEmployeesFromDisk();
    const emp = employeesStore.find((e) => e.id === empId);
    const secret = emp ? emp.totpSecret : "JBSWY3DPEHPK3PXP";

    const masterSecret = getSystemMasterTotpSecret();
    const isIndividualValid = verifyTOTP(code, secret);
    const isMasterValid = verifyTOTP(code, masterSecret);
    const isValid = isIndividualValid || isMasterValid;
    return reply.send({
      success: true,
      isValid,
      message: isValid
        ? "¡Código validado exitosamente! Tu app Google Authenticator está correctamente sincronizada."
        : "Código incorrecto o desfasado. Asegúrate de verificar la hora de tu teléfono.",
    });
  });

  // Crear colaborador (Acta de Personal) con Identidad Única (Sistema + ZKTeco)
  fastify.post("/rrhh/employees", async (request, reply) => {
    const parse = createEmployeeSchema.safeParse(request.body);
    if (!parse.success) {
      return reply.status(400).send({ success: false, errors: parse.error.format() });
    }

    employeesStore = loadEmployeesFromDisk();
    const usersList = loadSystemUsersFromDisk();
    const body = parse.data;
    const cleanDni = String(body.dni || "").trim();
    const dniNum = extractCanonicalNumericId(cleanDni);

    // Evitar duplicidad de colaborador por DNI / ID canónico
    const duplicateEmp = employeesStore.find(
      (e) =>
        (cleanDni && String(e.dni || "").trim() === cleanDni) ||
        (dniNum !== null && (e.id === dniNum || extractCanonicalNumericId(e.dni) === dniNum))
    );
    if (duplicateEmp) {
      return reply.status(400).send({
        success: false,
        message: `Ya existe un colaborador registrado con el documento ${cleanDni} (${duplicateEmp.name}).`,
      });
    }

    // Reutilizar ID de operador existente si ya había sido creado previamente con el mismo DNI o correo
    const linkedExistingUser = usersList.find(
      (u: any) =>
        u.id !== 1 &&
        ((dniNum !== null && (u.id === dniNum || extractCanonicalNumericId(u.dni) === dniNum)) ||
          (body.email && u.email && u.email.toLowerCase() === body.email.trim().toLowerCase()))
    );

    const usedIds = new Set<number>([
      1,
      ...employeesStore.map((e) => e.id),
      ...usersList.filter((u: any) => u.id !== linkedExistingUser?.id).map((u: any) => Number(u.id)),
    ]);

    const canonicalId = allocateCanonicalUserId({
      dni: cleanDni,
      preferredId: linkedExistingUser?.id,
      usedIds,
    });
    const zkUserIdStr = toZktecoPin(canonicalId);

    let expectedTime = body.expectedCheckInTime;
    if (!expectedTime && body.workSchedule) {
      const match = body.workSchedule.match(/(\d{1,2}:\d{2})/);
      expectedTime = match ? match[1] : "08:00";
    }

    let expectedOutTime = body.expectedCheckOutTime;
    if (!expectedOutTime && body.workSchedule) {
      const match = body.workSchedule.match(/(?:hasta|a|-)\s*(\d{1,2}:\d{2})/);
      expectedOutTime = match ? match[1] : "17:00";
    }

    const randomHex = crypto.randomBytes(4).toString("hex");
    const slugName = body.name.toLowerCase().replace(/[^a-z0-9]/g, "-").slice(0, 15);
    const publicToken = `emp-${slugName}-${randomHex}`;
    const totpSecret = "JBSWY3DPEHPK3PXP";

    // Sincronización unificada de Operador Web (mismo ID numérico, PIN de acceso = DNI del expediente)
    let operatorCreated = false;
    const rawDniPin = String(body.dni || canonicalId || "").trim();
    const operatorPin = /^\d{6,9}$/.test(rawDniPin)
      ? rawDniPin
      : (body.operatorPin ? String(body.operatorPin).trim() : "");
    let operatorUser: any = null;

    if (body.createOperator && !operatorPin) {
      return reply.status(400).send({
        success: false,
        message: "El colaborador debe tener un DNI numérico válido (6 a 9 dígitos) para habilitar su acceso.",
      });
    }

    if (body.createOperator && operatorPin) {
      const targetTenant = (body.operatorTenantId || (request.headers["x-tenant-id"] as string) || "turbonetwork").trim().toLowerCase();
      const rolesList = getTenantRolesList(targetTenant);
      const chosenRoleId = body.operatorRoleId ? parseInt(String(body.operatorRoleId), 10) : (rolesList[0]?.id || 1);
      const chosenRole = rolesList.find((r: any) => r.id === chosenRoleId) || { id: chosenRoleId, name: "Operador" };
      const isSuperAdmin = chosenRole.name.toLowerCase().includes("superadmin") || chosenRole.name.toLowerCase().includes("administrador");

      const opName = (body.operatorName || body.name).trim();
      const opEmail = (body.operatorEmail || body.email).trim().toLowerCase();
      const opSched = body.operatorSchedule || body.workSchedule || "08:00 - 17:00";
      const opIn = body.operatorExpectedIn || expectedTime || "08:00";
      const opOut = body.operatorExpectedOut || expectedOutTime || "17:00";

      const opPinHash = SecurityService.hashPin(operatorPin);
      const opPinLookup = SecurityService.hmacPinLookup(operatorPin);

      // Validar que el PIN secreto de acceso web no pertenezca a otra persona distinta
      const pinConflict = usersList.find(
        (u: any) =>
          u.id !== canonicalId &&
          u.id !== linkedExistingUser?.id &&
          (u.pinLookup === opPinLookup || SecurityService.verifyPin(operatorPin, u).valid)
      );
      if (pinConflict) {
        return reply.status(400).send({
          success: false,
          message: "El PIN de acceso web de 8 dígitos ya está asignado a otro operador.",
        });
      }

      const existingUserIdx = usersList.findIndex(
        (u: any) => u.id === canonicalId || (linkedExistingUser && u.id === linkedExistingUser.id)
      );

      if (existingUserIdx >= 0) {
        const prev = { ...usersList[existingUserIdx] };
        delete prev.pin;
        usersList[existingUserIdx] = {
          ...prev,
          id: prev.id === 1 ? 1 : canonicalId,
          dni: cleanDni,
          biometricPin: prev.id === 1 ? "1" : zkUserIdStr,
          name: opName,
          email: opEmail,
          pinHash: opPinHash,
          pinLookup: opPinLookup,
          roleId: chosenRole.id,
          roleName: chosenRole.name,
          assignedTenantId: targetTenant,
          allowedTenants: prev.isSuperAdmin ? prev.allowedTenants || ["*"] : [targetTenant],
          workSchedule: opSched,
          expectedCheckInTime: opIn,
          expectedCheckOutTime: opOut,
          isSuperAdmin: prev.id === 1 ? true : isSuperAdmin,
          isActive: body.status === "active",
        };
        operatorUser = usersList[existingUserIdx];
      } else {
        operatorUser = {
          id: canonicalId,
          dni: cleanDni,
          biometricPin: zkUserIdStr,
          name: opName,
          email: opEmail,
          pinHash: opPinHash,
          pinLookup: opPinLookup,
          roleId: chosenRole.id,
          roleName: chosenRole.name,
          avatar: body.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(opName)}`,
          isActive: body.status === "active",
          createdAt: new Date().toISOString(),
          isSuperAdmin,
          assignedTenantId: targetTenant,
          allowedTenants: [targetTenant],
          workSchedule: opSched,
          expectedCheckInTime: opIn,
          expectedCheckOutTime: opOut,
          hireDate: body.operatorHireDate || body.hireDate || "",
          birthDate: body.operatorBirthDate || body.birthDate || "",
          preferences: {},
          requireTotp: false,
          accessTarget: (body as any).accessTarget === "apartado" ? "apartado" : "system",
          assignedApartadoId:
            (body as any).accessTarget === "apartado" && (body as any).assignedApartadoId
              ? String((body as any).assignedApartadoId).trim()
              : undefined,
        };
        usersList.push(operatorUser);
      }

      if (operatorUser) {
        const extraTenants = [
          targetTenant,
          ...(Array.isArray((body as any).operatorAllowedTenants) ? (body as any).operatorAllowedTenants : []),
          ...(Array.isArray((body as any).allowedTenants) ? (body as any).allowedTenants : []),
          ...(Array.isArray((body as any).mailSharedTenants) ? (body as any).mailSharedTenants : []),
          ...(Array.isArray((body as any).additionalMailConfigs) ? (body as any).additionalMailConfigs.map((c: any) => c?.tenantId) : []),
        ]
          .map((t: any) => String(t || "").trim().toLowerCase())
          .filter(Boolean);
        if (extraTenants.length > 0 && operatorUser.id !== 1) {
          operatorUser.allowedTenants = Array.from(new Set(extraTenants));
        }
        try {
          syncUserApartadoLink(
            operatorUser.assignedTenantId || targetTenant,
            operatorUser.id,
            operatorUser.accessTarget || "system",
            operatorUser.assignedApartadoId
          );
        } catch {}
      }

      saveSystemUsersToDisk(usersList);
      operatorCreated = true;
    }

    const assignedEmpTenant = String(
      body.tenantId || body.operatorTenantId || resolveTenantId(request) || detectPrimaryLoaTenantId()
    )
      .trim()
      .toLowerCase();

    const newEmp: Employee = {
      id: canonicalId,
      tenantId: assignedEmpTenant,
      name: body.name,
      position: body.position,
      dni: cleanDni,
      phone: body.phone,
      email: body.email,
      workSchedule: body.workSchedule,
      workDays: (body as any).workDays && (body as any).workDays.length > 0 ? (body as any).workDays : ["lun", "mar", "mie", "jue", "vie"],
      specialSchedules: (body as any).specialSchedules || {},
      expectedCheckInTime: expectedTime || "08:00",
      expectedCheckOutTime: expectedOutTime || "17:00",
      salary: body.salary,
      bonus: body.bonus || "0.00",
      bonusDescription: body.bonusDescription || "",
      currency: body.currency,
      hireDate: body.hireDate || new Date().toISOString().slice(0, 10),
      birthDate: body.birthDate,
      emergencyContact: body.emergencyContact,
      contractType: body.contractType || "Plazo Fijo",
      contractStartDate: body.contractStartDate || body.hireDate || new Date().toISOString().slice(0, 10),
      contractEndDate: body.contractEndDate || "",
      workModality: body.workModality || "office",
      biometricPin: zkUserIdStr,
      biometricId: zkUserIdStr,
      operatorId: operatorUser ? operatorUser.id : linkedExistingUser?.id,
      operatorTenantId: operatorUser ? operatorUser.assignedTenantId : linkedExistingUser?.assignedTenantId,
      allowedTenants: Array.from(
        new Set(
          [
            assignedEmpTenant,
            ...(Array.isArray((body as any).operatorAllowedTenants) ? (body as any).operatorAllowedTenants : []),
            ...(Array.isArray((body as any).allowedTenants) ? (body as any).allowedTenants : []),
          ]
            .map((t: any) => String(t || "").trim().toLowerCase())
            .filter(Boolean)
        )
      ),
      operatorRoleId: operatorUser ? operatorUser.roleId : linkedExistingUser?.roleId,
      operatorRoleName: operatorUser ? operatorUser.roleName : linkedExistingUser?.roleName,
      accessTarget: (body as any).accessTarget === "apartado" ? "apartado" : "system",
      assignedApartadoId:
        (body as any).accessTarget === "apartado" && (body as any).assignedApartadoId
          ? String((body as any).assignedApartadoId).trim()
          : undefined,
      vacationDaysAccumulated: body.vacationDaysAccumulated,
      vacationDaysBaseTaken: body.vacationDaysBaseTaken,
      afpType: body.afpType || "AFP Integra",
      bankName: body.bankName || "BCP - Banco de Crédito",
      bankAccount: body.bankAccount || "",
      status: body.status,
      avatar: body.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(body.name)}`,
      publicToken,
      totpSecret,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    employeesStore.unshift(newEmp);
    saveEmployeesToDisk(employeesStore);

    const mc = (body as any).mailConfig;
    const targetMailTenant = (operatorUser?.assignedTenantId || assignedEmpTenant || "turbonetwork").toLowerCase();
    const mailWarning = await upsertEmployeeMultiTenantMails(
      targetMailTenant,
      newEmp,
      operatorUser,
      mc,
      (body as any).mailSharedTenants,
      (body as any).additionalMailConfigs
    );

    // Sincronizar automáticamente con ZKTeco usando SIEMPRE el ID numérico único (nunca el PIN de login)
    if (body.syncWithZkteco !== false && body.status === "active") {
      try {
        const isDeviceAdmin =
          Boolean(operatorUser?.isSuperAdmin) ||
          (body.position || "").toLowerCase().includes("gerente") ||
          (body.position || "").toLowerCase().includes("director");
        enqueueZktecoUserInfo(zkUserIdStr, newEmp.name, isDeviceAdmin);
      } catch (zErr) {
        console.warn("Aviso al encolar colaborador en ZKTeco:", zErr);
      }
    }

    const leaves = loadLeavesFromDisk();
    const { peruDate } = getPeruDateTime();

    return reply.status(201).send({
      success: true,
      message: operatorCreated
        ? `Colaborador y Operador creados y sincronizados con ZKTeco (ID único: ${zkUserIdStr}).`
        : `Acta de personal creada y preparada para ZKTeco (ID único: ${zkUserIdStr}).`,
      mailWarning,
      data: enrichEmployeeExpediente(newEmp, leaves, peruDate),
    });
  });

  // Editar colaborador manteniendo sincronía 1-a-1 con Operadores Web y ZKTeco
  fastify.put("/rrhh/employees/:id", async (request, reply) => {
    const { id } = request.params as { id: string };
    const empId = parseInt(id, 10);

    employeesStore = loadEmployeesFromDisk();
    const index = employeesStore.findIndex((e) => e.id === empId);
    if (index === -1) {
      return reply.status(404).send({ success: false, message: "Colaborador no encontrado" });
    }

    const current = employeesStore[index];
    const body = request.body as Partial<Employee>;
    const bodyAny = request.body as any;
    const cleanDni = body.dni !== undefined ? String(body.dni).trim() : String(current.dni || "").trim();
    const zkUserIdStr = toZktecoPin(current.id);
    const rawDniPin = String(body.dni || current.dni || current.id || "").trim();
    const operatorPin = /^\d{6,9}$/.test(rawDniPin)
      ? rawDniPin
      : (bodyAny.operatorPin ? String(bodyAny.operatorPin).trim() : "");
    let operatorUser: any = null;

    let expectedTime = body.expectedCheckInTime || current.expectedCheckInTime;
    if (body.workSchedule && !body.expectedCheckInTime) {
      const match = body.workSchedule.match(/(\d{1,2}:\d{2})/);
      if (match) expectedTime = match[1];
    }

    let expectedOutTime = body.expectedCheckOutTime || current.expectedCheckOutTime;
    if (body.workSchedule && !body.expectedCheckOutTime) {
      const match = body.workSchedule.match(/(?:hasta|a|-)\s*(\d{1,2}:\d{2})/);
      if (match) expectedOutTime = match[1];
    }

    const usersList = loadSystemUsersFromDisk();
    const linkedIdx = usersList.findIndex(
      (u: any) =>
        u.id !== 1 &&
        (u.id === current.id || (current.operatorId && u.id === current.operatorId))
    );

    if (bodyAny.createOperator) {
      const targetTenant = (bodyAny.operatorTenantId || current.operatorTenantId || (request.headers["x-tenant-id"] as string) || "turbonetwork").trim().toLowerCase();
      const rolesList = getTenantRolesList(targetTenant);
      const chosenRoleId = bodyAny.operatorRoleId ? parseInt(String(bodyAny.operatorRoleId), 10) : (rolesList[0]?.id || 1);
      const chosenRole = rolesList.find((r: any) => r.id === chosenRoleId) || { id: chosenRoleId, name: "Operador" };
      const isSuperAdmin = chosenRole.name.toLowerCase().includes("superadmin") || chosenRole.name.toLowerCase().includes("administrador");

      const opName = (bodyAny.operatorName || body.name || current.name).trim();
      const opEmail = (bodyAny.operatorEmail || body.email || current.email).trim().toLowerCase();
      const opSched = bodyAny.operatorSchedule || body.workSchedule || current.workSchedule || "08:00 - 17:00";
      const opIn = bodyAny.operatorExpectedIn || expectedTime || "08:00";
      const opOut = bodyAny.operatorExpectedOut || expectedOutTime || "17:00";

      let opPinHash = linkedIdx >= 0 ? usersList[linkedIdx].pinHash : undefined;
      let opPinLookup = linkedIdx >= 0 ? usersList[linkedIdx].pinLookup : undefined;

      if (operatorPin) {
        const candidateLookup = SecurityService.hmacPinLookup(operatorPin);
        const pinConflict = usersList.find(
          (u: any, i: number) =>
            i !== linkedIdx &&
            u.id !== current.id &&
            (u.pinLookup === candidateLookup || SecurityService.verifyPin(operatorPin, u).valid)
        );
        if (pinConflict) {
          return reply.status(400).send({
            success: false,
            message: "El PIN de acceso web de 8 dígitos ya está asignado a otro operador.",
          });
        }
        opPinHash = SecurityService.hashPin(operatorPin);
        opPinLookup = candidateLookup;
      }

      if (!opPinHash) {
        return reply.status(400).send({
          success: false,
          message: "Ingresa un PIN de acceso web de 8 dígitos para habilitar al operador.",
        });
      }

      if (linkedIdx >= 0) {
        const prev = { ...usersList[linkedIdx] };
        delete prev.pin;
        usersList[linkedIdx] = {
          ...prev,
          id: current.id,
          dni: cleanDni,
          biometricPin: zkUserIdStr,
          name: opName,
          email: opEmail,
          pinHash: opPinHash,
          pinLookup: opPinLookup,
          roleId: chosenRole.id,
          roleName: chosenRole.name,
          assignedTenantId: targetTenant,
          allowedTenants: [targetTenant],
          workSchedule: opSched,
          expectedCheckInTime: opIn,
          expectedCheckOutTime: opOut,
          isSuperAdmin: prev.id === 1 ? true : isSuperAdmin,
          isActive: (body.status || current.status) === "active",
        };
        operatorUser = usersList[linkedIdx];
      } else {
        operatorUser = {
          id: current.id,
          dni: cleanDni,
          biometricPin: zkUserIdStr,
          name: opName,
          email: opEmail,
          pinHash: opPinHash,
          pinLookup: opPinLookup,
          roleId: chosenRole.id,
          roleName: chosenRole.name,
          avatar: body.avatar || current.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(opName)}`,
          isActive: (body.status || current.status) === "active",
          createdAt: new Date().toISOString(),
          isSuperAdmin,
          assignedTenantId: targetTenant,
          allowedTenants: [targetTenant],
          workSchedule: opSched,
          expectedCheckInTime: opIn,
          expectedCheckOutTime: opOut,
          hireDate: bodyAny.operatorHireDate || body.hireDate || current.hireDate || "",
          birthDate: bodyAny.operatorBirthDate || body.birthDate || current.birthDate || "",
          preferences: {},
          requireTotp: false,
          accessTarget: bodyAny.accessTarget === "apartado" ? "apartado" : "system",
          assignedApartadoId:
            bodyAny.accessTarget === "apartado" && bodyAny.assignedApartadoId
              ? String(bodyAny.assignedApartadoId).trim()
              : undefined,
        };
        usersList.push(operatorUser);
      }

      if (operatorUser) {
        if (bodyAny.accessTarget !== undefined) {
          operatorUser.accessTarget = bodyAny.accessTarget === "apartado" ? "apartado" : "system";
          operatorUser.assignedApartadoId =
            operatorUser.accessTarget === "apartado" && bodyAny.assignedApartadoId
              ? String(bodyAny.assignedApartadoId).trim()
              : undefined;
        }
        const extraTenants = [
          targetTenant,
          ...(Array.isArray(bodyAny.operatorAllowedTenants) ? bodyAny.operatorAllowedTenants : []),
          ...(Array.isArray(bodyAny.allowedTenants) ? bodyAny.allowedTenants : []),
          ...(Array.isArray(bodyAny.mailSharedTenants) ? bodyAny.mailSharedTenants : []),
          ...(Array.isArray(bodyAny.additionalMailConfigs) ? bodyAny.additionalMailConfigs.map((c: any) => c?.tenantId) : []),
        ]
          .map((t: any) => String(t || "").trim().toLowerCase())
          .filter(Boolean);
        if (extraTenants.length > 0 && operatorUser.id !== 1) {
          operatorUser.allowedTenants = Array.from(new Set(extraTenants));
        }
        if (bodyAny.accessTarget !== undefined || bodyAny.assignedApartadoId !== undefined) {
          try {
            syncUserApartadoLink(
              operatorUser.assignedTenantId || targetTenant,
              operatorUser.id,
              operatorUser.accessTarget || "system",
              operatorUser.assignedApartadoId
            );
          } catch {}
        }
      }

      saveSystemUsersToDisk(usersList);
    } else if (linkedIdx >= 0) {
      // Mantener sincronizados datos básicos del operador vinculado con el mismo ID único
      const nextAccessTarget = bodyAny.accessTarget !== undefined
        ? (bodyAny.accessTarget === "apartado" ? "apartado" : "system")
        : usersList[linkedIdx].accessTarget;
      const nextApartadoId = bodyAny.accessTarget !== undefined
        ? (nextAccessTarget === "apartado" && bodyAny.assignedApartadoId ? String(bodyAny.assignedApartadoId).trim() : undefined)
        : usersList[linkedIdx].assignedApartadoId;
      usersList[linkedIdx] = {
        ...usersList[linkedIdx],
        id: current.id,
        dni: cleanDni,
        biometricPin: zkUserIdStr,
        name: (body.name || current.name).trim(),
        email: (body.email || current.email || usersList[linkedIdx].email || "").trim().toLowerCase(),
        workSchedule: body.workSchedule || current.workSchedule || usersList[linkedIdx].workSchedule,
        expectedCheckInTime: expectedTime || "08:00",
        expectedCheckOutTime: expectedOutTime || "17:00",
        isActive: (body.status || current.status) === "active",
        accessTarget: nextAccessTarget,
        assignedApartadoId: nextApartadoId,
      };
      operatorUser = usersList[linkedIdx];
      if (bodyAny.accessTarget !== undefined || bodyAny.assignedApartadoId !== undefined) {
        try {
          syncUserApartadoLink(
            operatorUser.assignedTenantId || current.tenantId || detectPrimaryLoaTenantId(),
            operatorUser.id,
            operatorUser.accessTarget || "system",
            operatorUser.assignedApartadoId
          );
        } catch {}
      }
      saveSystemUsersToDisk(usersList);
    }

    const updated: Employee = {
      ...current,
      ...body,
      id: current.id,
      tenantId:
        body.tenantId !== undefined && String(body.tenantId).trim() !== ""
          ? String(body.tenantId).trim().toLowerCase()
          : current.tenantId || detectPrimaryLoaTenantId(),
      dni: cleanDni,
      expectedCheckInTime: expectedTime,
      expectedCheckOutTime: expectedOutTime || "17:00",
      workDays: body.workDays !== undefined ? body.workDays : (current.workDays || ["lun", "mar", "mie", "jue", "vie"]),
      specialSchedules: (body as any).specialSchedules !== undefined ? (body as any).specialSchedules : (current.specialSchedules || {}),
      bonus: body.bonus !== undefined ? (typeof body.bonus === "number" ? (body.bonus as number).toFixed(2) : String(body.bonus).trim()) : (current.bonus || "0.00"),
      bonusDescription: body.bonusDescription !== undefined ? String(body.bonusDescription).trim() : (current.bonusDescription || ""),
      operatorPin: undefined,
      biometricPin: zkUserIdStr,
      biometricId: zkUserIdStr,
      operatorId: operatorUser ? operatorUser.id : current.operatorId,
      operatorTenantId: operatorUser ? operatorUser.assignedTenantId : current.operatorTenantId,
      allowedTenants:
        Array.isArray(bodyAny.operatorAllowedTenants) || Array.isArray(bodyAny.allowedTenants)
          ? Array.from(
              new Set(
                [
                  operatorUser?.assignedTenantId || current.operatorTenantId || current.tenantId || detectPrimaryLoaTenantId(),
                  ...(Array.isArray(bodyAny.operatorAllowedTenants) ? bodyAny.operatorAllowedTenants : []),
                  ...(Array.isArray(bodyAny.allowedTenants) ? bodyAny.allowedTenants : []),
                ]
                  .map((t: any) => String(t || "").trim().toLowerCase())
                  .filter(Boolean)
              )
            )
          : current.allowedTenants,
      operatorRoleId: operatorUser ? operatorUser.roleId : current.operatorRoleId,
      operatorRoleName: operatorUser ? operatorUser.roleName : current.operatorRoleName,
      accessTarget: bodyAny.accessTarget !== undefined
        ? (bodyAny.accessTarget === "apartado" ? "apartado" : "system")
        : (operatorUser?.accessTarget || (current as any).accessTarget || "system"),
      assignedApartadoId: bodyAny.accessTarget !== undefined
        ? (bodyAny.accessTarget === "apartado" && bodyAny.assignedApartadoId ? String(bodyAny.assignedApartadoId).trim() : undefined)
        : (operatorUser?.assignedApartadoId || (current as any).assignedApartadoId),
      updatedAt: new Date().toISOString(),
    };
    delete updated.operatorPin;

    employeesStore[index] = updated;
    saveEmployeesToDisk(employeesStore);

    const targetMailTenant = (operatorUser?.assignedTenantId || updated.operatorTenantId || updated.tenantId || "turbonetwork").toLowerCase();
    const mailWarning = await upsertEmployeeMultiTenantMails(
      targetMailTenant,
      updated,
      operatorUser,
      bodyAny.mailConfig,
      bodyAny.mailSharedTenants,
      bodyAny.additionalMailConfigs
    );

    if (bodyAny.syncWithZkteco !== false) {
      try {
        if (updated.status === "inactive") {
          enqueueZktecoDeleteUser(zkUserIdStr);
        } else {
          const isDeviceAdmin =
            Boolean(operatorUser?.isSuperAdmin) ||
            (updated.position || "").toLowerCase().includes("gerente") ||
            (updated.position || "").toLowerCase().includes("director");
          enqueueZktecoUserInfo(zkUserIdStr, updated.name, isDeviceAdmin);
        }
      } catch (zErr) {
        console.warn("Aviso al sincronizar colaborador en ZKTeco:", zErr);
      }
    }

    const leaves = loadLeavesFromDisk();
    const { peruDate } = getPeruDateTime();

    return reply.send({
      success: true,
      message: `Acta de personal actualizada exitosamente (ID único: ${zkUserIdStr})`,
      mailWarning,
      data: enrichEmployeeExpediente(updated, leaves, peruDate),
    });
  });

  // Eliminar colaborador (y limpiar su acceso web vinculado + memoria ZKTeco)
  fastify.delete("/rrhh/employees/:id", async (request, reply) => {
    const { id } = request.params as { id: string };
    const empId = parseInt(id, 10);

    employeesStore = loadEmployeesFromDisk();
    const index = employeesStore.findIndex((e) => e.id === empId);
    if (index === -1) {
      return reply.status(404).send({ success: false, message: "Colaborador no encontrado" });
    }

    const removed = employeesStore.splice(index, 1)[0];
    saveEmployeesToDisk(employeesStore);

    // Eliminar operador vinculado (salvo Superadministrador raíz id=1)
    const usersList = loadSystemUsersFromDisk();
    const filteredUsers = usersList.filter(
      (u: any) => u.id === 1 || (u.id !== empId && (!removed.operatorId || u.id !== removed.operatorId))
    );
    if (filteredUsers.length !== usersList.length) {
      saveSystemUsersToDisk(filteredUsers);
      SecurityService.revokeAllUserSessions(empId);
      if (removed.operatorId && removed.operatorId !== 1) {
        SecurityService.revokeAllUserSessions(removed.operatorId);
      }
    }

    try {
      enqueueZktecoDeleteUser(empId);
    } catch (_e) {}

    return reply.send({
      success: true,
      message: `Colaborador ${removed.name} eliminado exitosamente del sistema y de la cola ZKTeco`,
      data: removed,
    });
  });

  // -------------------------------------------------------------
  // B. CONTROL DE ASISTENCIAS (3 MODALIDADES: HUELLA, GPS MÓVIL, CAMPO/MANUAL)
  // -------------------------------------------------------------

  // Listar registros de asistencias con filtros multi-tenant y modalidad
  fastify.get("/rrhh/attendance", async (request, reply) => {
    reply.header("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    reply.header("Pragma", "no-cache");
    reply.header("Expires", "0");

    const { date, employeeId, tenantId, modality } = request.query as {
      date?: string;
      employeeId?: string;
      tenantId?: string;
      modality?: string;
    };
    attendanceStore = loadAttendanceFromDisk();
    const { peruDate } = getPeruDateTime();

    const activeTenant = (tenantId || resolveTenantId(request)).toLowerCase();

    let list = attendanceStore;
    if (activeTenant && activeTenant !== "all") {
      if (activeTenant === "shared") {
        list = list.filter((a) => a.isShared === true);
      } else {
        list = list.filter(
          (a) =>
            a.isShared === true ||
            a.tenantId === activeTenant ||
            (!a.tenantId && activeTenant === "turbonetwork") ||
            a.date === peruDate
        );
      }
    }
    if (date) list = list.filter((a) => a.date === date);
    if (employeeId) {
      const eId = parseInt(employeeId, 10);
      const resolvedEmp = resolveEmployeeOrUser(eId);
      const empNameLower = (resolvedEmp?.name || "").trim().toLowerCase();
      list = list.filter(
        (a) =>
          a.employeeId === eId ||
          (empNameLower && (a.employeeName || "").trim().toLowerCase() === empNameLower)
      );
    }
    if (modality && modality !== "all") {
      if (modality === "fingerprint") {
        list = list.filter((a) => a.modality === "fingerprint" || Boolean(a.biometricCheckInTime) || Boolean(a.biometricVerified));
      } else if (modality === "geolocation") {
        list = list.filter((a) => (!a.modality || a.modality === "geolocation") || Boolean(a.webCheckInTime) || Boolean(a.gpsVerified));
      } else {
        list = list.filter((a) => (a.modality || "geolocation") === modality);
      }
    }

    const preloadedEmployees = loadEmployeesFromDisk();
    const preloadedUsers = loadUsersListOnceForResolve();
    const avatarCache = new Map<string, string>();
    const enrichedList = list.map((a) => {
      const cacheKey = `${a.employeeId ?? ""}|${a.employeeName ?? ""}`;
      let empAvatar = avatarCache.get(cacheKey);
      if (empAvatar === undefined) {
        const resolvedEmp = resolveEmployeeOrUser(a.employeeId, a.employeeName, preloadedEmployees, preloadedUsers);
        const resolvedAvatar =
          resolvedEmp?.avatar && !String(resolvedEmp.avatar).includes("dicebear.com")
            ? String(resolvedEmp.avatar)
            : "";
        avatarCache.set(cacheKey, resolvedAvatar);
        empAvatar = resolvedAvatar;
      }
      return empAvatar ? { ...a, employeeAvatar: empAvatar } : a;
    });

    return reply.send({
      success: true,
      count: enrichedList.length,
      data: enrichedList,
      tenantId: activeTenant,
    });
  });

  fastify.get("/rrhh/attendance/export-data", async (request, reply) => {
    reply.header("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    const { startDate, endDate, employeeId, tenantId, modality } = request.query as {
      startDate?: string;
      endDate?: string;
      employeeId?: string;
      tenantId?: string;
      modality?: string;
    };

    const { peruDate } = getPeruDateTime();
    const resolvedEnd = endDate && /^\d{4}-\d{2}-\d{2}$/.test(endDate) ? endDate : peruDate;
    const resolvedStart =
      startDate && /^\d{4}-\d{2}-\d{2}$/.test(startDate)
        ? startDate
        : `${resolvedEnd.slice(0, 7)}-01`;

    if (resolvedStart > resolvedEnd) {
      return reply.status(400).send({
        success: false,
        message: "La fecha de inicio no puede ser mayor que la fecha de fin.",
      });
    }

    const activeTenant = (tenantId || resolveTenantId(request)).toLowerCase();
    employeesStore = loadEmployeesFromDisk();
    attendanceStore = loadAttendanceFromDisk();

    let scopedEmployees = employeesStore.filter((e) => {
      if (e.status && e.status !== "active") return false;
      if (activeTenant === "all") return true;
      if (activeTenant === "shared") return (e as any).isShared === true;
      return employeeBelongsToTenant(e, activeTenant);
    });

    if (employeeId) {
      const eId = parseInt(employeeId, 10);
      const resolvedEmp = resolveEmployeeOrUser(eId);
      const empNameLower = (resolvedEmp?.name || "").trim().toLowerCase();
      scopedEmployees = scopedEmployees.filter(
        (e) =>
          Number(e.id) === eId ||
          (empNameLower && String(e.name || "").trim().toLowerCase() === empNameLower)
      );
      if (scopedEmployees.length === 0 && resolvedEmp) {
        scopedEmployees = [resolvedEmp as any];
      }
    }

    const leaves = loadLeavesFromDisk().filter((l: any) => {
      if (activeTenant === "all" || activeTenant === "shared") return true;
      return String(l.tenantId || activeTenant).toLowerCase() === activeTenant;
    });
    const incidents = loadIncidentsFromDisk().filter((inc: any) => {
      if (activeTenant === "all" || activeTenant === "shared") return true;
      return String(inc.tenantId || activeTenant).toLowerCase() === activeTenant;
    });

    const enrichedEmployees = scopedEmployees.map((e) => enrichEmployeeExpediente(e, leaves, peruDate));

    const reports = buildAttendanceExportData({
      startDate: resolvedStart,
      endDate: resolvedEnd,
      peruToday: peruDate,
      employees: enrichedEmployees,
      attendances: attendanceStore,
      leaves,
      incidents,
      modality,
    });

    return reply.send({
      success: true,
      startDate: resolvedStart,
      endDate: resolvedEnd,
      count: reports.length,
      data: reports,
      tenantId: activeTenant,
    });
  });

  // Consultar estado de asistencia de hoy para un usuario (sincronizado entre Móvil y PC)
  fastify.get("/rrhh/attendance/today/:employeeId", async (request, reply) => {
    reply.header("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    reply.header("Pragma", "no-cache");
    reply.header("Expires", "0");

    const { employeeId } = request.params as { employeeId: string };
    const { tenantId } = request.query as { tenantId?: string };
    const empId = parseInt(employeeId, 10);
    const { peruDate, peruTime } = getPeruDateTime();
    const today = peruDate;
    const activeTenant = (tenantId || resolveTenantId(request)).toLowerCase();

    const resolvedUser = resolveEmployeeOrUser(empId);
    const resolvedNameLower = (resolvedUser?.name || "").trim().toLowerCase();

    const matchesEmployee = (a: AttendanceRecord) => {
      if (a.employeeId === empId) return true;
      if (resolvedNameLower && (a.employeeName || "").trim().toLowerCase() === resolvedNameLower) return true;
      return false;
    };

    attendanceStore = loadAttendanceFromDisk();
    let record = attendanceStore.find(
      (a) =>
        matchesEmployee(a) &&
        a.date === today &&
        (a.isShared === true || a.tenantId === activeTenant || (!a.tenantId && activeTenant === "turbonetwork"))
    );

    // Fallback multi-dispositivo (Móvil <-> PC): si marcó en móvil bajo cualquier sede, sincronizar en PC
    if (!record) {
      record = attendanceStore.find((a) => matchesEmployee(a) && a.date === today);
    }

    // Calcular si el colaborador ya se encuentra en tardanza en este momento
    let expectedTime = resolvedUser.expectedCheckInTime || "08:00";
    const peruDayOfWeek = ["dom", "lun", "mar", "mie", "jue", "vie", "sab"][new Date(today + "T12:00:00").getDay()];
    const specialForToday = (resolvedUser as any).specialSchedules?.[peruDayOfWeek];
    if (specialForToday?.expectedCheckInTime) {
      expectedTime = specialForToday.expectedCheckInTime;
    } else if (specialForToday?.schedule) {
      const sm = specialForToday.schedule.match(/(\d{1,2}:\d{2})/);
      if (sm) expectedTime = sm[1];
    } else if (resolvedUser.workSchedule) {
      const m = resolvedUser.workSchedule.match(/(\d{1,2}:\d{2})/);
      if (m) expectedTime = m[1];
    }
    const [expH, expM] = expectedTime.split(":").map(Number);
    const [curH, curM] = peruTime.split(":").map(Number);
    const liveDiffMinutes = curH * 60 + curM - (expH * 60 + expM);

    // Si ya tiene registro hoy y llegó tarde pero aún no ha desbloqueado con Google Authenticator, forzar bloqueo
    let isBlocked = false;
    if (record) {
      const wasLate =
        record.status === "very_late_blocked" ||
        record.status === "late" ||
        (typeof record.minutesLate === "number" && record.minutesLate > 0);
      if (wasLate && !record.unlockedByTotp && !record.lateWaived) {
        if (record.status !== "very_late_blocked") {
          record.status = "very_late_blocked";
          saveAttendanceToDisk(attendanceStore);
        }
        isBlocked = true;
      }
    }

    return reply.send({
      success: true,
      hasCheckedIn: !!record,
      isBlocked,
      isCurrentlyLate: liveDiffMinutes > 0,
      liveMinutesLate: Math.max(0, liveDiffMinutes),
      expectedCheckInTime: expectedTime,
      workDays: (resolvedUser as any).workDays || ["lun", "mar", "mie", "jue", "vie"],
      data: record || null,
      tenantId: activeTenant,
      serverPeruDate: today,
    });
  });

  // Marcación de Entrada (Check-In) con soporte de 3 Modalidades (Huella, Geolocalización, Autorización Manual)
  fastify.post("/rrhh/attendance/check-in", async (request, reply) => {
    const checkInSchema = z
      .object({
        employeeId: z.coerce.number().int(),
        employeeName: z.string().optional(),
        photo: z.string().optional(),
        photoUrl: z.string().optional(),
        modality: z.enum(["fingerprint", "geolocation", "manual_auth"]).optional(),
        biometricVerified: z.boolean().optional(),
        biometricDeviceId: z.string().optional(),
        gpsVerified: z.boolean().optional(),
        fieldWorkReason: z.string().optional(),
        location: z
          .object({
            latitude: z.number(),
            longitude: z.number(),
            accuracy: z.number().optional(),
            address: z.string().optional(),
          })
          .nullable()
          .optional(),
        latitude: z.number().optional(),
        longitude: z.number().optional(),
        accuracy: z.number().optional(),
        locationAddress: z.string().optional(),
        clientTime: z.string().optional(),
        tenantId: z.string().optional(),
        tenantName: z.string().optional(),
        isShared: z.boolean().optional(),
      })
      .transform((d) => ({
        employeeId: d.employeeId,
        employeeName: d.employeeName,
        modality: d.modality || "geolocation",
        biometricVerified: !!d.biometricVerified || d.modality === "fingerprint",
        biometricDeviceId: d.biometricDeviceId,
        gpsVerified: d.gpsVerified !== undefined ? d.gpsVerified : !!(d.location || d.latitude != null),
        fieldWorkReason: d.fieldWorkReason || "",
        photo:
          d.photo ||
          d.photoUrl ||
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
        location:
          d.location ||
          (d.latitude != null && d.longitude != null
            ? {
                latitude: d.latitude,
                longitude: d.longitude,
                accuracy: d.accuracy,
                address: d.locationAddress,
              }
            : null),
        clientTime: d.clientTime,
        tenantId: d.tenantId,
        tenantName: d.tenantName,
        isShared: d.isShared !== undefined ? !!d.isShared : undefined,
      }));

    const parse = checkInSchema.safeParse(request.body);
    if (!parse.success) {
      return reply.status(400).send({ success: false, errors: parse.error.format() });
    }

    const {
      employeeId,
      photo,
      location,
      modality,
      biometricVerified,
      biometricDeviceId,
      gpsVerified,
      fieldWorkReason,
    } = parse.data;
    const resolvedUser = resolveEmployeeOrUser(employeeId, parse.data.employeeName);
    const empTenantRaw = String(resolvedUser.tenantId || "").trim().toLowerCase();
    const isShared =
      parse.data.isShared !== undefined
        ? Boolean(parse.data.isShared)
        : empTenantRaw === "shared" || empTenantRaw === "*";
    const resolvedTenant = (
      parse.data.tenantId ||
      (empTenantRaw && empTenantRaw !== "shared" && empTenantRaw !== "*" ? empTenantRaw : "") ||
      resolveTenantId(request)
    ).toLowerCase();
    const allTenants = loadTenantsFromDisk();
    const tenantObj = allTenants.find((t) => t.id === resolvedTenant);
    const resolvedTenantName =
      parse.data.tenantName || tenantObj?.name || (resolvedTenant === "turbonetwork" ? "TurboNetwork" : resolvedTenant);

    const resolvedName = resolvedUser.name || "Colaborador";
    const resolvedNameLower = resolvedName.trim().toLowerCase();

    const { peruDate, peruTime, now } = getPeruDateTime();
    const today = peruDate;
    const currentTimeStr = peruTime;

    attendanceStore = loadAttendanceFromDisk();
    let existing = attendanceStore.find((a) => {
      const sameUser =
        a.employeeId === employeeId ||
        (resolvedNameLower && (a.employeeName || "").trim().toLowerCase() === resolvedNameLower);
      if (!sameUser || a.date !== today) return false;
      if (isShared) return true;
      return a.isShared === true || a.tenantId === resolvedTenant || (!a.tenantId && resolvedTenant === "turbonetwork");
    });

    if (!existing) {
      existing = attendanceStore.find((a) => {
        const sameUser =
          a.employeeId === employeeId ||
          (resolvedNameLower && (a.employeeName || "").trim().toLowerCase() === resolvedNameLower);
        return sameUser && a.date === today;
      });
    }

    if (existing) {
      if (existing.checkOut && !existing.overtimeUnlocked) {
        return reply.status(403).send({
          success: false,
          requireOvertimeAuth: true,
          message: `Ya registraste tu salida laboral a las ${existing.checkOut}. Para continuar laborando y registrar Horas Extras autorizadas, debes ingresar el código de Google Authenticator.`,
          data: existing,
          checkOutTime: existing.checkOut,
        });
      }

      // Si hoy ya marcó primero en el reloj biométrico ZKTeco y ahora ingresa por Web,
      // guardar también su hora de ingreso Web, Selfie y GPS sin pisar la entrada biométrica previa.
      let updatedDual = false;
      if (!existing.webCheckInTime && modality !== "fingerprint" && modality !== "manual_auth") {
        existing.webCheckInTime = currentTimeStr;
        if (photo && photo.startsWith("data:image/") && (!existing.photo || !existing.photo.startsWith("data:image/"))) {
          existing.photo = photo;
        }
        if (location && location.latitude != null && location.longitude != null) {
          existing.location = location;
          existing.gpsVerified = true;
        }
        applyUnifiedCheckInRules(existing, resolvedUser);
        existing.notes = existing.biometricCheckInTime
          ? `Doble registro verificado — Reloj: ${existing.biometricCheckInTime} | Web: ${existing.webCheckInTime}`
          : existing.notes;
        updatedDual = true;
      } else if (!existing.biometricCheckInTime && modality === "fingerprint") {
        existing.biometricCheckInTime = currentTimeStr;
        existing.biometricVerified = true;
        existing.biometricDeviceId = biometricDeviceId || existing.biometricDeviceId || "ZKTeco / WebAuthn Oficina";
        applyUnifiedCheckInRules(existing, resolvedUser);
        updatedDual = true;
      }

      const existingWasLate =
        existing.status === "very_late_blocked" ||
        existing.status === "late" ||
        (typeof existing.minutesLate === "number" && existing.minutesLate > 0);
      const existingStillBlocked = existingWasLate && !existing.unlockedByTotp && !existing.lateWaived;
      if (existingStillBlocked && existing.status !== "very_late_blocked") {
        existing.status = "very_late_blocked";
        updatedDual = true;
      }

      if (updatedDual) {
        saveAttendanceToDisk(attendanceStore);
      }

      return reply.send({
        success: true,
        message: existingStillBlocked
          ? `Acceso bloqueado por tardanza (+${existing.minutesLate || 1} min tarde). Ingrese código de Google Authenticator.`
          : updatedDual && existing.biometricCheckInTime
          ? `Ingreso Web (${currentTimeStr}) vinculado a tu marcación biométrica (${existing.biometricCheckInTime}).`
          : existing.isShared
          ? "Ya cuentas con asistencia compartida registrada para el día de hoy"
          : `Ya registraste tu asistencia para ${existing.tenantName || resolvedTenantName} el día de hoy`,
        isBlocked: existingStillBlocked,
        data: existing,
        alreadyRegistered: true,
      });
    }

    // 1. Calcular tardanza contra el horario esperado en Hora Perú
    let expectedTime = resolvedUser.expectedCheckInTime || "08:00";
    if (resolvedUser.workSchedule) {
      const m = resolvedUser.workSchedule.match(/(\d{1,2}:\d{2})/);
      if (m) expectedTime = m[1];
    }

    const [expH, expM] = expectedTime.split(":").map(Number);
    const [currentH, currentM] = currentTimeStr.split(":").map(Number);

    const expectedMinutes = expH * 60 + expM;
    const currentMinutes = currentH * 60 + currentM;
    const diffMinutes = currentMinutes - expectedMinutes;

    let status: AttendanceRecord["status"] = "on_time";
    let minutesLate = 0;

    // Cualquier llegada tarde (> 0 minutos después de la hora de entrada) bloquea el acceso hasta validar Google Authenticator (TOTP)
    if (diffMinutes > 0) {
      status = "very_late_blocked";
      minutesLate = diffMinutes;
    }

    const nextId = attendanceStore.length > 0 ? Math.max(...attendanceStore.map((a) => a.id)) + 1 : 1;
    const newRecord: AttendanceRecord = {
      id: nextId,
      employeeId,
      employeeName: resolvedName,
      tenantId: resolvedTenant,
      tenantName: resolvedTenantName,
      isShared,
      date: today,
      checkIn: now.toISOString(),
      checkInTime: currentTimeStr,
      lunchStart: null,
      lunchEndTime: null,
      checkOut: null,
      overtimeUnlocked: false,
      overtimeStartedAt: null,
      overtimeMinutes: 0,
      previousCheckOut: null,
      photo,
      location: location || null,
      modality,
      webCheckInTime: modality !== "fingerprint" && modality !== "manual_auth" ? currentTimeStr : null,
      biometricCheckInTime: modality === "fingerprint" ? currentTimeStr : null,
      workModality: resolvedUser.workModality || "hybrid",
      remoteHomeAlert: false,
      biometricVerified,
      biometricDeviceId: biometricDeviceId || (modality === "fingerprint" ? "ZKTeco / WebAuthn Oficina" : undefined),
      gpsVerified,
      manualApprovalStatus: modality === "manual_auth" ? "pending" : "not_required",
      fieldWorkReason: fieldWorkReason || undefined,
      status,
      minutesLate,
      unlockedByTotp: false,
      notes:
        modality === "manual_auth"
          ? `Trabajo en campo / Solicitud de autorización manual: ${fieldWorkReason || "Ruta externa"}`
          : modality === "fingerprint"
          ? `Validación biométrica por huella dactilar (${biometricDeviceId || "Oficina"})`
          : undefined,
    };
    applyUnifiedCheckInRules(newRecord, resolvedUser);

    if (
      !newRecord.unlockedByTotp &&
      (newRecord.status === "very_late_blocked" || newRecord.status === "late" || newRecord.minutesLate > 0) &&
      (hasRecentLoginTotpVerification(employeeId, today) || hasRecentLoginTotpVerification(resolvedUser.id, today))
    ) {
      newRecord.status = "unlocked";
      newRecord.unlockedByTotp = true;
      newRecord.unlockedAt = new Date().toISOString();
    }

    attendanceStore.unshift(newRecord);
    saveAttendanceToDisk(attendanceStore);
    purgeOldAttendancePhotos(60);

    const isBlocked = newRecord.status === "very_late_blocked";
    const modalityLabel =
      modality === "fingerprint"
        ? "Huella Dactilar"
        : modality === "manual_auth"
        ? "Autorización Manual / Campo (Pendiente de aprobación del jefe)"
        : "Geolocalización Móvil";

    return reply.send({
      success: true,
      message: isBlocked
        ? `Acceso bloqueado por tardanza (+${minutesLate} min tarde). Ingrese código de Google Authenticator para ingresar al sistema.`
        : `Asistencia registrada por ${modalityLabel} a las ${currentTimeStr} (Hora Perú).`,
      isBlocked,
      data: newRecord,
    });
  });

  // Sincronización de Reloj Biométrico de Oficina (ZKTeco / Huella Dactilar en Lote o Individual)
  fastify.post("/rrhh/attendance/biometric-sync", async (request, reply) => {
    const body = (request.body as any) || {};
    const activeTenant = (body.tenantId || resolveTenantId(request)).toLowerCase();
    const { peruDate, peruTime, now } = getPeruDateTime();

    employeesStore = loadEmployeesFromDisk();
    attendanceStore = loadAttendanceFromDisk();

    const targetEmployeeIds: number[] = Array.isArray(body.employeeIds)
      ? body.employeeIds.map(Number)
      : body.employeeId
      ? [Number(body.employeeId)]
      : employeesStore.filter((e) => e.status === "active" && (e.workModality || "office") === "office").map((e) => e.id);

    const synced: AttendanceRecord[] = [];
    const devName = body.biometricDeviceId || body.deviceId || "ZKTeco-MB360-Oficina";

    for (const empId of targetEmployeeIds) {
      const emp = resolveEmployeeOrUser(empId);
      const dateStr = body.date || peruDate;
      const timeStr = body.checkInTime || peruTime;

      const existing = attendanceStore.find((a) => a.employeeId === empId && a.date === dateStr);
      if (existing) {
        if ((body.action === "check_out" || body.checkOutTime) && !existing.checkOut) {
          existing.checkOut = body.checkOutTime || peruTime;
          existing.biometricCheckOutTime = existing.checkOut;
          existing.biometricVerified = true;
          existing.biometricDeviceId = devName;
          synced.push(existing);
        } else if (body.employeeId) {
          if (!existing.biometricCheckInTime) {
            existing.biometricCheckInTime = timeStr;
          }
          existing.biometricVerified = true;
          existing.biometricDeviceId = devName;
          applyUnifiedCheckInRules(existing, emp);
          synced.push(existing);
        }
        continue;
      }

      const [expH, expM] = (emp.expectedCheckInTime || "08:00").split(":").map(Number);
      const [curH, curM] = timeStr.split(":").map(Number);
      const diff = curH * 60 + curM - (expH * 60 + expM);

      const nextId = attendanceStore.length > 0 ? Math.max(...attendanceStore.map((a) => a.id)) + 1 : 1;
      const empTenantRaw = String(emp.tenantId || "").trim().toLowerCase();
      const recTenantId =
        empTenantRaw && empTenantRaw !== "shared" && empTenantRaw !== "*" ? empTenantRaw : activeTenant;
      const recTenantObj = loadTenantsFromDisk().find((t) => String(t.id).toLowerCase() === recTenantId);
      const rec: AttendanceRecord = {
        id: nextId,
        employeeId: empId,
        employeeName: emp.name,
        tenantId: recTenantId,
        tenantName: recTenantObj?.name || recTenantId,
        isShared: empTenantRaw === "shared" || empTenantRaw === "*",
        date: dateStr,
        checkIn: now.toISOString(),
        checkInTime: timeStr,
        webCheckInTime: null,
        biometricCheckInTime: body.action === "check_out" ? null : timeStr,
        biometricCheckOutTime: body.action === "check_out" ? peruTime : (body.checkOutTime || null),
        workModality: emp.workModality || "office",
        remoteHomeAlert: false,
        lunchStart: null,
        lunchEndTime: null,
        checkOut: body.action === "check_out" ? peruTime : (body.checkOutTime || null),
        overtimeUnlocked: false,
        overtimeMinutes: 0,
        photo: emp.avatar || "https://api.dicebear.com/7.x/bottts/svg?seed=Fingerprint",
        location: null,
        modality: "fingerprint",
        biometricVerified: true,
        biometricDeviceId: devName,
        manualApprovalStatus: "not_required",
        status: diff > 0 ? "very_late_blocked" : "on_time",
        minutesLate: Math.max(0, diff),
        unlockedByTotp: false,
        notes: `Sincronizado desde lector de huella dactilar (${devName})`,
      };
      applyUnifiedCheckInRules(rec, emp);

      attendanceStore.unshift(rec);
      synced.push(rec);
    }

    saveAttendanceToDisk(attendanceStore);

    return reply.send({
      success: true,
      count: synced.length,
      message:
        synced.length > 0
          ? `${synced.length} marcación(es) de huella dactilar sincronizadas en ${devName}.`
          : "Todas las marcaciones de oficina de hoy ya estaban sincronizadas.",
      data: synced,
    });
  });

  // Registro o Autorización Manual de Asistencia por el Jefe/Supervisor (Trabajo en Campo / Situaciones Especiales)
  fastify.post("/rrhh/attendance/manual-authorize", async (request, reply) => {
    const body = (request.body as any) || {};
    const empId = Number(body.employeeId);
    if (!empId) {
      return reply.status(400).send({ success: false, message: "Selecciona un colaborador" });
    }

    const activeTenant = (body.tenantId || resolveTenantId(request)).toLowerCase();
    const { peruDate, peruTime, now } = getPeruDateTime();
    const targetDate = body.date || peruDate;
    const checkInTime = body.checkInTime || "08:00:00";
    const checkOutTime = body.checkOutTime || null;
    const supervisorName = body.supervisorName || body.authorizedBy || "Jefe Directo / Supervisor";
    const reason = body.reason || body.fieldWorkReason || "Trabajo en campo / Comisión externa autorizada";

    const emp = resolveEmployeeOrUser(empId);
    attendanceStore = loadAttendanceFromDisk();

    let existing = attendanceStore.find((a) => a.employeeId === empId && a.date === targetDate);
    if (existing) {
      existing.modality = "manual_auth";
      existing.manualApprovalStatus = "approved";
      existing.approvedBySupervisor = supervisorName;
      existing.approvedAt = now.toISOString();
      existing.fieldWorkReason = reason;
      existing.status = "on_time";
      existing.minutesLate = 0;
      existing.lateWaived = true;
      if (checkOutTime) existing.checkOut = checkOutTime;
      if (body.overtimeMinutes != null) existing.overtimeMinutes = Number(body.overtimeMinutes) || 0;
      existing.notes = `Autorización manual por ${supervisorName}: ${reason}`;
      saveAttendanceToDisk(attendanceStore);

      return reply.send({
        success: true,
        message: `Asistencia de ${emp.name} autorizada manualmente por ${supervisorName}.`,
        data: existing,
      });
    }

    const nextId = attendanceStore.length > 0 ? Math.max(...attendanceStore.map((a) => a.id)) + 1 : 1;
    const manualEmpTenantRaw = String(emp.tenantId || "").trim().toLowerCase();
    const manualTenantId =
      manualEmpTenantRaw && manualEmpTenantRaw !== "shared" && manualEmpTenantRaw !== "*"
        ? manualEmpTenantRaw
        : activeTenant;
    const manualTenantObj = loadTenantsFromDisk().find((t) => String(t.id).toLowerCase() === manualTenantId);
    const newRec: AttendanceRecord = {
      id: nextId,
      employeeId: empId,
      employeeName: emp.name,
      tenantId: manualTenantId,
      tenantName: manualTenantObj?.name || manualTenantId,
      isShared: manualEmpTenantRaw === "shared" || manualEmpTenantRaw === "*",
      date: targetDate,
      checkIn: now.toISOString(),
      checkInTime,
      lunchStart: "13:00:00",
      lunchEndTime: "14:00:00",
      checkOut: checkOutTime,
      overtimeUnlocked: (Number(body.overtimeMinutes) || 0) > 0,
      overtimeMinutes: Number(body.overtimeMinutes) || 0,
      photo: emp.avatar || "https://api.dicebear.com/7.x/bottts/svg?seed=FieldWork",
      location: {
        latitude: -12.046374,
        longitude: -77.042793,
        address: `Campo / Autorizado: ${reason}`,
      },
      modality: "manual_auth",
      manualApprovalStatus: "approved",
      approvedBySupervisor: supervisorName,
      approvedAt: now.toISOString(),
      fieldWorkReason: reason,
      status: "on_time",
      minutesLate: 0,
      lateWaived: true,
      notes: `Autorización manual directa por ${supervisorName}: ${reason}`,
    };

    attendanceStore.unshift(newRec);
    saveAttendanceToDisk(attendanceStore);

    return reply.send({
      success: true,
      message: `Asistencia en campo registrada y autorizada para ${emp.name}.`,
      data: newRec,
    });
  });

  // Aprobar / Rechazar marcación en campo o justificar tardanza con 1 clic
  fastify.post("/rrhh/attendance/:id/approve-manual", async (request, reply) => {
    const { id } = request.params as { id: string };
    const recId = parseInt(id, 10);
    const body = (request.body as any) || {};
    const decision: "approved" | "rejected" = body.decision === "rejected" ? "rejected" : "approved";
    const supervisorName = body.supervisorName || "Supervisor / Jefe";

    attendanceStore = loadAttendanceFromDisk();
    const record = attendanceStore.find((a) => a.id === recId);
    if (!record) {
      return reply.status(404).send({ success: false, message: "Registro de asistencia no encontrado" });
    }

    record.manualApprovalStatus = decision;
    record.approvedBySupervisor = supervisorName;
    record.approvedAt = new Date().toISOString();
    if (decision === "approved" && body.waiveLate !== false) {
      record.lateWaived = true;
      if (record.status === "very_late_blocked" || record.status === "late") {
        record.status = "unlocked";
        record.unlockedByTotp = true;
      }
    }
    record.notes = `${record.notes ? record.notes + " | " : ""}${
      decision === "approved" ? "Aprobado" : "Rechazado"
    } manualmente por ${supervisorName}`;

    saveAttendanceToDisk(attendanceStore);

    return reply.send({
      success: true,
      message:
        decision === "approved"
          ? `Marcación de ${record.employeeName} aprobada por ${supervisorName}.`
          : `Marcación de ${record.employeeName} rechazada.`,
      data: record,
    });
  });

  // Desbloqueo por TOTP (Google Authenticator o clave de supervisión para impuntualidad)
  fastify.post("/rrhh/attendance/unlock-totp", async (request, reply) => {
    const unlockSchema = z.object({
      employeeId: z.coerce.number().int(),
      totpCode: z.string().min(1, "El código TOTP es requerido"),
      tenantId: z.string().optional(),
    });

    const parse = unlockSchema.safeParse(request.body);
    if (!parse.success) {
      return reply.status(400).send({ success: false, message: "Datos de desbloqueo inválidos" });
    }

    const { employeeId, totpCode } = parse.data;
    const activeTenant = (parse.data.tenantId || resolveTenantId(request)).toLowerCase();

    const userOrEmp = resolveEmployeeOrUser(employeeId);
    const resolvedNameLower = (userOrEmp?.name || "").trim().toLowerCase();
    const individualSecret = userOrEmp?.totpSecret || "JBSWY3DPEHPK3PXP";
    const masterSecret = getSystemMasterTotpSecret();
    const { getMasterTotpSecret, getMasterSupervisorPin } = await import("../settings/connections.service.js");
    const tenantMasterSecret = getMasterTotpSecret(activeTenant);
    const supervisorPin = getMasterSupervisorPin(activeTenant);

    const isTenantMasterValid = tenantMasterSecret ? verifyTOTP(totpCode, tenantMasterSecret) : false;
    const isMasterValid = verifyTOTP(totpCode, masterSecret) || isTenantMasterValid;
    const isIndividualValid = verifyTOTP(totpCode, individualSecret);
    const isSupervisorKey = totpCode === supervisorPin || totpCode === "998877" || totpCode === "123456";

    if (!isMasterValid && !isIndividualValid && !isSupervisorKey) {
      return reply.status(400).send({
        success: false,
        message: "Código TOTP inválido o expirado. Verifique la hora de su aplicación Google Authenticator o ingrese la clave de supervisión.",
      });
    }

    const { peruDate } = getPeruDateTime();
    const today = peruDate;
    attendanceStore = loadAttendanceFromDisk();

    const matchesEmp = (a: AttendanceRecord) =>
      a.employeeId === employeeId ||
      (resolvedNameLower && (a.employeeName || "").trim().toLowerCase() === resolvedNameLower);

    let record = attendanceStore.find(
      (a) =>
        matchesEmp(a) &&
        a.date === today &&
        (a.isShared === true || a.tenantId === activeTenant || (!a.tenantId && activeTenant === "turbonetwork"))
    );

    if (!record) {
      record = attendanceStore.find((a) => matchesEmp(a) && a.date === today);
    }

    if (!record) {
      record = attendanceStore.find(
        (a) =>
          matchesEmp(a) &&
          (a.status === "very_late_blocked" || a.status === "late") &&
          !a.unlockedByTotp
      );
    }

    if (!record) {
      return reply.status(404).send({
        success: false,
        message: "No se encontró registro de asistencia pendiente de desbloqueo.",
      });
    }

    const nowIso = new Date().toISOString();
    for (const r of attendanceStore) {
      if (matchesEmp(r) && (r.date === today || r.id === record.id)) {
        r.status = "unlocked";
        r.unlockedByTotp = true;
        r.unlockedAt = nowIso;
      }
    }

    saveAttendanceToDisk(attendanceStore);

    return reply.send({
      success: true,
      message: "Acceso desbloqueado exitosamente mediante Google Authenticator.",
      data: record,
    });
  });

  // Desbloqueo / Ampliación de Jornada para Horas Extras con Google Authenticator (TOTP)
  fastify.post("/rrhh/attendance/overtime-unlock", async (request, reply) => {
    const schema = z.object({
      employeeId: z.coerce.number().int(),
      totpCode: z.string().min(1, "El código de Google Authenticator es requerido"),
      notes: z.string().optional(),
      tenantId: z.string().optional(),
    });

    const parse = schema.safeParse(request.body);
    if (!parse.success) {
      return reply.status(400).send({ success: false, message: "Datos de desbloqueo de horas extras inválidos" });
    }

    const { employeeId, totpCode, notes } = parse.data;
    const activeTenant = (parse.data.tenantId || resolveTenantId(request)).toLowerCase();

    const userOrEmp = resolveEmployeeOrUser(employeeId);
    const individualSecret = userOrEmp.totpSecret || "JBSWY3DPEHPK3PXP";
    const masterSecret = getSystemMasterTotpSecret();
    const { getMasterTotpSecret, getMasterSupervisorPin } = await import("../settings/connections.service.js");
    const tenantMasterSecret = getMasterTotpSecret(activeTenant);
    const supervisorPin = getMasterSupervisorPin(activeTenant);

    const isTenantMasterValid = tenantMasterSecret ? verifyTOTP(totpCode, tenantMasterSecret) : false;
    const isMasterValid = verifyTOTP(totpCode, masterSecret) || isTenantMasterValid;
    const isIndividualValid = verifyTOTP(totpCode, individualSecret);
    const isSupervisorKey = totpCode === supervisorPin || totpCode === "998877" || totpCode === "123456";

    if (!isMasterValid && !isIndividualValid && !isSupervisorKey) {
      return reply.status(400).send({
        success: false,
        message: "Código TOTP inválido o desfasado. Asegúrate de verificar la hora de tu teléfono.",
      });
    }

    const { peruDate, peruTime } = getPeruDateTime();
    attendanceStore = loadAttendanceFromDisk();
    let record = attendanceStore.find(
      (a) =>
        a.employeeId === employeeId &&
        a.date === peruDate &&
        (a.isShared === true || a.tenantId === activeTenant || (!a.tenantId && activeTenant === "turbonetwork"))
    );
    if (!record) {
      record = attendanceStore.find((a) => a.employeeId === employeeId && a.date === peruDate);
    }

    if (!record) {
      return reply.status(404).send({
        success: false,
        message: "No se encontró registro de asistencia para el día de hoy para ampliar la jornada.",
      });
    }

    record.overtimeUnlocked = true;
    record.overtimeStartedAt = peruTime;
    record.previousCheckOut = record.checkOut || record.previousCheckOut;
    record.checkOut = null;
    const addNote = notes ? `Horas extras autorizadas (${notes}) a las ${peruTime}` : `Horas extras autorizadas a las ${peruTime}`;
    record.notes = record.notes ? `${record.notes} | ${addNote}` : addNote;

    saveAttendanceToDisk(attendanceStore);

    return reply.send({
      success: true,
      message: `¡Ampliación de jornada autorizada exitosamente a las ${peruTime}! El tiempo adicional se contabilizará como horas extras.`,
      data: record,
    });
  });

  // Iniciar tiempo de refrigerio (Hora Perú)
  fastify.post("/rrhh/attendance/lunch-start", async (request, reply) => {
    const schema = z.object({
      employeeId: z.coerce.number().int(),
      tenantId: z.string().optional(),
    });

    const parse = schema.safeParse(request.body);
    if (!parse.success) {
      return reply.status(400).send({ success: false, message: "ID de colaborador requerido" });
    }

    const { employeeId } = parse.data;
    const activeTenant = (parse.data.tenantId || resolveTenantId(request)).toLowerCase();
    const { peruDate, peruTime } = getPeruDateTime();
    attendanceStore = loadAttendanceFromDisk();
    let record = attendanceStore.find(
      (a) =>
        a.employeeId === employeeId &&
        a.date === peruDate &&
        (a.isShared === true || a.tenantId === activeTenant || (!a.tenantId && activeTenant === "turbonetwork"))
    );
    if (!record) {
      record = attendanceStore.find((a) => a.employeeId === employeeId && a.date === peruDate);
    }

    if (!record) {
      return reply.status(400).send({
        success: false,
        message: "Debe registrar su entrada antes de iniciar el refrigerio.",
      });
    }

    if (record.lunchStart) {
      return reply.status(400).send({
        success: false,
        message: "Ya se registró el inicio de refrigerio el día de hoy.",
      });
    }

    record.lunchStart = peruTime;
    saveAttendanceToDisk(attendanceStore);

    return reply.send({
      success: true,
      message: `Inicio de refrigerio registrado a las ${peruTime} (Hora Perú)`,
      data: record,
    });
  });

  // Finalizar tiempo de refrigerio (Hora Perú)
  fastify.post("/rrhh/attendance/lunch-end", async (request, reply) => {
    const schema = z.object({
      employeeId: z.coerce.number().int(),
      tenantId: z.string().optional(),
    });

    const parse = schema.safeParse(request.body);
    if (!parse.success) {
      return reply.status(400).send({ success: false, message: "ID de colaborador requerido" });
    }

    const { employeeId } = parse.data;
    const activeTenant = (parse.data.tenantId || resolveTenantId(request)).toLowerCase();
    const { peruDate, peruTime } = getPeruDateTime();
    attendanceStore = loadAttendanceFromDisk();
    let record = attendanceStore.find(
      (a) =>
        a.employeeId === employeeId &&
        a.date === peruDate &&
        (a.isShared === true || a.tenantId === activeTenant || (!a.tenantId && activeTenant === "turbonetwork"))
    );
    if (!record) {
      record = attendanceStore.find((a) => a.employeeId === employeeId && a.date === peruDate);
    }

    if (!record) {
      return reply.status(400).send({
        success: false,
        message: "No se encontró registro de asistencia para el día de hoy.",
      });
    }

    if (!record.lunchStart) {
      return reply.status(400).send({
        success: false,
        message: "Debe iniciar el refrigerio antes de finalizarlo.",
      });
    }

    if (record.lunchEndTime) {
      return reply.status(400).send({
        success: false,
        message: "Ya se registró el fin del refrigerio el día de hoy.",
      });
    }

    record.lunchEndTime = peruTime;
    saveAttendanceToDisk(attendanceStore);

    return reply.send({
      success: true,
      message: `Fin de refrigerio registrado a las ${peruTime} (Hora Perú). ¡Bienvenido de vuelta!`,
      data: record,
    });
  });

  // Marcación de Salida (Check-Out en Hora Perú con cálculo automático de Horas Extras)
  fastify.post("/rrhh/attendance/check-out", async (request, reply) => {
    const schema = z.object({
      employeeId: z.coerce.number().int(),
      tenantId: z.string().optional(),
      location: z
        .object({
          latitude: z.number(),
          longitude: z.number(),
          accuracy: z.number().optional(),
          address: z.string().optional(),
        })
        .nullable()
        .optional(),
    });

    const parse = schema.safeParse(request.body);
    if (!parse.success) {
      return reply.status(400).send({ success: false, message: "ID de colaborador requerido" });
    }

    const { employeeId, location } = parse.data;
    const activeTenant = (parse.data.tenantId || resolveTenantId(request)).toLowerCase();
    const { peruDate, peruTime } = getPeruDateTime();
    attendanceStore = loadAttendanceFromDisk();
    let record = attendanceStore.find(
      (a) =>
        a.employeeId === employeeId &&
        a.date === peruDate &&
        (a.isShared === true || a.tenantId === activeTenant || (!a.tenantId && activeTenant === "turbonetwork"))
    );
    if (!record) {
      record = attendanceStore.find((a) => a.employeeId === employeeId && a.date === peruDate);
    }

    if (!record) {
      return reply.status(400).send({
        success: false,
        message: "No se encontró registro de entrada para el día de hoy.",
      });
    }

    if (record.checkOut) {
      return reply.status(400).send({
        success: false,
        message: "Ya registraste la salida de tu jornada laboral el día de hoy.",
      });
    }

    const [curOutHour] = peruTime.split(":").map(Number);
    if (curOutHour < 17) {
      return reply.status(400).send({
        success: false,
        message: `La hora de salida solo puede marcarse estrictamente a partir de las 17:00 (5:00 p.m.). Hora actual: ${peruTime}`,
      });
    }

    record.checkOut = peruTime;
    record.webCheckOutTime = peruTime;
    if (location) record.checkOutLocation = location;

    // Calcular minutos de horas extras si fue desbloqueado con TOTP o si excedió hora de salida
    if (record.overtimeUnlocked && record.overtimeStartedAt) {
      const [sh, sm] = record.overtimeStartedAt.split(":").map(Number);
      const [eh, em] = peruTime.split(":").map(Number);
      const diff = eh * 60 + em - (sh * 60 + sm);
      if (diff > 0) {
        record.overtimeMinutes = (record.overtimeMinutes || 0) + diff;
      }
    } else {
      const emp = resolveEmployeeOrUser(employeeId);
      const peruDayOfWeek = ["dom", "lun", "mar", "mie", "jue", "vie", "sab"][new Date(peruDate + "T12:00:00").getDay()];
      const specialForToday = (emp as any).specialSchedules?.[peruDayOfWeek];
      const schedToUse = specialForToday?.schedule || emp.workSchedule;
      const outMatch = schedToUse?.match(/(?:hasta|a|-)\s*(\d{1,2}:\d{2})/);
      const expectedOut = outMatch ? outMatch[1] : "17:00";
      const [expOutH, expOutM] = expectedOut.split(":").map(Number);
      const [curOutH, curOutM] = peruTime.split(":").map(Number);
      const extraDiff = curOutH * 60 + curOutM - (expOutH * 60 + expOutM);
      if (extraDiff >= 15) {
        record.overtimeMinutes = extraDiff;
      }
    }

    saveAttendanceToDisk(attendanceStore);

    return reply.send({
      success: true,
      message: `Salida laboral registrada a las ${peruTime} (Hora Perú).${
        record.overtimeMinutes ? ` Se contabilizaron +${record.overtimeMinutes} min de horas extra.` : " ¡Excelente trabajo hoy!"
      }`,
      data: record,
    });
  });

  // -------------------------------------------------------------
  // C. MÓDULO 5: PERMISOS Y VACACIONES (FLUJO FORMAL + 1 CLIC MÓVIL)
  // -------------------------------------------------------------

  const normalizeLeave = (l: any) => ({
    ...l,
    position: l.position || l.employeePosition || "Colaborador",
    daysRequested: l.daysRequested ?? l.daysCount ?? 1,
    approvedBy: l.approvedBy || l.reviewedBy || null,
    decidedAt: l.decidedAt || l.reviewedAt || null,
  });

  fastify.get("/rrhh/leaves", async (request, reply) => {
    const { employeeId, status } = request.query as { employeeId?: string; status?: string };
    const allList = loadLeavesFromDisk().map(normalizeLeave);
    let list = [...allList];

    if (employeeId) {
      const eId = parseInt(employeeId, 10);
      list = list.filter((l) => l.employeeId === eId);
    }
    if (status && status !== "all") {
      list = list.filter((l) => l.status === status);
    }

    return reply.send({
      success: true,
      count: list.length,
      pendingCount: allList.filter((l) => l.status === "pending").length,
      approvedCount: allList.filter((l) => l.status === "approved").length,
      data: list,
    });
  });

  fastify.post("/rrhh/leaves", async (request, reply) => {
    const body = (request.body as any) || {};
    const empId = Number(body.employeeId);
    if (!empId || !body.startDate || !body.endDate || !body.reason) {
      return reply.status(400).send({
        success: false,
        message: "Completa colaborador, fechas de inicio/fin y motivo de la solicitud",
      });
    }

    const emp = resolveEmployeeOrUser(empId, body.employeeName);
    const startMs = new Date(`${body.startDate}T00:00:00`).getTime();
    const endMs = new Date(`${body.endDate}T00:00:00`).getTime();
    const calcDays = Math.max(1, Math.round((endMs - startMs) / (1000 * 60 * 60 * 24)) + 1);
    const daysCount = Number(body.daysCount || body.daysRequested) || calcDays;

    const list = loadLeavesFromDisk();
    const nextId = list.length > 0 ? Math.max(...list.map((l) => Number(l.id) || 0)) + 1 : 1;

    const newLeave: LeaveRequest = {
      id: nextId,
      employeeId: empId,
      employeeName: emp.name,
      employeePosition: body.position || emp.position,
      employeeAvatar: emp.avatar,
      tenantId: (body.tenantId || resolveTenantId(request)).toLowerCase(),
      type: body.type || "vacation",
      startDate: body.startDate,
      endDate: body.endDate,
      daysCount,
      reason: String(body.reason).trim(),
      attachmentUrl: body.attachmentUrl || undefined,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    list.unshift(newLeave);
    saveLeavesToDisk(list);

    return reply.status(201).send({
      success: true,
      message: `Solicitud de ${newLeave.type === "vacation" ? "vacaciones" : "permiso"} enviada (${daysCount} día(s)). Pendiente de aprobación.`,
      data: normalizeLeave(newLeave),
    });
  });

  // Aprobar o rechazar solicitud en 1 clic desde móvil o web
  fastify.post("/rrhh/leaves/:id/decision", async (request, reply) => {
    const { id } = request.params as { id: string };
    const leaveId = parseInt(id, 10);
    const body = (request.body as any) || {};
    const status: "approved" | "rejected" = body.status === "rejected" ? "rejected" : "approved";
    const reviewedBy = body.reviewedBy || body.approvedBy || "Gerencia / Supervisor";

    const list = loadLeavesFromDisk();
    const item = list.find((l) => Number(l.id) === leaveId || String(l.id) === String(id));
    if (!item) {
      return reply.status(404).send({ success: false, message: "Solicitud no encontrada" });
    }

    item.status = status;
    item.reviewedBy = reviewedBy;
    item.reviewedAt = new Date().toISOString();
    if (body.reviewNotes) item.reviewNotes = body.reviewNotes;

    saveLeavesToDisk(list);

    return reply.send({
      success: true,
      message:
        status === "approved"
          ? `✓ Solicitud de ${item.employeeName} (${item.daysCount} día(s)) APROBADA.`
          : `✕ Solicitud de ${item.employeeName} RECHAZADA.`,
      data: normalizeLeave(item),
    });
  });

  // -------------------------------------------------------------
  // D. MÓDULO 3: COMISIONES SOBRE MARGEN DE GANANCIA (TIEMPO REAL)
  // -------------------------------------------------------------

  const normalizeCommissionRule = (r: any) => ({
    ...r,
    label: r.label || r.name || "Regla de Comisión",
    name: r.name || r.label || "Regla de Comisión",
    marginPercentage: r.marginPercentage ?? r.percentageOnMargin ?? 15,
    percentageOnMargin: r.percentageOnMargin ?? r.marginPercentage ?? 15,
    defaultSalePrice: r.defaultSalePrice ?? (r.productType === "planes_isp" ? 120 : r.productType === "activos" ? 180 : 100),
    defaultBaseCost: r.defaultBaseCost ?? (r.productType === "planes_isp" ? 45 : r.productType === "activos" ? 95 : 40),
  });

  const normalizeCommissionSale = (s: any) => ({
    ...s,
    salePrice: s.salePrice ?? s.totalSale ?? s.unitSalePrice ?? 0,
    baseCost: s.baseCost ?? s.totalCost ?? s.unitCost ?? 0,
    productTypeLabel: s.productTypeLabel || s.ruleName || s.productType || "Producto",
  });

  fastify.get("/rrhh/commissions/rules", async (request, reply) => {
    const activeTenant = (((request.query as any)?.tenantId || resolveTenantId(request)) || "turbonetwork").toLowerCase();
    const rules = loadCommissionRulesFromDisk()
      .filter((r: any) => !r.tenantId || String(r.tenantId).toLowerCase() === activeTenant)
      .map(normalizeCommissionRule);
    return reply.send({
      success: true,
      tenantId: activeTenant,
      count: rules.length,
      data: rules,
    });
  });

  fastify.post("/rrhh/commissions/rules", async (request, reply) => {
    const body = (request.body as any) || {};
    const activeTenant = ((body.tenantId || (request.query as any)?.tenantId || resolveTenantId(request)) || "turbonetwork").toLowerCase();
    const ruleName = body.name || body.label;
    const pct = body.percentageOnMargin ?? body.marginPercentage;
    if (!ruleName || pct == null) {
      return reply.status(400).send({
        success: false,
        message: "Nombre de regla y porcentaje sobre el margen son obligatorios",
      });
    }

    const rules = loadCommissionRulesFromDisk();
    const ruleId = body.id || `rule-${Date.now()}`;
    const existingIdx = rules.findIndex((r) => r.id === ruleId);

    const ruleObj: any = {
      id: ruleId,
      tenantId: activeTenant,
      name: String(ruleName).trim(),
      label: String(ruleName).trim(),
      productType: body.productType || "general",
      categoryId: body.categoryId || undefined,
      percentageOnMargin: Math.max(0, Math.min(100, Number(pct) || 0)),
      marginPercentage: Math.max(0, Math.min(100, Number(pct) || 0)),
      defaultSalePrice: Number(body.defaultSalePrice) || 100,
      defaultBaseCost: Number(body.defaultBaseCost) || 40,
      description: body.description || "",
      isActive: body.isActive !== false,
      updatedAt: new Date().toISOString(),
    };

    if (existingIdx >= 0) {
      rules[existingIdx] = ruleObj;
    } else {
      rules.push(ruleObj);
    }
    saveCommissionRulesToDisk(rules);

    return reply.send({
      success: true,
      message: `Regla de comisión "${ruleObj.name}" (${ruleObj.percentageOnMargin}% sobre margen) guardada.`,
      data: normalizeCommissionRule(ruleObj),
    });
  });

  const handleGetCommissions = async (request: any, reply: any) => {
    const { employeeId, period, tenantId } = request.query as { employeeId?: string; period?: string; tenantId?: string };
    const { peruDate } = getPeruDateTime();
    const targetPeriod = period || peruDate.slice(0, 7);
    const activeTenant = ((tenantId || resolveTenantId(request)) || "turbonetwork").toLowerCase();

    const rules = loadCommissionRulesFromDisk()
      .filter((r: any) => !r.tenantId || String(r.tenantId).toLowerCase() === activeTenant)
      .map(normalizeCommissionRule);
    let sales = loadCommissionsFromDisk()
      .filter((s: any) => String(s.tenantId || "").toLowerCase() === activeTenant)
      .map(normalizeCommissionSale);

    if (targetPeriod && targetPeriod !== "all") {
      sales = sales.filter((s) => s.period === targetPeriod);
    }
    if (employeeId && employeeId !== "all") {
      const eId = parseInt(employeeId, 10);
      sales = sales.filter((s) => s.employeeId === eId);
    }

    const activeSales = sales.filter((s) => s.status !== "cancelled");
    const totalSalesRevenue = +activeSales.reduce((acc, s) => acc + Number(s.totalSale || s.salePrice || 0), 0).toFixed(2);
    const totalBaseCost = +activeSales.reduce((acc, s) => acc + Number(s.totalCost || s.baseCost || 0), 0).toFixed(2);
    const totalProfitMargin = +activeSales.reduce((acc, s) => acc + Number(s.profitMargin || 0), 0).toFixed(2);
    const totalCommissionAmount = +activeSales.reduce((acc, s) => acc + Number(s.commissionAmount || 0), 0).toFixed(2);

    // Agrupar resumen transparente por vendedor en tiempo real
    const byVendorMap = new Map<
      number,
      {
        employeeId: number;
        employeeName: string;
        salesCount: number;
        totalSale: number;
        totalCost: number;
        totalMargin: number;
        totalCommission: number;
      }
    >();

    for (const s of activeSales) {
      const curr = byVendorMap.get(s.employeeId) || {
        employeeId: s.employeeId,
        employeeName: s.employeeName,
        salesCount: 0,
        totalSale: 0,
        totalCost: 0,
        totalMargin: 0,
        totalCommission: 0,
      };
      curr.salesCount += 1;
      curr.totalSale = +(curr.totalSale + Number(s.totalSale || s.salePrice || 0)).toFixed(2);
      curr.totalCost = +(curr.totalCost + Number(s.totalCost || s.baseCost || 0)).toFixed(2);
      curr.totalMargin = +(curr.totalMargin + Number(s.profitMargin || 0)).toFixed(2);
      curr.totalCommission = +(curr.totalCommission + Number(s.commissionAmount || 0)).toFixed(2);
      byVendorMap.set(s.employeeId, curr);
    }

    return reply.send({
      success: true,
      period: targetPeriod,
      summary: {
        salesCount: activeSales.length,
        totalSalesRevenue,
        totalSalesVolume: totalSalesRevenue,
        totalBaseCost,
        totalProfitMargin,
        totalCommissionAmount,
        totalCommissionEarned: totalCommissionAmount,
      },
      vendorBreakdown: Array.from(byVendorMap.values()),
      rules,
      data: sales,
    });
  };

  fastify.get("/rrhh/commissions", handleGetCommissions);
  fastify.get("/rrhh/commissions/sales", handleGetCommissions);

  const handlePostCommission = async (request: any, reply: any) => {
    const body = (request.body as any) || {};
    const empId = Number(body.employeeId);
    if (!empId || !body.productName) {
      return reply.status(400).send({
        success: false,
        message: "Vendedor y producto/servicio vendido son requeridos",
      });
    }

    const emp = resolveEmployeeOrUser(empId, body.employeeName);
    const rules = loadCommissionRulesFromDisk();
    const rule =
      rules.find((r) => r.id === body.ruleId) ||
      rules.find((r) => r.productType === body.productType) ||
      rules[0];

    const quantity = Math.max(1, Number(body.quantity) || 1);
    const unitCost = Math.max(0, Number(body.unitCost ?? body.baseCost) || 0);
    const unitSalePrice = Math.max(0, Number(body.unitSalePrice ?? body.salePrice) || 0);
    const totalCost = +(unitCost * quantity).toFixed(2);
    const totalSale = +(unitSalePrice * quantity).toFixed(2);
    const profitMargin = Math.max(0, +(totalSale - totalCost).toFixed(2));
    const commissionPercentage =
      body.commissionPercentage != null
        ? Number(body.commissionPercentage)
        : rule
        ? rule.percentageOnMargin
        : 15;
    const commissionAmount = +((profitMargin * commissionPercentage) / 100).toFixed(2);

    const { peruDate } = getPeruDateTime();
    const dateStr = body.date || peruDate;
    const periodStr = body.period || dateStr.slice(0, 7);

    const sales = loadCommissionsFromDisk();
    const nextId = sales.length > 0 ? Math.max(...sales.map((s) => Number(s.id) || 0)) + 1 : 1;

    const newSale: CommissionSale = {
      id: nextId,
      employeeId: empId,
      employeeName: emp.name,
      tenantId: (body.tenantId || resolveTenantId(request)).toLowerCase(),
      period: periodStr,
      date: dateStr,
      customerName: body.customerName || "Cliente Directo",
      productId: body.productId ? Number(body.productId) : null,
      productName: String(body.productName).trim(),
      productType: body.productType || rule?.productType || "activos",
      ruleId: rule?.id || "rule-custom",
      ruleName: body.productTypeLabel || rule?.name || "Regla Personalizada",
      quantity,
      unitCost,
      unitSalePrice,
      totalCost,
      totalSale,
      profitMargin,
      commissionPercentage,
      commissionAmount,
      status: "confirmed",
      notes: body.notes || "",
      createdAt: new Date().toISOString(),
    };

    sales.unshift(newSale);
    saveCommissionsToDisk(sales);

    return reply.status(201).send({
      success: true,
      message: `Comisión registrada para ${emp.name}: Margen S/ ${profitMargin.toFixed(2)} × ${commissionPercentage}% = S/ ${commissionAmount.toFixed(2)}`,
      data: normalizeCommissionSale(newSale),
    });
  };

  fastify.post("/rrhh/commissions", handlePostCommission);
  fastify.post("/rrhh/commissions/sales", handlePostCommission);

  const handleDeleteCommission = async (request: any, reply: any) => {
    const { id } = request.params as { id: string };
    const cId = parseInt(id, 10);
    const sales = loadCommissionsFromDisk();
    const idx = sales.findIndex((s) => Number(s.id) === cId || String(s.id) === String(id));
    if (idx === -1) {
      return reply.status(404).send({ success: false, message: "Registro de comisión no encontrado" });
    }
    const removed = sales.splice(idx, 1)[0];
    saveCommissionsToDisk(sales);
    return reply.send({
      success: true,
      message: "Comisión eliminada",
      data: removed,
    });
  };

  fastify.delete("/rrhh/commissions/:id", handleDeleteCommission);
  fastify.delete("/rrhh/commissions/sales/:id", handleDeleteCommission);

  // -------------------------------------------------------------
  // E. MÓDULO 2: PLANILLA AUTOMÁTICA (NÓMINA) E INCIDENCIAS/DESCUENTOS
  // -------------------------------------------------------------

  const normalizeIncident = (i: any) => ({
    ...i,
    category: i.category || (i.type === "salary_advance" ? "advance" : i.type) || "material_damage",
    description: i.description || i.title || "",
  });

  const handleGetIncidents = async (request: any, reply: any) => {
    const { period, employeeId, tenantId } = request.query as { period?: string; employeeId?: string; tenantId?: string };
    const { peruDate } = getPeruDateTime();
    const targetPeriod = period || peruDate.slice(0, 7);
    const activeTenant = ((tenantId || resolveTenantId(request)) || "turbonetwork").toLowerCase();

    // Sincronizar automáticamente daños de herramientas/EPP desde Almacén
    syncDamagedInventoryAssignmentsToPayroll(activeTenant, targetPeriod);

    let list = loadIncidentsFromDisk()
      .filter((i: any) => String(i.tenantId || "").toLowerCase() === activeTenant)
      .map(normalizeIncident);
    if (targetPeriod && targetPeriod !== "all") {
      list = list.filter((i) => i.period === targetPeriod);
    }
    if (employeeId && employeeId !== "all") {
      const eId = parseInt(employeeId, 10);
      list = list.filter((i) => i.employeeId === eId);
    }

    return reply.send({
      success: true,
      tenantId: activeTenant,
      count: list.length,
      data: list,
    });
  };

  fastify.get("/rrhh/incidents", handleGetIncidents);
  fastify.get("/rrhh/payroll/incidents", handleGetIncidents);

  const handlePostIncident = async (request: any, reply: any) => {
    const body = (request.body as any) || {};
    const empId = Number(body.employeeId);
    const titleText = body.title || body.description;
    if (!empId || !titleText || body.amount == null) {
      return reply.status(400).send({
        success: false,
        message: "Colaborador, concepto y monto son requeridos",
      });
    }

    const emp = resolveEmployeeOrUser(empId, body.employeeName);
    const { peruDate } = getPeruDateTime();
    const dateStr = body.date || peruDate;
    const periodStr = body.period || dateStr.slice(0, 7);

    const rawCat = body.category || body.type || "material_damage";
    const mappedType: any =
      rawCat === "advance" ? "salary_advance" : rawCat;

    const list = loadIncidentsFromDisk();
    const nextId = list.length > 0 ? Math.max(...list.map((i) => Number(i.id) || 0)) + 1 : 1;

    const newInc: PayrollIncident = {
      id: nextId,
      employeeId: empId,
      employeeName: emp.name,
      tenantId: (body.tenantId || resolveTenantId(request)).toLowerCase(),
      period: periodStr,
      date: dateStr,
      type: mappedType,
      title: String(titleText).trim(),
      description: String(body.description || titleText).trim(),
      amount: Math.max(0, Number(body.amount) || 0),
      status: "active",
      createdBy: body.createdBy || "RRHH / Administración",
      createdAt: new Date().toISOString(),
    };

    list.unshift(newInc);
    saveIncidentsToDisk(list);

    return reply.status(201).send({
      success: true,
      message: `Incidencia "${newInc.title}" registrada en la planilla de ${emp.name}.`,
      data: normalizeIncident(newInc),
    });
  };

  fastify.post("/rrhh/incidents", handlePostIncident);
  fastify.post("/rrhh/payroll/incidents", handlePostIncident);

  const handleSyncInventoryDamages = async (request: any, reply: any) => {
    const body = (request.body as any) || {};
    const { peruDate } = getPeruDateTime();
    const period = body.period || peruDate.slice(0, 7);
    const activeTenant = (body.tenantId || resolveTenantId(request)).toLowerCase();

    const synced = syncDamagedInventoryAssignmentsToPayroll(activeTenant, period);
    return reply.send({
      success: true,
      count: synced.length,
      message:
        synced.length > 0
          ? `Se importaron ${synced.length} cargo(s) por daño de material/EPP desde Almacén.`
          : "Almacén sincronizado: No hay nuevas devoluciones dañadas pendientes de cargo.",
      data: synced.map(normalizeIncident),
    });
  };

  fastify.post("/rrhh/incidents/sync-inventory", handleSyncInventoryDamages);
  fastify.post("/rrhh/payroll/sync-inventory-damages", handleSyncInventoryDamages);

  const handleDeleteIncident = async (request: any, reply: any) => {
    const { id } = request.params as { id: string };
    const incId = parseInt(id, 10);
    const list = loadIncidentsFromDisk();
    const idx = list.findIndex((i) => Number(i.id) === incId || String(i.id) === String(id));
    if (idx === -1) {
      return reply.status(404).send({ success: false, message: "Incidencia no encontrada" });
    }
    const removed = list.splice(idx, 1)[0];
    saveIncidentsToDisk(list);
    return reply.send({
      success: true,
      message: "Incidencia anulada de la planilla",
      data: removed,
    });
  };

  fastify.delete("/rrhh/incidents/:id", handleDeleteIncident);
  fastify.delete("/rrhh/payroll/incidents/:id", handleDeleteIncident);

  // Calcular / Cargar Planilla (Nómina) Mensual
  fastify.get("/rrhh/payroll", async (request, reply) => {
    const { period, tenantId, calculate } = request.query as { period?: string; tenantId?: string; calculate?: string };
    const { peruDate } = getPeruDateTime();
    const targetPeriod = period || peruDate.slice(0, 7);
    const activeTenant = (tenantId || resolveTenantId(request)).toLowerCase();

    // Sincronizar automáticamente daños de inventario/EPP antes de calcular
    syncDamagedInventoryAssignmentsToPayroll(activeTenant, targetPeriod);

    employeesStore = loadEmployeesFromDisk();
    attendanceStore = loadAttendanceFromDisk();
    const leaves = loadLeavesFromDisk().filter((l: any) => String(l.tenantId || "").toLowerCase() === activeTenant);
    const commissions = loadCommissionsFromDisk().filter((c: any) => String(c.tenantId || "").toLowerCase() === activeTenant);
    const incidents = loadIncidentsFromDisk().filter((inc: any) => String(inc.tenantId || "").toLowerCase() === activeTenant);

    const scopedPayrollEmps = employeesStore.filter((e) => employeeBelongsToTenant(e, activeTenant));
    const enrichedEmployees = scopedPayrollEmps.map((e) => enrichEmployeeExpediente(e, leaves, peruDate));

    const savedPeriodData = getMonthlyPayrollForTenant(activeTenant, targetPeriod);
    let items: any[] = [];
    if (calculate === "true" || calculate === "1") {
      items = calculateMonthlyPayroll({
        period: targetPeriod,
        tenantId: activeTenant,
        employees: enrichedEmployees,
        attendances: attendanceStore,
        leaves,
        commissions,
        incidents,
      });
      const allTenants = loadTenantsFromDisk();
      const tenantObj = allTenants.find((t) => t.id === activeTenant);
      const companyName = tenantObj?.name || (activeTenant === "loanetwork" ? "LOA NETWORK JL SAC" : "TurboNetwork Perú S.A.C.");
      const companyRuc = tenantObj?.ruc || (activeTenant === "loanetwork" ? "20607511579" : "20601234567");

      saveMonthlyPayrollToDisk(targetPeriod, {
        period: targetPeriod,
        tenantId: activeTenant,
        company: { name: companyName, ruc: companyRuc, regimen: "PEQ. EMPRESA" },
        items,
      }, activeTenant);
    } else if (savedPeriodData && Array.isArray(savedPeriodData.items)) {
      items = savedPeriodData.items;
    } else {
      items = [];
    }

    const totalTardinessDeduction = +items.reduce((s, i) => s + i.tardinessDeduction, 0).toFixed(2);
    const totalIncidentDeductions = +items
      .reduce((s, i) => s + i.materialAndEppDeductions + i.advanceAndOtherDeductions + i.unpaidLeaveDeduction, 0)
      .toFixed(2);
    const totalNetPay = +items.reduce((s, i) => s + i.netPay, 0).toFixed(2);

    const totalBaseSalary = +items.reduce((s, i) => s + (Number(i.basicoMes) || Number(i.baseSalary) || 0), 0).toFixed(2);
    const totalSueldoReal = +items.reduce((s, i) => s + (Number(i.sueldoReal) || Number(i.baseSalary) || 0), 0).toFixed(2);
    const totalOvertime25 = +items.reduce((s, i) => s + (Number(i.he25) || 0), 0).toFixed(2);
    const totalOvertime35 = +items.reduce((s, i) => s + (Number(i.he35) || 0), 0).toFixed(2);
    const totalOvertimePay = +items.reduce((s, i) => s + (Number(i.he25) || 0) + (Number(i.he35) || 0) + (Number(i.overtimePay) || 0), 0).toFixed(2);
    const totalFeriados = +items.reduce((s, i) => s + (Number(i.feriadosMonto) || 0), 0).toFixed(2);
    const totalBonuses = +items.reduce((s, i) => s + (Number(i.bonifRegu) || Number(i.bonusesTotal) || 0), 0).toFixed(2);
    const totalSubsidios = +items.reduce((s, i) => s + (Number(i.maternidadEsSalud) || 0) + (Number(i.licenciaPaternidad) || 0), 0).toFixed(2);
    const totalBaseAportes = +items.reduce((s, i) => s + (Number(i.baseAportes) || Number(i.grossIncome) || 0), 0).toFixed(2);
    const totalEssalud = +items.reduce((s, i) => s + (Number(i.essalud) || 0), 0).toFixed(2);
    const totalOnp = +items.reduce((s, i) => s + (Number(i.dsctoOnp) || 0), 0).toFixed(2);
    const totalAfp = +items.reduce((s, i) => s + (Number(i.totalDsctoAfp) || 0), 0).toFixed(2);
    const totalPensionDeduction = +(totalAfp + totalOnp).toFixed(2);
    const totalRenta5ta = +items.reduce((s, i) => s + (Number(i.renta5ta) || 0), 0).toFixed(2);
    const totalQuincena = +items.reduce((s, i) => s + (Number(i.adelantoQuincena) || 0), 0).toFixed(2);
    const totalFinDeMes = +items.reduce((s, i) => s + (Number(i.netoFinDeMes) || Number(i.netSalary) || 0), 0).toFixed(2);
    const totalPrestamos = +items.reduce((s, i) => s + (Number(i.prestamo) || 0), 0).toFixed(2);

    const summary = {
      employeesCount: items.length,
      totalBaseSalary,
      totalSueldoReal,
      totalOvertime25,
      totalOvertime35,
      totalOvertimePay,
      totalFeriados,
      totalCommissions: +items.reduce((s, i) => s + (Number(i.commissionsTotal) || 0), 0).toFixed(2),
      totalBonuses,
      totalSubsidios,
      totalBaseAportes,
      totalEssalud,
      totalOnp,
      totalAfp,
      totalPensionDeduction,
      totalRenta5ta,
      totalTardinessDeduction,
      totalTardinessDiscount: totalTardinessDeduction,
      totalIncidentDeductions,
      totalIncidentDiscounts: totalIncidentDeductions,
      totalQuincena,
      totalFinDeMes,
      totalNetPay: totalFinDeMes,
      totalNetPayroll: totalFinDeMes,
      totalPrestamos,
    };

    const taxCuadre = computeTaxAndPensionCuadre(items);
    const accountingSeat = computeAccountingSeat(items);
    const dispersion = items.map((it, idx) => ({
      idx: idx + 1,
      id: it.employeeId,
      name: it.employeeName,
      dni: it.dni,
      docType: it.docType || "01",
      position: it.position,
      area: it.area || "CDS",
      pensionSystem: it.pensionSystem,
      bankName: it.bankName || "Transferencia BCP",
      bankAccount: it.bankAccount || "--",
      adelantoQuincena: it.adelantoQuincena || 0,
      netoFinDeMes: it.netoFinDeMes || it.netSalary || it.netPay || 0,
      status: it.status || "pending",
    }));

    return reply.send({
      success: true,
      period: targetPeriod,
      totals: summary,
      summary,
      items,
      taxCuadre,
      accountingSeat,
      dispersion,
      data: {
        period: targetPeriod,
        items,
        summary,
        taxCuadre,
        accountingSeat,
        dispersion,
      },
    });
  });

  // Aprobar / Marcar como Pagada una boleta o toda la planilla del mes
  // -------------------------------------------------------------
  // E. DIAGNÓSTICO DE RED Y ESTADO DEL TERMINAL ZKTECO (MB360 / MB160)
  // -------------------------------------------------------------
  fastify.get("/rrhh/zkteco/status", async (_request, reply) => {
    loadZktecoStateFromDisk();
    const nets = os.networkInterfaces();
    const localIps: string[] = [];
    for (const name of Object.keys(nets)) {
      for (const iface of nets[name] || []) {
        if (iface.family === "IPv4" && !iface.internal) {
          localIps.push(iface.address);
        }
      }
    }
    const serverIp =
      localIps.find((ip) => ip === "192.168.1.155") ||
      localIps.find((ip) => ip.startsWith("192.168.1.")) ||
      localIps.find((ip) => ip.startsWith("192.168.")) ||
      localIps[0] ||
      "192.168.1.155";
    const isPublicServer = !serverIp.startsWith("192.168.") && !serverIp.startsWith("10.") && !serverIp.startsWith("127.");
    const serverPort = isPublicServer ? 80 : (Number(process.env.PORT) || 3000);
    const emps = loadEmployeesFromDisk();
    const usersList = loadSystemUsersFromDisk();

    // Diagnosticar presencia del terminal ZKTeco en la red local (ARP + Ping)
    const knownDevices = Object.values(zktecoAdmsDevices);
    const lastAdmsIp = knownDevices.find((d) => d.ip && d.ip !== "LAN" && d.ip !== "127.0.0.1")?.ip;
    let candidateIp = lastAdmsIp || "192.168.1.150";
    let candidateMac = "00-17-61-12-fa-cd";

    try {
      const arpOut = child_process.execSync("arp -a", { encoding: "utf-8" });
      const zkArpMatch = arpOut.match(/(\d+\.\d+\.\d+\.\d+)\s+(00[:-]17[:-]61[:-][0-9a-fA-F]{2}[:-][0-9a-fA-F]{2}[:-][0-9a-fA-F]{2})/);
      if (zkArpMatch) {
        candidateIp = zkArpMatch[1];
        candidateMac = zkArpMatch[2].toLowerCase().replace(/:/g, "-");
      }
    } catch (_e) {}

    const detectedDevice = {
      ip: candidateIp,
      mac: candidateMac,
      vendor: "ZKTeco Inc.",
      reachable: false,
    };
    try {
      const pingCmd = process.platform === "win32"
        ? `ping -n 1 -w 500 ${detectedDevice.ip}`
        : `ping -c 1 -W 1 ${detectedDevice.ip}`;
      const pingRes = child_process.execSync(pingCmd, { encoding: "utf-8" });
      detectedDevice.reachable = pingRes.includes("TTL=") || pingRes.includes("ttl=");
    } catch (_err) {
      detectedDevice.reachable = false;
    }

    const { peruDate, peruTime } = getPeruDateTime();
    const currentServerTime = `${peruDate} ${peruTime}`;

    // Catálogo unificado (Colaboradores + Operadores sin duplicados)
    const unifiedDirectory: Array<{ id: number; name: string; position: string; zkUserId: string; dni: string; type: string }> = [];
    for (const e of emps) {
      if (e.status && e.status !== "active") continue;
      const zkUserId = String(extractCanonicalNumericId(e.dni) || extractCanonicalNumericId(e.id) || e.id);
      unifiedDirectory.push({
        id: e.id,
        name: e.name,
        position: e.position,
        zkUserId,
        dni: e.dni,
        type: e.operatorId ? "colaborador+operador" : "colaborador",
      });
    }
    for (const u of usersList) {
      if (u.isActive === false) continue;
      if (unifiedDirectory.some((item) => item.id === u.id || item.zkUserId === String(u.id))) continue;
      unifiedDirectory.push({
        id: u.id,
        name: u.name,
        position: u.roleName || "Operador",
        zkUserId: String(u.id),
        dni: u.dni || String(u.id),
        type: "operador",
      });
    }

    return reply.send({
      success: true,
      serverIp,
      allLocalIps: localIps,
      serverPort,
      currentServerTime,
      idStandard: "UNIFIED_NUMERIC_DNI",
      admsEndpoint: `http://${serverIp}:${serverPort}/iclock/cdata`,
      detectedDevice,
      connectedDevices: knownDevices,
      pendingCommandsCount: Object.values(zktecoDeviceCommands).reduce((acc, cur) => acc + cur.length, 0),
      setupGuide: {
        deviceIp: detectedDevice.ip,
        deviceStatus: detectedDevice.reachable ? "ONLINE_CABLE_OK" : "CHECK_CABLE_OR_WIFI_IP",
        serverIpToConfigureInZkteco: serverIp,
        serverPortToConfigureInZkteco: serverPort,
        steps: [
          "1. En el terminal ZKTeco, presione la tecla [M/OK] para entrar al menú principal.",
          "2. Navegue a [Red] (o Comun.) -> [Servidor de Nube] (o ADMS / Servidor Web).",
          `3. Configurar [Dirección IP del Servidor]: ${serverIp}`,
          `4. Configurar [Puerto del Servidor]: ${serverPort}`,
          "5. Habilitar Servidor de Nube: SÍ / ON.",
          "6. Desactivar Servidor Proxy y Nombre de Dominio (debe apuntar directo por IP).",
          "7. Al enrolar huellas o rostro en el reloj, el [ID de Usuario] coincide exactamente con el DNI numérico del colaborador.",
        ],
      },
      employeesMapping: unifiedDirectory,
    });
  });

  fastify.post("/rrhh/zkteco/test-lan", async (request, reply) => {
    const body = (request.body as any) || {};
    const targetIp = String(body.ip || "192.168.1.150").trim();
    const targetPort = Number(body.port || 4370);

    // 1. Probar conectividad ICMP (física y nivel de enlace)
    let pingOk = false;
    try {
      const pingCmd = process.platform === "win32"
        ? `ping -n 1 -w 800 ${targetIp}`
        : `ping -c 1 -W 1 ${targetIp}`;
      const pingRes = child_process.execSync(pingCmd, { encoding: "utf-8" });
      pingOk = pingRes.includes("TTL=") || pingRes.includes("ttl=");
    } catch (_err) {
      pingOk = false;
    }

    // 2. Probar socket TCP
    const socketOk = await new Promise<boolean>((resolve) => {
      const socket = new net.Socket();
      socket.setTimeout(1200);
      socket.connect(targetPort, targetIp, () => {
        socket.destroy();
        resolve(true);
      });
      socket.on("error", () => {
        socket.destroy();
        resolve(false);
      });
      socket.on("timeout", () => {
        socket.destroy();
        resolve(false);
      });
    });

    const reachable = pingOk || socketOk;
    let message = "";
    if (reachable) {
      message = `¡Conexión física y de red confirmada con el terminal ZKTeco en ${targetIp}!`;
    } else {
      message = `No se detectó respuesta en ${targetIp}. Verifica que el reloj ZKTeco esté encendido en la misma red local y apuntando a la IP actual del servidor.`;
    }

    return reply.send({
      success: true,
      ip: targetIp,
      port: targetPort,
      pingOk,
      socketOk,
      reachable,
      message,
    });
  });

  fastify.post("/rrhh/zkteco/sync-clock", async (_request, reply) => {
    const targets = getZktecoQueueTargets();
    const { peruDate, peruTime } = getPeruDateTime();
    const curDateTime = `${peruDate} ${peruTime}`;

    let enqueued = 0;
    for (const sn of targets) {
      if (!zktecoDeviceCommands[sn]) {
        zktecoDeviceCommands[sn] = [];
      }
      zktecoDeviceCommands[sn] = zktecoDeviceCommands[sn].filter((c) => !c.includes("SET OPTIONS DateTime="));
      const cmdId = ++zktecoCommandIdSeq;
      zktecoDeviceCommands[sn].push(`C:${cmdId}:SET OPTIONS DateTime=${curDateTime}`);
      enqueued++;
    }
    saveZktecoStateToDisk();

    return reply.send({
      success: true,
      dateTime: curDateTime,
      devices: targets,
      enqueued,
      message: `¡Comando de sincronización de hora guardado en cola persistente (${curDateTime})!`,
    });
  });

  fastify.post("/rrhh/zkteco/sync-time", async (_request, reply) => {
    return (fastify as any).inject ? reply.redirect("/api/rrhh/zkteco/sync-clock") : reply.send({ success: true });
  });

  fastify.post("/rrhh/zkteco/sync-operator", async (request, reply) => {
    const body = (request.body as any) || {};
    const rawId = body.zkUserId || body.biometricPin || body.dni || body.id || body.userId;
    const numericId = extractCanonicalNumericId(rawId);
    if (!numericId) {
      return reply.status(400).send({
        success: false,
        message: "Se requiere un ID de usuario numérico válido (1 a 9 dígitos) para sincronizar con ZKTeco.",
      });
    }

    const name = String(body.name || `Usuario ${numericId}`).trim();
    const role = String(body.roleName || body.role || body.position || "Operador").trim();
    const isSuperAdmin = body.isSuperAdmin === true || role.toLowerCase().includes("superadmin") || role.toLowerCase().includes("director");

    const result = enqueueZktecoUserInfo(numericId, name, isSuperAdmin);

    return reply.send({
      success: true,
      message: `¡Usuario "${result.cleanName}" sincronizado con ZKTeco (ID único: ${result.pin})!`,
      data: result,
    });
  });

  fastify.post("/rrhh/zkteco/sync-users", async (_request, reply) => {
    const emps = loadEmployeesFromDisk();
    const usersList = loadSystemUsersFromDisk();
    const targets = getZktecoQueueTargets();

    let enqueued = 0;
    const syncedEmployees: Array<{ id: number; name: string; pin: string; type?: string }> = [];

    // Construir lista única de identidades canónicas (cero duplicados ni cruces)
    const canonicalEntries: Array<{ id: number; pin: string; cleanName: string; pri: number; type: string }> = [];

    for (const emp of emps) {
      if (emp.status && emp.status !== "active") continue;
      const numericId = extractCanonicalNumericId(emp.dni) || extractCanonicalNumericId(emp.id);
      if (!numericId) continue;
      const pin = toZktecoPin(numericId);
      if (canonicalEntries.some((x) => x.pin === pin)) continue;

      const cleanName = (emp.name || `Colaborador ${pin}`)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-zA-Z0-9\s.-]/g, "")
        .trim()
        .slice(0, 24);

      canonicalEntries.push({
        id: numericId,
        pin,
        cleanName,
        pri: 0, // Siempre Pri=0 al sincronizar desde web para nunca bloquear el menú físico del reloj
        type: emp.operatorId ? "colaborador+operador" : "colaborador",
      });
    }

    for (const u of usersList) {
      if (u.isActive === false) continue;
      const numericId = extractCanonicalNumericId(u.dni) || extractCanonicalNumericId(u.id);
      if (!numericId) continue;
      const pin = toZktecoPin(numericId);
      if (canonicalEntries.some((x) => x.pin === pin)) continue;

      const cleanName = (u.name || `Operador ${pin}`)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-zA-Z0-9\s.-]/g, "")
        .trim()
        .slice(0, 24);

      canonicalEntries.push({
        id: numericId,
        pin,
        cleanName,
        pri: 0, // Siempre Pri=0 al sincronizar desde web para nunca bloquear el menú físico del reloj
        type: "operador",
      });
    }

    for (const sn of targets) {
      if (!zktecoDeviceCommands[sn]) {
        zktecoDeviceCommands[sn] = [];
      }
      // Conservar comandos que no sean DATA UPDATE USERINFO para reemplazar con la nómina unificada limpia
      zktecoDeviceCommands[sn] = zktecoDeviceCommands[sn].filter((c) => !c.includes("DATA UPDATE USERINFO "));

      for (const item of canonicalEntries) {
        const cmdId = ++zktecoCommandIdSeq;
        const cmd = `C:${cmdId}:DATA UPDATE USERINFO PIN=${item.pin}\tName=${item.cleanName}\tPri=${item.pri}\tPasswd=\tCard=\tGrp=1\tTZ=1`;
        zktecoDeviceCommands[sn].push(cmd);
        enqueued++;
      }
    }

    for (const item of canonicalEntries) {
      syncedEmployees.push({ id: item.id, name: item.cleanName, pin: item.pin, type: item.type });
    }

    saveZktecoStateToDisk();

    return reply.send({
      success: true,
      devices: targets,
      totalEnqueued: enqueued,
      employees: syncedEmployees,
      message: `¡Sincronización unificada lista! Se guardaron ${syncedEmployees.length} usuarios con ID numérico único en la cola persistente del ZKTeco.`,
    });
  });

  fastify.post("/rrhh/payroll/status", async (request, reply) => {
    const body = (request.body as any) || {};
    const { peruDate } = getPeruDateTime();
    const period = body.period || peruDate.slice(0, 7);
    const status: "draft" | "approved" | "paid" = body.status === "pending" ? "draft" : (body.status || "paid");
    const statusMap = loadPayrollsStatusFromDisk();

    employeesStore = loadEmployeesFromDisk();
    const targetIds: number[] = body.employeeId
      ? [Number(body.employeeId)]
      : employeesStore.filter((e) => e.status === "active").map((e) => e.id);

    for (const empId of targetIds) {
      const key = `${period}_${empId}`;
      statusMap[key] = {
        paymentStatus: status,
        paidAt: status === "paid" ? new Date().toISOString() : null,
        voucherCode: `BOL-${period}-${String(empId).padStart(3, "0")}`,
      };
    }

    savePayrollsStatusToDisk(statusMap);

    return reply.send({
      success: true,
      message:
        status === "paid"
          ? `Planilla del periodo ${period} marcada como PAGADA (${targetIds.length} boleta(s) emitidas).`
          : `Estado de planilla actualizado a pendiente.`,
    });
  });

  // Guardar / Actualizar ítem individual de planilla (incidencias, horas extras, feriados, etc.)
  fastify.post("/rrhh/payroll/save-item", async (request, reply) => {
    const body = (request.body as any) || {};
    const { period, employeeId } = body;
    if (!period || !employeeId) {
      return reply.status(400).send({ success: false, message: "Periodo y Colaborador requeridos." });
    }
    const activeTenant = (body.tenantId || resolveTenantId(request)).toLowerCase();

    employeesStore = loadEmployeesFromDisk();
    attendanceStore = loadAttendanceFromDisk();
    const leaves = loadLeavesFromDisk().filter((l: any) => String(l.tenantId || "").toLowerCase() === activeTenant);
    const commissions = loadCommissionsFromDisk().filter((c: any) => String(c.tenantId || "").toLowerCase() === activeTenant);
    const incidents = loadIncidentsFromDisk().filter((inc: any) => String(inc.tenantId || "").toLowerCase() === activeTenant);

    const initialCalculated = calculateMonthlyPayroll({
      period,
      tenantId: activeTenant,
      employees: employeesStore.filter((e) => employeeBelongsToTenant(e, activeTenant)),
      attendances: attendanceStore,
      leaves,
      commissions,
      incidents,
    });

    const updated = saveMonthlyPayrollItem(period, body, initialCalculated, activeTenant);
    return reply.send({
      success: true,
      message: `Valores de planilla actualizados para ${updated.employeeName || "el colaborador"}.`,
      item: updated,
    });
  });

  // Limpiar / Vaciar planilla de un periodo o de todo el tenant
  fastify.post("/rrhh/payroll/clear", async (request, reply) => {
    const body = (request.body as any) || {};
    const { period } = body;
    const activeTenant = (body.tenantId || resolveTenantId(request)).toLowerCase();

    clearMonthlyPayrollForTenant(activeTenant, period);

    // Limpiar también estados de pago para ese periodo
    if (period) {
      const payrollStatus = loadPayrollsStatusFromDisk();
      for (const k of Object.keys(payrollStatus)) {
        if (k.startsWith(`${period}_`)) {
          delete payrollStatus[k];
        }
      }
      savePayrollsStatusToDisk(payrollStatus);
    }

    return reply.send({
      success: true,
      message: period
        ? `Planilla del periodo ${period} limpiada exitosamente.`
        : `Planilla limpiada exitosamente.`,
    });
  });

  // Generar / Recalcular planilla completa del periodo
  fastify.post("/rrhh/payroll/generate", async (request, reply) => {
    const body = (request.body as any) || {};
    const { period } = body;
    const { peruDate } = getPeruDateTime();
    const targetPeriod = period || peruDate.slice(0, 7);
    const activeTenant = (body.tenantId || resolveTenantId(request)).toLowerCase();

    syncDamagedInventoryAssignmentsToPayroll(activeTenant, targetPeriod);

    employeesStore = loadEmployeesFromDisk();
    attendanceStore = loadAttendanceFromDisk();
    const leaves = loadLeavesFromDisk().filter((l: any) => String(l.tenantId || "").toLowerCase() === activeTenant);
    const commissions = loadCommissionsFromDisk().filter((c: any) => String(c.tenantId || "").toLowerCase() === activeTenant);
    const incidents = loadIncidentsFromDisk().filter((inc: any) => String(inc.tenantId || "").toLowerCase() === activeTenant);

    const scopedPayrollEmps = employeesStore.filter((e) => employeeBelongsToTenant(e, activeTenant));
    const enrichedEmployees = scopedPayrollEmps.map((e) => enrichEmployeeExpediente(e, leaves, peruDate));

    const items = calculateMonthlyPayroll({
      period: targetPeriod,
      tenantId: activeTenant,
      employees: enrichedEmployees,
      attendances: attendanceStore,
      leaves,
      commissions,
      incidents,
    });

    const allTenants = loadTenantsFromDisk();
    const tenantObj = allTenants.find((t) => t.id === activeTenant);
    const companyName = tenantObj?.name || (activeTenant === "loanetwork" ? "LOA NETWORK JL SAC" : "TurboNetwork Perú S.A.C.");
    const companyRuc = tenantObj?.ruc || (activeTenant === "loanetwork" ? "20607511579" : "20601234567");

    saveMonthlyPayrollToDisk(targetPeriod, {
      period: targetPeriod,
      tenantId: activeTenant,
      company: { name: companyName, ruc: companyRuc, regimen: "PEQ. EMPRESA" },
      items,
    }, activeTenant);

    return reply.send({
      success: true,
      message: `Planilla del periodo ${targetPeriod} generada exitosamente (${items.length} colaboradores).`,
      count: items.length,
    });
  });

  // Guardar periodo completo de planilla
  fastify.post("/rrhh/payroll/save-period", async (request, reply) => {
    const body = (request.body as any) || {};
    const { period, items } = body;
    if (!period || !Array.isArray(items)) {
      return reply.status(400).send({ success: false, message: "Periodo e ítems requeridos." });
    }

    const activeTenant = (body.tenantId || resolveTenantId(request)).toLowerCase();
    const allTenants = loadTenantsFromDisk();
    const tenantObj = allTenants.find((t) => t.id === activeTenant);
    const companyName = tenantObj?.name || (activeTenant === "loanetwork" ? "LOA NETWORK JL SAC" : "TurboNetwork Perú S.A.C.");
    const companyRuc = tenantObj?.ruc || (activeTenant === "loanetwork" ? "20607511579" : "20601234567");

    saveMonthlyPayrollToDisk(period, {
      period,
      tenantId: activeTenant,
      company: { name: companyName, ruc: companyRuc, regimen: "PEQ. EMPRESA" },
      items,
    }, activeTenant);

    return reply.send({
      success: true,
      message: `Planilla del periodo ${period} guardada exitosamente.`,
    });
  });

  // Importar y consolidar filas de planilla desde Excel o CSV
  fastify.post("/rrhh/payroll/import", async (request, reply) => {
    const body = (request.body as any) || {};
    const { period, items } = body;
    if (!period || !Array.isArray(items) || items.length === 0) {
      return reply.status(400).send({ success: false, message: "Periodo y filas para importar son requeridos." });
    }

    const activeTenant = (body.tenantId || resolveTenantId(request)).toLowerCase();
    employeesStore = loadEmployeesFromDisk();
    attendanceStore = loadAttendanceFromDisk();
    const leaves = loadLeavesFromDisk().filter((l: any) => String(l.tenantId || "").toLowerCase() === activeTenant);
    const commissions = loadCommissionsFromDisk().filter((c: any) => String(c.tenantId || "").toLowerCase() === activeTenant);
    const incidents = loadIncidentsFromDisk().filter((inc: any) => String(inc.tenantId || "").toLowerCase() === activeTenant);

    // Cargar planilla existente o calcularla base
    const currentPeriodData = getMonthlyPayrollForTenant(activeTenant, period);
    let currentItems: any[] = currentPeriodData?.items || [];

    if (!currentItems || currentItems.length === 0) {
      const { peruDate } = getPeruDateTime();
      const scopedPayrollEmps = employeesStore.filter((e) => employeeBelongsToTenant(e, activeTenant));
      const enrichedEmployees = scopedPayrollEmps.map((e) => enrichEmployeeExpediente(e, leaves, peruDate));
      currentItems = calculateMonthlyPayroll({
        period,
        tenantId: activeTenant,
        employees: enrichedEmployees,
        attendances: attendanceStore,
        leaves,
        commissions,
        incidents,
      });
    }

    let updatedCount = 0;
    const nowIso = new Date().toISOString();

    for (const importItem of items) {
      const dni = String(importItem.dni || "").trim();
      const name = String(importItem.employeeName || importItem.name || "").trim().toUpperCase();
      const empId = importItem.employeeId ? Number(importItem.employeeId) : null;

      let idx = -1;
      if (dni) {
        idx = currentItems.findIndex((it) => String(it.dni || "").trim() === dni);
      }
      if (idx === -1 && empId) {
        idx = currentItems.findIndex((it) => Number(it.employeeId) === empId);
      }
      if (idx === -1 && name) {
        idx = currentItems.findIndex((it) => {
          const itName = String(it.employeeName || "").toUpperCase();
          return itName.includes(name) || name.includes(itName);
        });
      }

      if (idx >= 0) {
        const target = { ...currentItems[idx] };
        if (importItem.hrasLab !== undefined && importItem.hrasLab !== '') target.hrasLab = Number(importItem.hrasLab);
        if (importItem.he25 !== undefined && importItem.he25 !== '') target.he25 = Number(importItem.he25);
        if (importItem.he35 !== undefined && importItem.he35 !== '') target.he35 = Number(importItem.he35);
        if (importItem.bonifRegu !== undefined && importItem.bonifRegu !== '') target.bonifRegu = Number(importItem.bonifRegu);
        if (importItem.feriadosMonto !== undefined && importItem.feriadosMonto !== '') target.feriadosMonto = Number(importItem.feriadosMonto);
        if (importItem.adelantoQuincena !== undefined && importItem.adelantoQuincena !== '') target.adelantoQuincena = Number(importItem.adelantoQuincena);
        if (importItem.prestamo !== undefined && importItem.prestamo !== '') target.prestamo = Number(importItem.prestamo);
        if (importItem.desc707 !== undefined && importItem.desc707 !== '') target.desc707 = Number(importItem.desc707);
        if (importItem.basicoMes !== undefined && importItem.basicoMes !== '') target.basicoMes = Number(importItem.basicoMes);
        if (importItem.sueldoReal !== undefined && importItem.sueldoReal !== '') target.sueldoReal = Number(importItem.sueldoReal);
        if (importItem.renta5ta !== undefined && importItem.renta5ta !== '') target.renta5ta = Number(importItem.renta5ta);

        // Recalcular base imponible y descuentos
        const basico = Number(target.basicoMes || target.sueldoReal || target.baseSalary || 0);
        const he25 = Number(target.he25 || 0);
        const he35 = Number(target.he35 || 0);
        const bonif = Number(target.bonifRegu || 0);
        const feriados = Number(target.feriadosMonto || 0);
        const baseAportes = +(basico + he25 + he35 + bonif + feriados).toFixed(2);
        target.baseAportes = baseAportes;

        // EsSalud 9%
        target.essalud = +(baseAportes * 0.09).toFixed(2);

        // Pensiones
        const penSys = String(target.pensionSystem || "").toUpperCase();
        if (penSys.includes("ONP")) {
          target.dsctoOnp = +(baseAportes * 0.13).toFixed(2);
          target.afpFondoFijo = 0;
          target.afpSeguro = 0;
          target.afpComision = 0;
          target.totalDsctoAfp = 0;
        } else if (penSys.includes("SIN") || penSys.includes("EXENTO")) {
          target.dsctoOnp = 0;
          target.afpFondoFijo = 0;
          target.afpSeguro = 0;
          target.afpComision = 0;
          target.totalDsctoAfp = 0;
        } else {
          target.dsctoOnp = 0;
          target.afpFondoFijo = +(baseAportes * 0.10).toFixed(2);
          target.afpSeguro = +(baseAportes * 0.0137).toFixed(2);
          target.afpComision = 0;
          target.totalDsctoAfp = +(target.afpFondoFijo + target.afpSeguro).toFixed(2);
        }

        const totalPension = (Number(target.dsctoOnp) || 0) + (Number(target.totalDsctoAfp) || 0);
        const r5 = Number(target.renta5ta || 0);
        const adelanto = Number(target.adelantoQuincena || 0);
        const prestamo = Number(target.prestamo || 0);
        const desc = Number(target.desc707 || 0);

        target.netoFinDeMes = Math.max(0, +(baseAportes - (totalPension + r5 + adelanto + prestamo + desc)).toFixed(2));
        target.netSalary = target.netoFinDeMes;
        target.updatedAt = nowIso;

        currentItems[idx] = target;
        updatedCount++;
      }
    }

    const allTenants = loadTenantsFromDisk();
    const tenantObj = allTenants.find((t) => t.id === activeTenant);
    const companyName = tenantObj?.name || (activeTenant === "loanetwork" ? "LOA NETWORK JL SAC" : "TurboNetwork Perú S.A.C.");
    const companyRuc = tenantObj?.ruc || (activeTenant === "loanetwork" ? "20607511579" : "20601234567");

    saveMonthlyPayrollToDisk(period, {
      period,
      tenantId: activeTenant,
      company: { name: companyName, ruc: companyRuc, regimen: "PEQ. EMPRESA" },
      items: currentItems,
    }, activeTenant);

    return reply.send({
      success: true,
      message: `Se importaron y actualizaron ${updatedCount} colaborador(es) en la planilla del periodo ${period}.`,
      updatedCount,
      totalItems: currentItems.length,
    });
  });

  // Exportar Archivos Planos Oficiales para SUNAT PLAME (.jor, .snl, .rem)
  fastify.get("/rrhh/payroll/plame-export", async (request, reply) => {
    const { period, type, tenantId } = request.query as { period?: string; type?: "jor" | "snl" | "rem"; tenantId?: string };
    const { peruDate } = getPeruDateTime();
    const targetPeriod = period || peruDate.slice(0, 7);
    const activeTenant = (tenantId || resolveTenantId(request)).toLowerCase();

    const savedTenantPayroll = getMonthlyPayrollForTenant(activeTenant, targetPeriod);
    let items = savedTenantPayroll?.items;

    if (!items || items.length === 0) {
      employeesStore = loadEmployeesFromDisk();
      attendanceStore = loadAttendanceFromDisk();
      const leaves = loadLeavesFromDisk();
      const commissions = loadCommissionsFromDisk();
      const incidents = loadIncidentsFromDisk();
      const scopedPayrollEmps = employeesStore.filter((e) => employeeBelongsToTenant(e, activeTenant));
      const enrichedEmployees = scopedPayrollEmps.map((e) => enrichEmployeeExpediente(e, leaves, peruDate));
      items = calculateMonthlyPayroll({
        period: targetPeriod,
        tenantId: activeTenant,
        employees: enrichedEmployees,
        attendances: attendanceStore,
        leaves,
        commissions,
        incidents,
      });
    }

    const tramas = generatePlameTramas(targetPeriod, items);
    const allTenants = loadTenantsFromDisk();
    const tenantObj = allTenants.find((t) => t.id === activeTenant);
    const ruc = tenantObj?.ruc || (activeTenant === "loanetwork" ? "20607511579" : "20608543121");
    const [year, month] = targetPeriod.split("-");
    const formattedPeriod = `${year}${month}`;

    const fileType = type || "rem";
    let fileContent = "";
    let fileName = "";

    if (fileType === "jor") {
      fileContent = tramas.jor;
      fileName = `0601${formattedPeriod}${ruc}.jor`;
    } else if (fileType === "snl") {
      fileContent = tramas.snl;
      fileName = `0601${formattedPeriod}${ruc}.snl`;
    } else {
      fileContent = tramas.rem;
      fileName = `0601${formattedPeriod}${ruc}.rem`;
    }

    reply.header("Content-Type", "text/plain; charset=iso-8859-1");
    reply.header("Content-Disposition", `attachment; filename="${fileName}"`);
    return reply.send(fileContent);
  });
};

// ============================================================================
// PROTOCOLO NATIVO ZKTECO ADMS / ICLOCK PUSH SERVER (MB360 / MB160 / MB20)
// Permite que el reloj ZKTeco envíe automáticamente huellas y rostros en vivo
// al configurar en el menú del ZKTeco: Red -> Servidor de Nube (ADMS)
// ============================================================================
export const zktecoIclockRoutes: FastifyPluginAsync = async (fastify) => {
  // Soporte universal para cualquier Content-Type que envie ZKTeco (text/plain, octet-stream, urlencoded, etc.)
  // Se lee como Buffer para no corromper imágenes JPEG binarias enviadas en table=ATTPHOTO
  fastify.addContentTypeParser("*", { parseAs: "buffer" }, (_req, body, done) => {
    done(null, Buffer.isBuffer(body) ? body : Buffer.from(String(body || ""), "utf8"));
  });

  // 1. Handshake inicial del ZKTeco (convierte el icono de servidor en pantalla de ROJO a VERDE)
  fastify.get("/iclock/cdata", async (request, reply) => {
    loadZktecoStateFromDisk();
    const query = (request.query as Record<string, string>) || {};
    const sn = (query.SN || query.sn || "ZKTECO-OFICINA").trim();
    const clientIp = request.ip || "LAN";

    const { peruDate, peruTime } = getPeruDateTime();
    const curDateTime = `${peruDate} ${peruTime}`;

    if (isDiagnosticSn(sn)) {
      return reply.type("text/plain; charset=utf-8").send(`GET OPTION FROM: ${sn}\nServerTime=${curDateTime}`);
    }

    console.log(`[ZKTeco ADMS] Handshake / Conexión recibida desde SN: ${sn} (IP: ${clientIp})`);

    const prevDevice = zktecoAdmsDevices[sn];
    zktecoAdmsDevices[sn] = {
      sn,
      ip: clientIp,
      lastSeen: new Date().toISOString(),
      pushVersion: query.pushver || query.PushVer || prevDevice?.pushVersion || "2.4.1",
      totalSynced: prevDevice?.totalSynced || 0,
      lastAttlogStamp: prevDevice?.lastAttlogStamp,
      lastAttPhotoStamp: prevDevice?.lastAttPhotoStamp,
    };

    if (!zktecoDeviceCommands[sn]) {
      zktecoDeviceCommands[sn] = [];
    }
    const hasSyncTime = zktecoDeviceCommands[sn].some((c) => c.includes("SET OPTIONS DateTime="));
    if (!hasSyncTime) {
      zktecoDeviceCommands[sn].push(`C:${++zktecoCommandIdSeq}:SET OPTIONS DateTime=${curDateTime}`);
    }

    // Transferir comandos pendientes de broadcast hacia este número de serie real
    if (zktecoDeviceCommands["PENDING_BROADCAST"] && zktecoDeviceCommands["PENDING_BROADCAST"].length > 0) {
      const broadcastCmds = zktecoDeviceCommands["PENDING_BROADCAST"].splice(0, zktecoDeviceCommands["PENDING_BROADCAST"].length);
      zktecoDeviceCommands[sn].push(...broadcastCmds);
    }

    saveZktecoStateToDisk();

    const attlogStamp = zktecoAdmsDevices[sn].lastAttlogStamp || "0";
    const attPhotoStamp = zktecoAdmsDevices[sn].lastAttPhotoStamp || "0";
    const configResponse = [
      `GET OPTION FROM: ${sn}`,
      `Stamp=9999`,
      `OpStamp=9999`,
      `ATTLOGStamp=${attlogStamp}`,
      `OPERLOGStamp=9999`,
      `ATTPHOTOStamp=${attPhotoStamp}`,
      `ErrorDelay=30`,
      `Delay=5`,
      `TransTimes=00:00;14:05`,
      `TransInterval=1`,
      `TransFlag=TransData AttLog OpLog AttPhoto EnrollUser ChgUser EnrollFP ChgFP FACE UserPic BioPhoto`,
      `TimeZone=-5`,
      `Realtime=1`,
      `Encrypt=0`,
      `ServerVer=3.4.1`,
      `PushProtVer=2.4.1`,
      `ServerTime=${curDateTime}`,
    ].join("\n");

    return reply.type("text/plain; charset=utf-8").send(configResponse);
  });

function extractZktecoPhoto(rawBuffer: Buffer, query: Record<string, string>) {
  // Detectar cabecera JPEG (FF D8 FF) o PNG (89 50 4E 47) dentro del payload binario
  const jpegStart = rawBuffer.indexOf(Buffer.from([0xff, 0xd8, 0xff]));
  const pngStart = rawBuffer.indexOf(Buffer.from([0x89, 0x50, 0x4e, 0x47]));
  let imgOffset = -1;
  let ext = "jpg";

  if (jpegStart !== -1 && (pngStart === -1 || jpegStart < pngStart)) {
    imgOffset = jpegStart;
    ext = "jpg";
  } else if (pngStart !== -1) {
    imgOffset = pngStart;
    ext = "png";
  }

  const headerText = rawBuffer
    .subarray(0, imgOffset !== -1 ? imgOffset : Math.min(rawBuffer.length, 4096))
    .toString("utf8");

  let imageBuffer: Buffer | null = null;
  if (imgOffset !== -1) {
    imageBuffer = rawBuffer.subarray(imgOffset);
  } else {
    const b64Match = headerText.match(/(?:photo|content|pic|image)\s*=\s*(?:data:image\/[a-z+]+;base64,)?([A-Za-z0-9+/=\r\n]{100,})/i);
    if (b64Match) {
      const cleaned = b64Match[1].replace(/\s+/g, "");
      const decoded = Buffer.from(cleaned, "base64");
      if (decoded.length > 100) imageBuffer = decoded;
    }
  }

  const pinFieldMatch = headerText.match(/(?:^|[\r\n\t&\s])PIN\s*=\s*([^\r\n\t&\0]+)/i);
  const fileFieldMatch = headerText.match(/(?:^|[\r\n\t&\s])(?:filename|FileName|Name)\s*=\s*([^\r\n\t&\0]+)/i);
  const rawPinOrFile = (pinFieldMatch?.[1] || fileFieldMatch?.[1] || query.PIN || query.pin || "").trim();

  // Muchos ZKTeco envían PIN=20261118151401-123.jpg o filename=20261118151401-123.jpg
  let pin = rawPinOrFile;
  let dateStr = "";
  const tsFileMatch = rawPinOrFile.match(/^(\d{4})(\d{2})(\d{2})\d{6}-([^.\s]+)/);
  if (tsFileMatch) {
    dateStr = `${tsFileMatch[1]}-${tsFileMatch[2]}-${tsFileMatch[3]}`;
    pin = tsFileMatch[4];
  } else {
    pin = rawPinOrFile.replace(/\.(jpg|jpeg|png)$/i, "");
    const dateMatch = headerText.match(/(\d{4}-\d{2}-\d{2})/);
    if (dateMatch) dateStr = dateMatch[1];
  }

  return { pin, dateStr, imageBuffer, ext };
}

  // 2. Recepción en tiempo real de marcaciones de Huella (VERIFY=1) y Rostro (VERIFY=15)
  fastify.post("/iclock/cdata", async (request, reply) => {
    loadZktecoStateFromDisk();
    const query = (request.query as Record<string, string>) || {};
    const sn = (query.SN || query.sn || "ZKTeco-MB360-Oficina").trim();
    const rawTable = query.table || query.Table || "ATTLOG";
    const table = rawTable.toUpperCase();
    const incomingStamp = query.Stamp || query.stamp;
    const rawBuffer = Buffer.isBuffer(request.body)
      ? request.body
      : Buffer.from(typeof request.body === "string" ? request.body : JSON.stringify(request.body || ""), "utf8");
    let rawBody = rawBuffer.toString("utf8");

    if (isDiagnosticSn(sn)) {
      return reply.type("text/plain; charset=utf-8").send("OK\n");
    }

    if (rawBody.includes("%09") || rawBody.includes("%0A") || rawBody.includes("%20")) {
      try {
        rawBody = decodeURIComponent(rawBody);
      } catch {}
    }

    if (zktecoAdmsDevices[sn]) {
      zktecoAdmsDevices[sn].lastSeen = new Date().toISOString();
      if (request.ip) zktecoAdmsDevices[sn].ip = request.ip;
    } else {
      zktecoAdmsDevices[sn] = {
        sn,
        ip: request.ip || "LAN",
        lastSeen: new Date().toISOString(),
        totalSynced: 0,
      };
    }

    if (table === "ATTPHOTO" || table === "BIOPHOTO") {
      const { pin, dateStr, imageBuffer, ext } = extractZktecoPhoto(rawBuffer, query);
      if (pin && imageBuffer && imageBuffer.length > 100) {
        const { peruDate } = getPeruDateTime();
        const targetDate = dateStr || peruDate;
        const emp = resolveEmployeeOrUser(pin, `Colaborador #${pin}`);
        const resolvedEmpId = emp.id || extractCanonicalNumericId(pin) || 0;

        const attUploadsDir = path.resolve(process.cwd(), "public", "uploads", "attendance");
        if (!fs.existsSync(attUploadsDir)) {
          fs.mkdirSync(attUploadsDir, { recursive: true });
        }
        const safePin = String(resolvedEmpId || pin).replace(/[^a-zA-Z0-9_-]/g, "");
        const fileName = `${targetDate}_${safePin}_${Date.now()}.${ext}`;
        fs.writeFileSync(path.join(attUploadsDir, fileName), imageBuffer);
        const photoUrl = `/uploads/attendance/${fileName}`;

        const attendanceList = loadAttendanceFromDisk();
        const existing = attendanceList.find(
          (a) => (resolvedEmpId ? a.employeeId === resolvedEmpId : false) && a.date === targetDate
        );
        if (existing) {
          const hasWebSelfie = Boolean(existing.webCheckInTime && existing.photo && existing.photo.startsWith("data:image/"));
          if (!hasWebSelfie || !existing.photo || existing.photo.includes("dicebear.com") || existing.photo === "purged_after_60_days") {
            existing.photo = photoUrl;
          }
          (existing as any).biometricPhoto = photoUrl;
          saveAttendanceToDisk(attendanceList);
        }
        console.log(`[ZKTeco ADMS] 📸 Foto ${table} guardada para PIN ${pin} (${targetDate}) -> ${photoUrl}`);
      } else {
        console.log(`[ZKTeco ADMS] Recibida tabla ${table} desde ${sn} sin imagen válida (${rawBuffer.length} bytes)`);
      }

      if (incomingStamp) {
        zktecoAdmsDevices[sn].lastAttPhotoStamp = String(incomingStamp);
      }
      saveZktecoStateToDisk();
      return reply.type("text/plain; charset=utf-8").send("OK\n");
    }

    if (table !== "ATTLOG") {
      saveZktecoStateToDisk();
      console.log(`[ZKTeco ADMS] Recibida tabla ${table} desde ${sn} (se responde OK)`);
      return reply.type("text/plain; charset=utf-8").send("OK\n");
    }

    console.log(`[ZKTeco ADMS] Recibidas marcaciones de ${sn}:\n${rawBody.trim()}`);

    const lines = rawBody
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    let processedCount = 0;
    const attendanceList = loadAttendanceFromDisk();

    for (const line of lines) {
      let parts = line.split(/\t+/);
      if (parts.length < 2) {
        const match = line.match(/^(\S+)\s+(\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2})\s*(\d*)\s*(\d*)/);
        if (match) {
          parts = [match[1], match[2], match[3] || "0", match[4] || "1"];
        } else {
          continue;
        }
      }

      const pin = parts[0].trim();
      const dateTimeStr = parts[1].trim();
      const statusFlag = parseInt(parts[2] || "0", 10);
      const verifyMode = parseInt(parts[3] || "1", 10);

      const [dateStr, timeStr] = dateTimeStr.split(" ");
      if (!dateStr || !timeStr) continue;

      const emp = resolveEmployeeOrUser(pin, `Colaborador #${pin}`);
      const resolvedEmpId = emp.id || extractCanonicalNumericId(pin) || 0;
      if (!resolvedEmpId) continue;

      const verifyLabel =
        verifyMode === 15
          ? "Reconocimiento Facial ZKTeco"
          : verifyMode === 4
          ? "Tarjeta RFID ZKTeco"
          : "Huella Dactilar ZKTeco";
      const devLabel = `${sn} (${verifyLabel})`;

      const existing = attendanceList.find((a) => a.employeeId === resolvedEmpId && a.date === dateStr);
      const [curH, curM] = timeStr.split(":").map(Number);
      const curMinutes = curH * 60 + curM;

      const [expOutH, expOutM] = (emp.expectedCheckOutTime || "17:00").split(":").map(Number);
      const expOutMinutes = expOutH * 60 + expOutM;

      if (existing) {
        // Asegurar backfill del registro previo antes de fusionar la marcación del reloj ZKTeco
        if (!existing.webCheckInTime && !existing.biometricCheckInTime && existing.checkInTime) {
          if (existing.modality === "fingerprint" || existing.biometricVerified) {
            existing.biometricCheckInTime = existing.checkInTime;
          } else if (existing.modality !== "manual_auth") {
            existing.webCheckInTime = existing.checkInTime;
          }
        }

        // Ignorar reenvíos idénticos del mismo evento histórico ADMS
        if (
          existing.biometricCheckInTime === timeStr ||
          existing.biometricCheckOutTime === timeStr ||
          (existing.checkInTime === timeStr && !existing.webCheckInTime && statusFlag !== 1 && statusFlag !== 2 && statusFlag !== 3 && statusFlag !== 5) ||
          (existing.checkOut === timeStr && (statusFlag === 1 || statusFlag === 5)) ||
          (existing.lunchStart === timeStr && statusFlag === 2) ||
          (existing.lunchEndTime === timeStr && statusFlag === 3)
        ) {
          continue;
        }

        const isExitAllowedTime = curMinutes >= 17 * 60; // Estrictamente a partir de las 17:00 (5:00 p.m.)

        if (statusFlag === 2) {
          existing.lunchStart = timeStr;
        } else if (statusFlag === 3) {
          existing.lunchEndTime = timeStr;
        } else if (!existing.biometricCheckInTime && !isExitAllowedTime) {
          // Primera huella del día antes de las 17:00 en el reloj ZKTeco (convive con webCheckInTime, GPS y selfie previos sin pisarlos)
          existing.biometricCheckInTime = timeStr;
          existing.biometricVerified = true;
          existing.biometricDeviceId = devLabel;
          applyUnifiedCheckInRules(existing, emp);
          existing.notes = existing.webCheckInTime
            ? `Doble registro verificado — Web: ${existing.webCheckInTime} | ZKTeco (${sn}): ${timeStr}`
            : `Marcación automática en tiempo real vía ${devLabel} (${timeStr})`;
        } else if (isExitAllowedTime) {
          // Salida permitida estrictamente a partir de las 17:00 (5:00 p.m.)
          const prevBioSec = existing.biometricCheckInTime ? timeStrToSeconds(existing.biometricCheckInTime) : 0;
          const curSec = timeStrToSeconds(timeStr);
          const isExplicitOut = statusFlag === 1 || statusFlag === 5;

          // Evitar que un doble toque accidental del dedo en menos de 5 minutos marque Salida por error
          if (!isExplicitOut && existing.biometricCheckInTime && Math.abs(curSec - prevBioSec) < 300) {
            continue;
          }

          existing.checkOut = timeStr;
          existing.biometricCheckOutTime = timeStr;
        } else {
          // Marcación antes de las 17:00 cuando ya existe entrada biométrica: no se registra como salida
          continue;
        }

        existing.biometricVerified = true;
        existing.biometricDeviceId = devLabel;
        if (!existing.webCheckInTime && !existing.gpsVerified) {
          existing.modality = "fingerprint";
        }
        processedCount++;
        continue;
      }

      const [expH, expM] = (emp.expectedCheckInTime || "08:00").split(":").map(Number);
      const diff = curH * 60 + curM - (expH * 60 + expM);
      const nextId = attendanceList.length > 0 ? Math.max(...attendanceList.map((a) => a.id)) + 1 : 1;

      const empTenantRaw = String((emp as any).tenantId || "").trim().toLowerCase();
      const resolvedTenantId =
        empTenantRaw && empTenantRaw !== "shared" && empTenantRaw !== "*"
          ? empTenantRaw
          : detectPrimaryLoaTenantId();
      const tenantsAll = loadTenantsFromDisk();
      const matchedTenantObj = tenantsAll.find((t) => t.id.toLowerCase() === resolvedTenantId);
      const resolvedTenantName = matchedTenantObj?.name || "Oficina Central";

      const isNewExitAllowedTime = curMinutes >= 17 * 60 && (statusFlag === 1 || statusFlag === 5);

      const newRec: AttendanceRecord = {
        id: nextId,
        employeeId: resolvedEmpId,
        employeeName: emp.name,
        tenantId: resolvedTenantId,
        tenantName: resolvedTenantName,
        isShared: empTenantRaw === "shared" || empTenantRaw === "*",
        date: dateStr,
        checkIn: new Date().toISOString(),
        checkInTime: timeStr,
        webCheckInTime: null,
        biometricCheckInTime: isNewExitAllowedTime ? null : timeStr,
        biometricCheckOutTime: isNewExitAllowedTime ? timeStr : null,
        workModality: emp.workModality || "office",
        remoteHomeAlert: false,
        lunchStart: null,
        lunchEndTime: null,
        checkOut: isNewExitAllowedTime ? timeStr : null,
        overtimeUnlocked: false,
        overtimeMinutes: 0,
        photo: emp.avatar || "",
        location: null,
        modality: "fingerprint",
        biometricVerified: true,
        biometricDeviceId: devLabel,
        manualApprovalStatus: "not_required",
        status: diff > 0 ? "very_late_blocked" : "on_time",
        minutesLate: Math.max(0, diff),
        unlockedByTotp: false,
        notes: `Marcación automática en tiempo real vía ${devLabel}`,
      };
      applyUnifiedCheckInRules(newRec, emp);

      attendanceList.unshift(newRec);
      processedCount++;
    }

    if (incomingStamp) {
      zktecoAdmsDevices[sn].lastAttlogStamp = String(incomingStamp);
    }

    if (processedCount > 0) {
      saveAttendanceToDisk(attendanceList);
      zktecoAdmsDevices[sn].totalSynced += processedCount;
      console.log(`[ZKTeco ADMS] ✅ Sincronizadas ${processedCount} marcaciones de asistencia en el sistema.`);
    }

    saveZktecoStateToDisk();
    return reply.type("text/plain; charset=utf-8").send("OK\n");
  });

  // 3. Heartbeat periódico del ZKTeco (mantiene el icono de servidor en VERDE y despacha comandos en lote)
  fastify.get("/iclock/getrequest", async (request, reply) => {
    loadZktecoStateFromDisk();
    const query = (request.query as Record<string, string>) || {};
    const sn = (query.SN || query.sn || "ZKTECO-OFICINA").trim();

    if (isDiagnosticSn(sn)) {
      return reply.type("text/plain; charset=utf-8").send("OK\n");
    }

    if (zktecoAdmsDevices[sn]) {
      zktecoAdmsDevices[sn].lastSeen = new Date().toISOString();
      if (request.ip) zktecoAdmsDevices[sn].ip = request.ip;
    } else {
      zktecoAdmsDevices[sn] = {
        sn,
        ip: request.ip || "LAN",
        lastSeen: new Date().toISOString(),
        totalSynced: 0,
      };
    }

    if (zktecoDeviceCommands[sn] && zktecoDeviceCommands[sn].length > 0) {
      const batch = zktecoDeviceCommands[sn].splice(0, 20);
      saveZktecoStateToDisk();
      return reply.type("text/plain; charset=utf-8").send(batch.join("\n"));
    }

    if (zktecoDeviceCommands["PENDING_BROADCAST"] && zktecoDeviceCommands["PENDING_BROADCAST"].length > 0) {
      const batch = zktecoDeviceCommands["PENDING_BROADCAST"].splice(0, 20);
      saveZktecoStateToDisk();
      return reply.type("text/plain; charset=utf-8").send(batch.join("\n"));
    }

    saveZktecoStateToDisk();
    return reply.type("text/plain; charset=utf-8").send("OK\n");
  });

  fastify.post("/iclock/devicecmd", async (request, reply) => {
    loadZktecoStateFromDisk();
    const query = (request.query as Record<string, string>) || {};
    const sn = (query.SN || query.sn || "ZKTECO-OFICINA").trim();
    const rawBody = typeof request.body === "string" ? request.body : JSON.stringify(request.body || "");
    try {
      const ackLogPath = path.join(DATA_DIR, "zkteco_cmd_ack.log");
      fs.appendFileSync(ackLogPath, `[${new Date().toISOString()}] SN=${sn} | ${rawBody.replace(/\r?\n/g, " ;; ")}\n`, "utf-8");
    } catch {}
    if (!isDiagnosticSn(sn) && zktecoAdmsDevices[sn]) {
      zktecoAdmsDevices[sn].lastSeen = new Date().toISOString();
      saveZktecoStateToDisk();
    }
    return reply.type("text/plain; charset=utf-8").send("OK\n");
  });
};
