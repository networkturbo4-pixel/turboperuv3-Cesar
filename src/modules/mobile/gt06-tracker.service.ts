import net from "net";
import { loadTenantsFromDisk } from "../tenants/tenants.service";
import {
  broadcastTelemetryEvent,
  broadcastTelemetryEventToAllTenants,
  getTelemetryHistory,
  getTrackerSyntheticUserId,
  loadJsonArray,
  recordHardwareTrackerLocation,
  saveJsonArray,
} from "./telemetry.service";

export interface Gt06ParsedLocation {
  timestamp: string;
  satellites: number;
  latitude: number;
  longitude: number;
  speedKmh: number;
  heading: number;
  gpsValid: boolean;
  ignition?: boolean;
}

export interface Gt06ParsedAlarm {
  location: Gt06ParsedLocation | null;
  terminalInfo: number;
  voltageLevel: number;
  gsmSignal: number;
  alarmCode: number;
  alarmType: string;
  alarmTitle: string;
  severity: "critical" | "warning" | "info";
  ignition: boolean;
  relayCut: boolean;
  charging: boolean;
  armed: boolean;
}

export interface Gt06TrackerSessionInfo {
  imei: string;
  remoteAddress: string;
  connectedAt: string;
  lastSeenAt: string;
  lastPacketType: string;
  tenantId?: string;
  crewId?: string;
  crewName?: string;
  vehiclePlate?: string;
  vehicleName?: string;
  vehicleType?: "auto" | "moto" | "camioneta";
  batteryLevel?: number;
  externalVoltageV?: number;
  gsmSignal?: number;
  ignition?: boolean;
  relayCut?: boolean;
  charging?: boolean;
  armed?: boolean;
  doorOpen?: boolean;
  satellites?: number;
  lastLat?: number;
  lastLng?: number;
  lastSpeedKmh?: number;
  odometerKm?: number;
  nextMaintenanceKm?: number;
  idleMinutes?: number;
  lastAlarmType?: string;
  lastAlarmAt?: string;
  iccid?: string;
  simPhone?: string;
  monitorPhone?: string;
  online: boolean;
}

export interface Gt06AlertRecord {
  id: string;
  imei: string;
  crewId?: string;
  crewName?: string;
  vehiclePlate?: string;
  type: string;
  code?: number;
  title: string;
  message: string;
  severity: "critical" | "warning" | "info";
  latitude?: number;
  longitude?: number;
  speedKmh?: number;
  externalVoltageV?: number;
  acknowledged: boolean;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
  createdAt: string;
}

export interface Gt06CommandRecord {
  id: string;
  serverFlag: number;
  imei: string;
  crewId?: string;
  crewName?: string;
  vehiclePlate?: string;
  action: string;
  label: string;
  command: string;
  sentBy: string;
  sentAt: string;
  status: "sent" | "queued_offline" | "replied" | "error";
  response?: string;
  repliedAt?: string;
  errorMessage?: string;
}

export interface Gt06GeofenceRecord {
  id: string;
  name: string;
  type: "base" | "almacen" | "cobertura" | "cliente" | "restringida";
  latitude: number;
  longitude: number;
  radiusMeters: number;
  alertOnEnter: boolean;
  alertOnExit: boolean;
  active: boolean;
  createdBy?: string;
  createdAt: string;
}

export interface Gt06FleetRules {
  maxSpeedKmh: number;
  maxIdleMinutes: number;
  workHoursEnabled: boolean;
  workHoursStart: string;
  workHoursEnd: string;
  lowVoltageThresholdV: number;
  maintenanceIntervalKm: number;
  enableSoundAlerts: boolean;
  updatedBy?: string;
  updatedAt?: string;
}

export interface Gt06VehicleMetrics {
  imei: string;
  odometerKm: number;
  lastMaintenanceKm: number;
  nextMaintenanceKm: number;
  externalVoltageV?: number;
  relayCut?: boolean;
  simPhone?: string;
  monitorPhone?: string;
  lastLat?: number;
  lastLng?: number;
  updatedAt: string;
}

export interface Gt06DailySummary {
  imei: string;
  crewId?: string;
  crewName: string;
  vehiclePlate?: string;
  date: string;
  pointsCount: number;
  distanceKm: number;
  maxSpeedKmh: number;
  avgSpeedKmh: number;
  drivingMinutes: number;
  idleMinutes: number;
  stopsCount: number;
  alertsCount: number;
  criticalAlertsCount: number;
  odometerKm: number;
  nextMaintenanceKm: number;
}

interface CrewRecord {
  id: string;
  name: string;
  vehicleName?: string;
  vehiclePlate?: string;
  vehicleType?: "auto" | "moto" | "camioneta";
  trackerImei?: string;
}

export const DEFAULT_FLEET_RULES: Gt06FleetRules = {
  maxSpeedKmh: 90,
  maxIdleMinutes: 15,
  workHoursEnabled: false,
  workHoursStart: "07:00",
  workHoursEnd: "20:00",
  lowVoltageThresholdV: 11.6,
  maintenanceIntervalKm: 5000,
  enableSoundAlerts: true,
};

const ALERTS_FILE = "gt06_alerts.json";
const COMMANDS_FILE = "gt06_command_logs.json";
const GEOFENCES_FILE = "gt06_geofences.json";
const RULES_FILE = "gt06_fleet_rules.json";
const METRICS_FILE = "gt06_vehicle_metrics.json";

// Mapa estándar de códigos de alarma GT06 / Jimi VL103M (paquete 0x16 / 0x26)
const GT06_ALARM_CATALOG: Record<
  number,
  { type: string; title: string; severity: "critical" | "warning" | "info" }
> = {
  0x00: { type: "normal", title: "Estado normal", severity: "info" },
  0x01: { type: "sos", title: "Botón de Pánico (SOS)", severity: "critical" },
  0x02: { type: "power_cut", title: "Corte de Energía / Sabotaje", severity: "critical" },
  0x03: { type: "vibration", title: "Alerta de Vibración / Golpe", severity: "warning" },
  0x04: { type: "geofence_enter", title: "Entrada a Geocerca (GPS)", severity: "info" },
  0x05: { type: "geofence_exit", title: "Salida de Geocerca (GPS)", severity: "warning" },
  0x06: { type: "overspeed", title: "Exceso de Velocidad", severity: "warning" },
  0x09: { type: "tow_theft", title: "Alerta de Remolque / Robo", severity: "critical" },
  0x0a: { type: "gps_blind_enter", title: "Entrada a Zona Ciega GPS", severity: "warning" },
  0x0b: { type: "gps_blind_exit", title: "Salida de Zona Ciega GPS", severity: "info" },
  0x0c: { type: "power_on", title: "Encendido / Reinicio de GPS", severity: "info" },
  0x0d: { type: "gps_first_fix", title: "Primera Señal GPS Fijada", severity: "info" },
  0x0e: { type: "low_ext_battery", title: "Batería Externa Baja", severity: "warning" },
  0x0f: { type: "deep_low_voltage", title: "Protección por Voltaje Crítico", severity: "critical" },
  0x10: { type: "tamper_case", title: "Manipulación / Apertura de Carcasa", severity: "critical" },
  0x11: { type: "low_internal_battery", title: "Batería Interna GPS Baja", severity: "warning" },
  0x13: { type: "fatigue_driving", title: "Alerta de Conducción por Fatiga", severity: "warning" },
  0x14: { type: "door_open", title: "Apertura de Puerta", severity: "warning" },
  0x15: { type: "shutdown", title: "Apagado de Dispositivo GPS", severity: "warning" },
  0x26: { type: "ble_away", title: "Alejamiento de Zona Bluetooth", severity: "info" },
  0x27: { type: "wire_cut", title: "Corte de Cableado Detectado", severity: "critical" },
  0x28: { type: "offline_alert", title: "Desconexión Solicitada", severity: "info" },
  0x29: { type: "harsh_acceleration", title: "Aceleración Brusca", severity: "warning" },
  0x2a: { type: "harsh_braking", title: "Frenado Brusco", severity: "warning" },
  0x2b: { type: "sharp_turn", title: "Giro Brusco", severity: "warning" },
  0x2c: { type: "crash", title: "Posible Colisión / Impacto Fuerte", severity: "critical" },
};

// Tabla CRC-16/X.25 (ITU / CCITT) estándar del protocolo Jimi/Concox GT06 (VL103M)
const CRC16_ITU_TABLE = new Uint16Array([
  0x0000, 0x1189, 0x2312, 0x329b, 0x4624, 0x57ad, 0x6536, 0x74bf,
  0x8c48, 0x9dc1, 0xaf5a, 0xbed3, 0xca6c, 0xdbe5, 0xe97e, 0xf8f7,
  0x1081, 0x0108, 0x3393, 0x221a, 0x56a5, 0x472c, 0x75b7, 0x643e,
  0x9cc9, 0x8d40, 0xbfdb, 0xae52, 0xdaed, 0xcb64, 0xf9ff, 0xe876,
  0x2102, 0x308b, 0x0210, 0x1399, 0x6726, 0x76af, 0x4434, 0x55bd,
  0xad4a, 0xbcc3, 0x8e58, 0x9fd1, 0xeb6e, 0xfae7, 0xc87c, 0xd9f5,
  0x3183, 0x200a, 0x1291, 0x0318, 0x77a7, 0x662e, 0x54b5, 0x453c,
  0xbdcb, 0xac42, 0x9ed9, 0x8f50, 0xfbef, 0xea66, 0xd8fd, 0xc974,
  0x4204, 0x538d, 0x6116, 0x709f, 0x0420, 0x15a9, 0x2732, 0x36bb,
  0xce4c, 0xdfc5, 0xed5e, 0xfcd7, 0x8868, 0x99e1, 0xab7a, 0xbaf3,
  0x5285, 0x430c, 0x7197, 0x601e, 0x14a1, 0x0528, 0x37b3, 0x263a,
  0xdecd, 0xcf44, 0xfddf, 0xec56, 0x98e9, 0x8960, 0xbbfb, 0xaa72,
  0x6306, 0x728f, 0x4014, 0x519d, 0x2522, 0x34ab, 0x0630, 0x17b9,
  0xef4e, 0xfec7, 0xcc5c, 0xddd5, 0xa96a, 0xb8e3, 0x8a78, 0x9bf1,
  0x7387, 0x620e, 0x5095, 0x411c, 0x35a3, 0x242a, 0x16b1, 0x0738,
  0xffcf, 0xee46, 0xdcdd, 0xcd54, 0xb9eb, 0xa862, 0x9af9, 0x8b70,
  0x8408, 0x9581, 0xa71a, 0xb693, 0xc22c, 0xd3a5, 0xe13e, 0xf0b7,
  0x0840, 0x19c9, 0x2b52, 0x3adb, 0x4e64, 0x5fed, 0x6d76, 0x7cff,
  0x9489, 0x8500, 0xb79b, 0xa612, 0xd2ad, 0xc324, 0xf1bf, 0xe036,
  0x18c1, 0x0948, 0x3bd3, 0x2a5a, 0x5ee5, 0x4f6c, 0x7df7, 0x6c7e,
  0xa50a, 0xb483, 0x8618, 0x9791, 0xe32e, 0xf2a7, 0xc03c, 0xd1b5,
  0x2942, 0x38cb, 0x0a50, 0x1bd9, 0x6f66, 0x7eef, 0x4c74, 0x5dfd,
  0xb58b, 0xa402, 0x9699, 0x8710, 0xf3af, 0xe226, 0xd0bd, 0xc134,
  0x39c3, 0x284a, 0x1ad1, 0x0b58, 0x7fe7, 0x6e6e, 0x5cf5, 0x4d7c,
  0xc60c, 0xd785, 0xe51e, 0xf497, 0x8028, 0x91a1, 0xa33a, 0xb2b3,
  0x4a44, 0x5bcd, 0x6956, 0x78df, 0x0c60, 0x1de9, 0x2f72, 0x3efb,
  0xd68d, 0xc704, 0xf59f, 0xe416, 0x90a9, 0x8120, 0xb3bb, 0xa232,
  0x5ac5, 0x4b4c, 0x79d7, 0x685e, 0x1ce1, 0x0d68, 0x3ff3, 0x2e7a,
  0xe70e, 0xf687, 0xc41c, 0xd595, 0xa12a, 0xb0a3, 0x8238, 0x93b1,
  0x6b46, 0x7acf, 0x4854, 0x59dd, 0x2d62, 0x3ceb, 0x0e70, 0x1ff9,
  0xf78f, 0xe606, 0xd49d, 0xc514, 0xb1ab, 0xa022, 0x92b9, 0x8330,
  0x7bc7, 0x6a4e, 0x58d5, 0x495c, 0x3de3, 0x2c6a, 0x1ef1, 0x0f78,
]);

export function crc16Itu(buf: Buffer): number {
  let fcs = 0xffff;
  for (let i = 0; i < buf.length; i++) {
    fcs = (fcs >>> 8) ^ CRC16_ITU_TABLE[(fcs ^ buf[i]) & 0xff];
  }
  return ~fcs & 0xffff;
}

export function buildGt06Ack(protocol: number, serial: number): Buffer {
  const body = Buffer.from([0x05, protocol & 0xff, (serial >> 8) & 0xff, serial & 0xff]);
  const crc = crc16Itu(body);
  return Buffer.from([
    0x78,
    0x78,
    body[0],
    body[1],
    body[2],
    body[3],
    (crc >> 8) & 0xff,
    crc & 0xff,
    0x0d,
    0x0a,
  ]);
}

export function buildGt06TimeCalibration(serial: number, now = new Date()): Buffer {
  const body = Buffer.from([
    0x0b,
    0x8a,
    now.getUTCFullYear() - 2000,
    now.getUTCMonth() + 1,
    now.getUTCDate(),
    now.getUTCHours(),
    now.getUTCMinutes(),
    now.getUTCSeconds(),
    (serial >> 8) & 0xff,
    serial & 0xff,
  ]);
  const crc = crc16Itu(body);
  return Buffer.concat([
    Buffer.from([0x78, 0x78]),
    body,
    Buffer.from([(crc >> 8) & 0xff, crc & 0xff, 0x0d, 0x0a]),
  ]);
}

// Paquete 0x80: Comando Online del Servidor hacia el GPS (GT06 / Jimi VL103M)
export function buildGt06CommandPacket(
  commandText: string,
  serverFlag: number,
  serial: number
): Buffer {
  const cleanCmd = commandText.trim();
  const cmdBytes = Buffer.from(cleanCmd, "ascii");
  const cmdContentLen = 4 + cmdBytes.length; // ServerFlag (4B) + Command ASCII
  const langBuf = Buffer.from([0x00, 0x02]); // 0x0002 = English (obligatorio en GT06/VL103M)
  const packetLen = 1 + 1 + cmdContentLen + langBuf.length + 2 + 2; // proto + cmdLen + content + lang + serial + crc

  const flagBuf = Buffer.alloc(4);
  flagBuf.writeUInt32BE(serverFlag >>> 0, 0);

  const serialBuf = Buffer.from([(serial >> 8) & 0xff, serial & 0xff]);
  const body = Buffer.concat([
    Buffer.from([packetLen & 0xff, 0x80, cmdContentLen & 0xff]),
    flagBuf,
    cmdBytes,
    langBuf,
    serialBuf,
  ]);

  const crc = crc16Itu(body);
  return Buffer.concat([
    Buffer.from([0x78, 0x78]),
    body,
    Buffer.from([(crc >> 8) & 0xff, crc & 0xff, 0x0d, 0x0a]),
  ]);
}

export function parseGt06CommandReply(
  protocol: number,
  info: Buffer
): { serverFlag: number; text: string } | null {
  if (protocol === 0x21 && info.length >= 6) {
    const serverFlag = info.readUInt32BE(0);
    const encoding = info[4];
    const content = info.subarray(5);
    let text = "";
    if (encoding === 0x02 && content.length >= 2) {
      // UTF-16BE
      const swapped = Buffer.alloc(content.length);
      for (let i = 0; i + 1 < content.length; i += 2) {
        swapped[i] = content[i + 1];
        swapped[i + 1] = content[i];
      }
      text = swapped.toString("utf16le").replace(/\0/g, "").trim();
    } else {
      text = content.toString("utf8").replace(/\0/g, "").trim();
    }
    return { serverFlag, text };
  }

  if (protocol === 0x15 && info.length >= 6) {
    const cmdLen = info[0];
    const serverFlag = info.readUInt32BE(1);
    const end = Math.min(info.length, 1 + cmdLen);
    const text = info.subarray(5, end).toString("utf8").replace(/\0/g, "").trim();
    return { serverFlag, text };
  }

  return null;
}

export function decodeBcdImei(buf: Buffer): string {
  const hex = buf.toString("hex");
  // Los dispositivos Jimi/Concox envían 8 bytes BCD (16 dígitos con un '0' inicial)
  return hex.length === 16 && hex.startsWith("0") ? hex.slice(1) : hex;
}

export function parseGt06LocationPayload(protocol: number, info: Buffer): Gt06ParsedLocation | null {
  if (info.length < 18) return null;

  const year = 2000 + info[0];
  const month = info[1];
  const day = info[2];
  const hour = info[3];
  const minute = info[4];
  const second = info[5];

  const satellites = info[6] & 0x0f;
  const rawLat = info.readUInt32BE(7);
  const rawLng = info.readUInt32BE(11);
  const speedKmh = info[15];
  const courseStatus = info.readUInt16BE(16);

  const heading = courseStatus & 0x03ff;
  const isNorth = (courseStatus & 0x0400) !== 0;
  const isWest = (courseStatus & 0x0800) !== 0;
  const gpsValid = (courseStatus & 0x1000) !== 0;

  let latitude = rawLat / 1800000.0;
  let longitude = rawLng / 1800000.0;
  if (!isNorth) latitude = -latitude;
  if (isWest) longitude = -longitude;

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
  if (Math.abs(latitude) > 90 || Math.abs(longitude) > 180) return null;

  // En paquetes 0x22 (GT06 4G / VL103M), el byte ACC suele estar tras los 8 bytes de LBS (offset 26)
  let ignition: boolean | undefined;
  if (protocol === 0x22 && info.length >= 27) {
    ignition = info[26] === 1;
  }

  let timestamp = new Date().toISOString();
  try {
    const dt = new Date(Date.UTC(year, Math.max(0, month - 1), day, hour, minute, second));
    if (!Number.isNaN(dt.getTime())) {
      timestamp = dt.toISOString();
    }
  } catch {
    // fallback now
  }

  return {
    timestamp,
    satellites,
    latitude,
    longitude,
    speedKmh,
    heading,
    gpsValid,
    ignition,
  };
}

export function parseGt06AlarmPayload(protocol: number, info: Buffer): Gt06ParsedAlarm | null {
  if (info.length < 23) return null;
  const location = parseGt06LocationPayload(protocol, info);

  // En 0x16 / 0x26, offset 18 es LBS Length (típicamente 9 en 2G o 13 en 4G)
  const lbsLen = info[18];
  let termOffset = 18 + lbsLen;
  if (lbsLen < 8 || lbsLen > 24 || termOffset + 4 > info.length) {
    // Fallback estándar GT06 (offset 27)
    termOffset = info.length >= 32 ? 27 : Math.max(18, info.length - 5);
  }

  const terminalInfo = info[termOffset] ?? 0;
  const voltageLevel = info[termOffset + 1] ?? 4;
  const gsmSignal = info[termOffset + 2] ?? 0;
  let alarmCode = info[termOffset + 3] ?? 0;

  // Si alarmCode es 0, revisar bits 5..3 de terminalInfo
  if (alarmCode === 0) {
    const bitAlarm = (terminalInfo >> 3) & 0x07;
    if (bitAlarm === 1) alarmCode = 0x03; // Vibration/Shock
    else if (bitAlarm === 2) alarmCode = 0x02; // Power Cut
    else if (bitAlarm === 3) alarmCode = 0x11; // Low Battery
    else if (bitAlarm === 4) alarmCode = 0x01; // SOS
  }

  const meta = GT06_ALARM_CATALOG[alarmCode] || {
    type: `alarm_0x${alarmCode.toString(16)}`,
    title: `Alerta GPS (0x${alarmCode.toString(16).toUpperCase()})`,
    severity: "warning" as const,
  };

  return {
    location,
    terminalInfo,
    voltageLevel,
    gsmSignal,
    alarmCode,
    alarmType: meta.type,
    alarmTitle: meta.title,
    severity: meta.severity,
    ignition: (terminalInfo & 0x02) !== 0,
    relayCut: (terminalInfo & 0x80) !== 0,
    charging: (terminalInfo & 0x04) !== 0,
    armed: (terminalInfo & 0x01) !== 0,
  };
}

export function parseGt06InfoTransmission(info: Buffer): {
  infoType: number;
  externalVoltageV?: number;
  doorOpen?: boolean;
  iccid?: string;
  statusText?: string;
} | null {
  if (info.length < 2) return null;
  const infoType = info[0];

  // 0x00: Voltaje externo (2 bytes BE en centivoltios: ej. 1265 => 12.65V)
  if (infoType === 0x00 && info.length >= 3) {
    const raw = info.readUInt16BE(1);
    const volts = Number((raw / 100).toFixed(2));
    if (volts >= 0 && volts <= 120) {
      return { infoType, externalVoltageV: volts };
    }
  }

  // 0x05: Estado de entradas I/O (puerta)
  if (infoType === 0x05 && info.length >= 2) {
    return { infoType, doorOpen: (info[1] & 0x01) !== 0 };
  }

  // 0x04: Sincronización de estado en texto ASCII
  if (infoType === 0x04) {
    const statusText = info.subarray(1).toString("utf8").replace(/\0/g, "").trim();
    const vMatch = statusText.match(/VEXT=([\d.]+)/i);
    return {
      infoType,
      statusText,
      externalVoltageV: vMatch ? Number(vMatch[1]) : undefined,
    };
  }

  // 0x0A: ICCID / IMSI / IMEI
  if (infoType === 0x0a && info.length >= 26) {
    const iccid = info.subarray(16, 26).toString("hex").toUpperCase();
    return { infoType, iccid };
  }

  return { infoType };
}

function voltageLevelToBatteryPercent(level: number): number {
  // Estándar GT06: 0=0%, 1=10%, 2=25%, 3=50%, 4=70%, 5=85%, 6=100%
  const map = [0, 10, 25, 50, 70, 85, 100];
  return map[Math.max(0, Math.min(6, level))] ?? 50;
}

function haversineMeters(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function getLimaTimeParts(now = new Date()): { dateStr: string; hhmm: string } {
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Lima",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(now);
    const get = (t: string) => parts.find((p) => p.type === t)?.value || "00";
    return {
      dateStr: `${get("year")}-${get("month")}-${get("day")}`,
      hhmm: `${get("hour")}:${get("minute")}`,
    };
  } catch {
    const iso = now.toISOString();
    return { dateStr: iso.slice(0, 10), hhmm: iso.slice(11, 16) };
  }
}

function findCrewByImeiAcrossTenants(imei: string): { tenantId: string; crew: CrewRecord } | null {
  const normalized = imei.replace(/\D/g, "");
  if (!normalized) return null;
  const tenants = loadTenantsFromDisk();
  for (const tenant of tenants) {
    const crews = loadJsonArray<CrewRecord>(tenant.id, "apartado_crews.json");
    const match = crews.find((c) => {
      const crewImei = String(c.trackerImei || "").replace(/\D/g, "");
      return Boolean(crewImei && crewImei === normalized);
    });
    if (match) {
      return { tenantId: tenant.id, crew: match };
    }
  }
  return null;
}

// Estado en memoria del servidor TCP GT06
let tcpServer: net.Server | null = null;
let listeningPort = 0;
let serverEnabled = false;
let globalServerFlagSeq = Math.floor(Date.now() / 1000) & 0x7fffffff;

const trackerSessions = new Map<string, Gt06TrackerSessionInfo>();
const activeSockets = new Map<string, { socket: net.Socket; serial: number }>();
const geofenceInsideState = new Map<string, Set<string>>();
const idleStartByImei = new Map<string, number>();
const alertCooldowns = new Map<string, number>();

function isAlertCooledDown(imei: string, alertType: string, cooldownMs: number): boolean {
  const key = `${imei}:${alertType}`;
  const last = alertCooldowns.get(key) || 0;
  if (Date.now() - last < cooldownMs) return false;
  alertCooldowns.set(key, Date.now());
  return true;
}

// ============================================================
// PERSISTENCIA: REGLAS, MÉTRICAS, ALERTAS, GEOCERCAS, COMANDOS
// ============================================================

export function getFleetRules(tenantId: string): Gt06FleetRules {
  const arr = loadJsonArray<Gt06FleetRules>(tenantId, RULES_FILE);
  if (arr.length > 0 && arr[0]) {
    return { ...DEFAULT_FLEET_RULES, ...arr[0] };
  }
  return { ...DEFAULT_FLEET_RULES };
}

export function saveFleetRules(
  tenantId: string,
  patch: Partial<Gt06FleetRules>,
  actorName: string
): Gt06FleetRules {
  const current = getFleetRules(tenantId);
  const next: Gt06FleetRules = {
    ...current,
    ...patch,
    updatedBy: actorName,
    updatedAt: new Date().toISOString(),
  };
  saveJsonArray(tenantId, RULES_FILE, [next]);
  return next;
}

export function getVehicleMetrics(tenantId: string, imei: string): Gt06VehicleMetrics {
  const normalized = imei.replace(/\D/g, "");
  const all = loadJsonArray<Gt06VehicleMetrics>(tenantId, METRICS_FILE);
  const existing = all.find((m) => m.imei === normalized);
  if (existing) return existing;
  const rules = getFleetRules(tenantId);
  return {
    imei: normalized,
    odometerKm: 0,
    lastMaintenanceKm: 0,
    nextMaintenanceKm: rules.maintenanceIntervalKm || 5000,
    updatedAt: new Date().toISOString(),
  };
}

export function updateVehicleMetrics(
  tenantId: string,
  imei: string,
  patch: Partial<Gt06VehicleMetrics>
): Gt06VehicleMetrics {
  const normalized = imei.replace(/\D/g, "");
  const all = loadJsonArray<Gt06VehicleMetrics>(tenantId, METRICS_FILE);
  const idx = all.findIndex((m) => m.imei === normalized);
  const base = idx >= 0 ? all[idx] : getVehicleMetrics(tenantId, normalized);
  const next: Gt06VehicleMetrics = {
    ...base,
    ...patch,
    imei: normalized,
    updatedAt: new Date().toISOString(),
  };
  if (idx >= 0) all[idx] = next;
  else all.push(next);
  saveJsonArray(tenantId, METRICS_FILE, all);

  const session = trackerSessions.get(normalized);
  if (session) {
    trackerSessions.set(normalized, {
      ...session,
      odometerKm: next.odometerKm,
      nextMaintenanceKm: next.nextMaintenanceKm,
      externalVoltageV: next.externalVoltageV ?? session.externalVoltageV,
      relayCut: next.relayCut ?? session.relayCut,
      simPhone: next.simPhone ?? session.simPhone,
      monitorPhone: next.monitorPhone ?? session.monitorPhone,
    });
  }
  return next;
}

export function listGt06Alerts(
  tenantId: string,
  filters?: { imei?: string; severity?: string; unacknowledgedOnly?: boolean; limit?: number }
): Gt06AlertRecord[] {
  let list = loadJsonArray<Gt06AlertRecord>(tenantId, ALERTS_FILE);
  if (filters?.imei) {
    const clean = filters.imei.replace(/\D/g, "");
    list = list.filter((a) => a.imei === clean);
  }
  if (filters?.severity && filters.severity !== "all") {
    list = list.filter((a) => a.severity === filters.severity);
  }
  if (filters?.unacknowledgedOnly) {
    list = list.filter((a) => !a.acknowledged);
  }
  const limit = Math.max(1, Math.min(500, filters?.limit || 150));
  return list.slice(0, limit);
}

export function recordGt06Alert(
  tenantId: string,
  input: Omit<Gt06AlertRecord, "id" | "acknowledged" | "createdAt">
): Gt06AlertRecord {
  const alerts = loadJsonArray<Gt06AlertRecord>(tenantId, ALERTS_FILE);
  const entry: Gt06AlertRecord = {
    id: `alm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    ...input,
    acknowledged: false,
    createdAt: new Date().toISOString(),
  };
  alerts.unshift(entry);
  saveJsonArray(tenantId, ALERTS_FILE, alerts.slice(0, 500));

  const session = trackerSessions.get(input.imei);
  if (session) {
    trackerSessions.set(input.imei, {
      ...session,
      lastAlarmType: input.title,
      lastAlarmAt: entry.createdAt,
    });
  }

  broadcastTelemetryEvent(tenantId, "tracker_alarm", entry);
  return entry;
}

export function acknowledgeGt06Alert(
  tenantId: string,
  alertId: string,
  actorName: string
): Gt06AlertRecord | null {
  const alerts = loadJsonArray<Gt06AlertRecord>(tenantId, ALERTS_FILE);
  const idx = alerts.findIndex((a) => a.id === alertId);
  if (idx < 0) return null;
  alerts[idx] = {
    ...alerts[idx],
    acknowledged: true,
    acknowledgedBy: actorName,
    acknowledgedAt: new Date().toISOString(),
  };
  saveJsonArray(tenantId, ALERTS_FILE, alerts);
  return alerts[idx];
}

export function acknowledgeAllGt06Alerts(tenantId: string, actorName: string): number {
  const alerts = loadJsonArray<Gt06AlertRecord>(tenantId, ALERTS_FILE);
  const now = new Date().toISOString();
  let count = 0;
  for (let i = 0; i < alerts.length; i++) {
    if (!alerts[i].acknowledged) {
      alerts[i] = {
        ...alerts[i],
        acknowledged: true,
        acknowledgedBy: actorName,
        acknowledgedAt: now,
      };
      count++;
    }
  }
  if (count > 0) saveJsonArray(tenantId, ALERTS_FILE, alerts);
  return count;
}

export function listGt06Geofences(tenantId: string): Gt06GeofenceRecord[] {
  return loadJsonArray<Gt06GeofenceRecord>(tenantId, GEOFENCES_FILE);
}

export function createGt06Geofence(
  tenantId: string,
  input: Omit<Gt06GeofenceRecord, "id" | "createdAt">
): Gt06GeofenceRecord {
  const list = loadJsonArray<Gt06GeofenceRecord>(tenantId, GEOFENCES_FILE);
  const entry: Gt06GeofenceRecord = {
    id: `geo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    ...input,
    createdAt: new Date().toISOString(),
  };
  list.unshift(entry);
  saveJsonArray(tenantId, GEOFENCES_FILE, list);
  return entry;
}

export function deleteGt06Geofence(tenantId: string, id: string): boolean {
  const list = loadJsonArray<Gt06GeofenceRecord>(tenantId, GEOFENCES_FILE);
  const next = list.filter((g) => g.id !== id);
  if (next.length === list.length) return false;
  saveJsonArray(tenantId, GEOFENCES_FILE, next);
  return true;
}

export function listGt06Commands(
  tenantId: string,
  imei?: string,
  limit = 100
): Gt06CommandRecord[] {
  let list = loadJsonArray<Gt06CommandRecord>(tenantId, COMMANDS_FILE);
  if (imei) {
    const clean = imei.replace(/\D/g, "");
    list = list.filter((c) => c.imei === clean);
  }
  return list.slice(0, Math.max(1, Math.min(300, limit)));
}

export function clearQueuedGt06Commands(
  tenantId: string,
  imei?: string
): { removed: number } {
  const cleanImei = imei ? imei.replace(/\D/g, "") : "";
  const logs = loadJsonArray<Gt06CommandRecord>(tenantId, COMMANDS_FILE);
  let removed = 0;
  const remaining = logs.filter((c) => {
    const matchImei = !cleanImei || c.imei === cleanImei;
    if (matchImei && c.status === "queued_offline") {
      removed += 1;
      return false;
    }
    return true;
  });
  if (removed > 0) {
    saveJsonArray(tenantId, COMMANDS_FILE, remaining);
  }
  return { removed };
}

// ============================================================
// CONSTRUCTOR DE COMANDOS PRESET VL103M / GT06
// ============================================================

export interface Gt06CommandPresetInput {
  action: string;
  customCommand?: string;
  phoneNumbers?: string[];
  speedLimitKmh?: number;
  reportMovingSec?: number;
  reportStaticSec?: number;
  recordDurationSec?: number;
  fatigueHours?: number;
  vibrationLevel?: number;
  buzzerState?: boolean;
}

export function resolveGt06PresetCommand(input: Gt06CommandPresetInput): {
  command: string;
  label: string;
} {
  switch (input.action) {
    case "relay_cut":
      return { command: "RELAY,1#", label: "Corte de Motor / Combustible" };
    case "relay_restore":
      return { command: "RELAY,0#", label: "Restablecer Motor / Combustible" };
    case "listen_in":
      return { command: "MONITOR#", label: "Activar Escucha Remota (Llamada)" };
    case "listen_off":
      return { command: "MONITOR,OFF#", label: "Finalizar Modo Escucha Remota" };
    case "callback_call": {
      const num = String((input.phoneNumbers || [])[0] || "")
        .replace(/[^\d+]/g, "")
        .trim();
      if (!num) throw new Error("Ingresa el número telefónico para recibir la llamada.");
      return { command: `CALL,${num}#`, label: `Solicitar Callback a ${num}` };
    }
    case "record_start": {
      const sec = Math.max(10, Math.min(300, Number(input.recordDurationSec) || 60));
      return { command: `RECORD,ON,${sec}#`, label: `Grabar Audio (${sec}s)` };
    }
    case "record_stop":
      return { command: "RECORD,OFF#", label: "Detener Grabación de Audio" };
    case "buzzer_on":
      return { command: "BUZZER,1#", label: "Activar Buzzer / Bocina" };
    case "buzzer_off":
      return { command: "BUZZER,0#", label: "Apagar Buzzer / Bocina" };
    case "find_vehicle":
      return { command: "FIND#", label: "Buscar Vehículo (Sonido/Luces)" };
    case "status":
      return { command: "STATUS#", label: "Consultar Estado del Equipo" };
    case "param":
      return { command: "PARAM#", label: "Consultar Parámetros" };
    case "version":
      return { command: "VERSION#", label: "Consultar Versión Firmware" };
    case "where":
      return { command: "WHERE#", label: "Solicitar Ubicación Inmediata" };
    case "gprsset":
      return { command: "GPRSSET#", label: "Consultar Configuración GPRS/APN" };
    case "reset":
      return { command: "RESET#", label: "Reiniciar GPS Remotamente" };
    case "set_sos": {
      const nums = (input.phoneNumbers || [])
        .map((n) => String(n || "").replace(/[^\d+]/g, "").trim())
        .filter(Boolean)
        .slice(0, 3);
      if (nums.length === 0) {
        throw new Error("Ingresa al menos un número telefónico SOS.");
      }
      return {
        command: `SOS,A,${nums.join(",")}#`,
        label: `Configurar Números SOS (${nums.join(", ")})`,
      };
    }
    case "set_center": {
      const num = String((input.phoneNumbers || [])[0] || "")
        .replace(/[^\d+]/g, "")
        .trim();
      if (!num) throw new Error("Ingresa un número central para escucha/control.");
      return {
        command: `CENTER,A,${num}#`,
        label: `Configurar Número Central (${num})`,
      };
    }
    case "set_overspeed": {
      const kmh = Math.max(20, Math.min(200, Number(input.speedLimitKmh) || 90));
      return {
        command: `SPEED,ON,10,${kmh},1#`,
        label: `Límite de Velocidad (${kmh} km/h)`,
      };
    }
    case "disable_overspeed":
      return { command: "SPEED,OFF#", label: "Desactivar Alerta de Velocidad" };
    case "set_timer": {
      const moving = Math.max(5, Math.min(3600, Number(input.reportMovingSec) || 15));
      const stat = Math.max(30, Math.min(7200, Number(input.reportStaticSec) || 180));
      return {
        command: `TIMER,${moving},${stat}#`,
        label: `Intervalo Reporte (${moving}s mov / ${stat}s estático)`,
      };
    }
    case "set_vibration": {
      const lvl = Math.max(1, Math.min(3, Number(input.vibrationLevel) || 2));
      return {
        command: `SENALM,ON,${lvl},1#`,
        label: `Alerta de Vibración (Nivel ${lvl})`,
      };
    }
    case "set_fatigue": {
      const hrs = Math.max(1, Math.min(12, Number(input.fatigueHours) || 4));
      return {
        command: `FATIGUE,ON,${hrs},20#`,
        label: `Alerta de Fatiga (${hrs}h continuas)`,
      };
    }
    case "custom": {
      const raw = String(input.customCommand || "").trim();
      if (!raw || raw.length > 180) {
        throw new Error("Comando personalizado inválido o demasiado largo.");
      }
      const cmd = raw.endsWith("#") ? raw : `${raw}#`;
      return { command: cmd, label: `Comando Personalizado (${cmd})` };
    }
    default:
      throw new Error(`Acción GT06 no reconocida: ${input.action}`);
  }
}

const lastCommandTenantByImei = new Map<string, string>();

export function sendGt06Command(
  tenantId: string,
  imei: string,
  presetInput: Gt06CommandPresetInput,
  sentBy: string,
  queueIfOffline = true
): Gt06CommandRecord {
  const cleanImei = imei.replace(/\D/g, "");
  if (!cleanImei) throw new Error("IMEI inválido.");

  const { command, label } = resolveGt06PresetCommand(presetInput);
  const binding = findCrewByImeiAcrossTenants(cleanImei);
  const serverFlag = ++globalServerFlagSeq >>> 0;
  lastCommandTenantByImei.set(cleanImei, tenantId);

  const entry: Gt06CommandRecord = {
    id: `cmd-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    serverFlag,
    imei: cleanImei,
    crewId: binding?.crew.id,
    crewName: binding?.crew.name,
    vehiclePlate: binding?.crew.vehiclePlate,
    action: presetInput.action,
    label,
    command,
    sentBy,
    sentAt: new Date().toISOString(),
    status: "queued_offline",
  };

  const active = activeSockets.get(cleanImei);
  if (active && !active.socket.destroyed && active.socket.writable) {
    try {
      active.serial = (active.serial + 1) & 0xffff;
      const packet = buildGt06CommandPacket(command, serverFlag, active.serial);
      active.socket.write(packet);
      entry.status = "sent";
      console.log(
        `📤 [GPS-VL103M] Comando 0x80 enviado IMEI=${cleanImei} cmd="${command}" hex=${packet.toString("hex")}`
      );
    } catch (err: any) {
      entry.status = "error";
      entry.errorMessage = err?.message || "Error al escribir en socket TCP";
    }
  } else if (!queueIfOffline) {
    entry.status = "error";
    entry.errorMessage = "El rastreador GPS está desconectado (offline).";
  }

  const logs = loadJsonArray<Gt06CommandRecord>(tenantId, COMMANDS_FILE);
  logs.unshift(entry);
  saveJsonArray(tenantId, COMMANDS_FILE, logs.slice(0, 300));

  broadcastTelemetryEvent(tenantId, "tracker_command", entry);
  return entry;
}

function flushQueuedCommandsForImei(tenantId: string, imei: string): void {
  const active = activeSockets.get(imei);
  if (!active || active.socket.destroyed || !active.socket.writable) return;

  const logs = loadJsonArray<Gt06CommandRecord>(tenantId, COMMANDS_FILE);
  let changed = false;

  // Enviar en orden cronológico (los más antiguos primero)
  for (let i = logs.length - 1; i >= 0; i--) {
    const cmd = logs[i];
    if (cmd.imei === imei && cmd.status === "queued_offline") {
      try {
        active.serial = (active.serial + 1) & 0xffff;
        const packet = buildGt06CommandPacket(cmd.command, cmd.serverFlag, active.serial);
        active.socket.write(packet);
        logs[i] = { ...cmd, status: "sent", sentAt: new Date().toISOString() };
        changed = true;
      } catch {
        // se reintentará en la siguiente reconexión
      }
    }
  }

  if (changed) {
    saveJsonArray(tenantId, COMMANDS_FILE, logs);
    broadcastTelemetryEvent(tenantId, "tracker_command", { imei, flushed: true });
  }
}

export function inferRelayActionFromReply(
  responseText: string
): "relay_cut" | "relay_restore" | null {
  const text = String(responseText || "").toLowerCase();
  if (!text) return null;
  if (
    text.includes("restore fuel") ||
    text.includes("fuel supply to resume") ||
    text.includes("cancelled the command of cutting-off") ||
    text.includes("fuel supply is on") ||
    text.includes("resume oil") ||
    text.includes("relay,0")
  ) {
    return "relay_restore";
  }
  if (
    text.includes("cut off the fuel") ||
    text.includes("cut oil") ||
    text.includes("fuel supply cut") ||
    text.includes("relay,1")
  ) {
    return "relay_cut";
  }
  return null;
}

export function findMatchingSentCommandIndex(
  logs: Gt06CommandRecord[],
  imei: string,
  serverFlag: number,
  responseText: string
): number {
  // 1. Coincidencia exacta por serverFlag (si el equipo lo devolvió distinto de 0)
  if (serverFlag) {
    const exactIdx = logs.findIndex(
      (c) => c.imei === imei && c.serverFlag === serverFlag && c.status === "sent"
    );
    if (exactIdx >= 0) return exactIdx;
  }

  // 2. Coincidencia semántica para respuestas de relé (FIFO: el más antiguo pendiente)
  const inferredAction = inferRelayActionFromReply(responseText);
  if (inferredAction) {
    for (let i = logs.length - 1; i >= 0; i--) {
      const c = logs[i];
      if (c.imei === imei && c.status === "sent" && c.action === inferredAction) {
        return i;
      }
    }
  }

  // 3. Fallback FIFO: el comando 'sent' más antiguo sin respuesta para este IMEI
  for (let i = logs.length - 1; i >= 0; i--) {
    const c = logs[i];
    if (c.imei === imei && c.status === "sent") {
      return i;
    }
  }

  return -1;
}

function recordCommandReply(
  tenantId: string,
  imei: string,
  serverFlag: number,
  responseText: string
): void {
  const logs = loadJsonArray<Gt06CommandRecord>(tenantId, COMMANDS_FILE);
  const now = new Date().toISOString();

  const idx = findMatchingSentCommandIndex(logs, imei, serverFlag, responseText);

  // Sincronizar bandera real de corte de motor según la respuesta del GPS
  const inferredAction = inferRelayActionFromReply(responseText);
  const lowerReply = String(responseText || "").toLowerCase();
  if (
    inferredAction === "relay_cut" &&
    (lowerReply.includes("success") || lowerReply.includes("already"))
  ) {
    updateVehicleMetrics(tenantId, imei, { relayCut: true });
    const prevSession = trackerSessions.get(imei);
    if (prevSession) {
      trackerSessions.set(imei, { ...prevSession, relayCut: true });
    }
  } else if (
    inferredAction === "relay_restore" &&
    (lowerReply.includes("success") ||
      lowerReply.includes("already") ||
      lowerReply.includes("cancelled") ||
      lowerReply.includes("fuel supply is on"))
  ) {
    updateVehicleMetrics(tenantId, imei, { relayCut: false });
    const prevSession = trackerSessions.get(imei);
    if (prevSession) {
      trackerSessions.set(imei, { ...prevSession, relayCut: false });
    }
  }

  if (idx >= 0) {
    logs[idx] = {
      ...logs[idx],
      status: "replied",
      response: responseText,
      repliedAt: now,
    };
    saveJsonArray(tenantId, COMMANDS_FILE, logs);
    broadcastTelemetryEvent(tenantId, "tracker_command_reply", logs[idx]);
  }
}

// ============================================================
// INTELIGENCIA DE FLOTA: GEOCERCAS, RALENTÍ, ODÓMETRO, HORARIOS
// ============================================================

function evaluateFleetIntelligence(
  tenantId: string,
  imei: string,
  crew: CrewRecord,
  parsed: Gt06ParsedLocation,
  session: Gt06TrackerSessionInfo | undefined
): void {
  const rules = getFleetRules(tenantId);

  // 1. Odómetro acumulado + mantenimiento preventivo
  const metrics = getVehicleMetrics(tenantId, imei);
  let nextOdometerKm = metrics.odometerKm;
  if (
    typeof metrics.lastLat === "number" &&
    typeof metrics.lastLng === "number" &&
    (metrics.lastLat !== parsed.latitude || metrics.lastLng !== parsed.longitude)
  ) {
    const distM = haversineMeters(
      metrics.lastLat,
      metrics.lastLng,
      parsed.latitude,
      parsed.longitude
    );
    // Filtrar saltos irreales (> 5km entre paquetes consecutivos) y deriva GPS (< 12m)
    if (distM >= 12 && distM <= 5000) {
      nextOdometerKm = Number((metrics.odometerKm + distM / 1000).toFixed(2));
    }
  }

  updateVehicleMetrics(tenantId, imei, {
    odometerKm: nextOdometerKm,
    lastLat: parsed.latitude,
    lastLng: parsed.longitude,
  });

  if (
    metrics.nextMaintenanceKm > 0 &&
    nextOdometerKm >= metrics.nextMaintenanceKm &&
    isAlertCooledDown(imei, "maintenance_due", 24 * 60 * 60 * 1000)
  ) {
    recordGt06Alert(tenantId, {
      imei,
      crewId: crew.id,
      crewName: crew.name,
      vehiclePlate: crew.vehiclePlate,
      type: "maintenance_due",
      title: "Mantenimiento Preventivo Requerido",
      message: `${crew.name} alcanzó ${nextOdometerKm.toFixed(1)} km (meta: ${metrics.nextMaintenanceKm} km).`,
      severity: "warning",
      latitude: parsed.latitude,
      longitude: parsed.longitude,
      speedKmh: parsed.speedKmh,
    });
  }

  // 2. Exceso de velocidad en servidor
  if (
    rules.maxSpeedKmh > 0 &&
    parsed.speedKmh > rules.maxSpeedKmh &&
    isAlertCooledDown(imei, "server_overspeed", 5 * 60 * 1000)
  ) {
    recordGt06Alert(tenantId, {
      imei,
      crewId: crew.id,
      crewName: crew.name,
      vehiclePlate: crew.vehiclePlate,
      type: "overspeed",
      title: "Exceso de Velocidad",
      message: `${crew.name} circula a ${parsed.speedKmh} km/h (límite: ${rules.maxSpeedKmh} km/h).`,
      severity: "warning",
      latitude: parsed.latitude,
      longitude: parsed.longitude,
      speedKmh: parsed.speedKmh,
    });
  }

  // 3. Control de ralentí (motor ACC ON y velocidad < 3 km/h)
  const ignitionOn = parsed.ignition ?? session?.ignition ?? false;
  if (ignitionOn && parsed.speedKmh < 3) {
    if (!idleStartByImei.has(imei)) {
      idleStartByImei.set(imei, Date.now());
    }
    const idleMin = Math.floor((Date.now() - (idleStartByImei.get(imei) || Date.now())) / 60000);
    if (session) {
      session.idleMinutes = idleMin;
    }
    if (
      rules.maxIdleMinutes > 0 &&
      idleMin >= rules.maxIdleMinutes &&
      isAlertCooledDown(imei, "idle_engine", 10 * 60 * 1000)
    ) {
      recordGt06Alert(tenantId, {
        imei,
        crewId: crew.id,
        crewName: crew.name,
        vehiclePlate: crew.vehiclePlate,
        type: "idle_engine",
        title: "Exceso de Ralentí (Motor Encendido Detenido)",
        message: `${crew.name} lleva ${idleMin} min con el motor encendido sin moverse.`,
        severity: "warning",
        latitude: parsed.latitude,
        longitude: parsed.longitude,
        speedKmh: parsed.speedKmh,
      });
    }
  } else {
    idleStartByImei.delete(imei);
    if (session) session.idleMinutes = 0;
  }

  // 4. Encendido fuera de horario laboral
  if (rules.workHoursEnabled && ignitionOn) {
    const { hhmm } = getLimaTimeParts();
    const start = rules.workHoursStart || "07:00";
    const end = rules.workHoursEnd || "20:00";
    const outside =
      start <= end ? hhmm < start || hhmm > end : hhmm < start && hhmm > end;
    if (outside && isAlertCooledDown(imei, "after_hours_ignition", 30 * 60 * 1000)) {
      recordGt06Alert(tenantId, {
        imei,
        crewId: crew.id,
        crewName: crew.name,
        vehiclePlate: crew.vehiclePlate,
        type: "after_hours_ignition",
        title: "Uso de Vehículo Fuera de Horario",
        message: `${crew.name} encendió el vehículo a las ${hhmm} (horario permitido: ${start}–${end}).`,
        severity: "critical",
        latitude: parsed.latitude,
        longitude: parsed.longitude,
        speedKmh: parsed.speedKmh,
      });
    }
  }

  // 5. Geocercas circulares (entrada / salida)
  const geofences = listGt06Geofences(tenantId).filter((g) => g.active);
  if (geofences.length > 0) {
    const prevSet = geofenceInsideState.get(imei);
    const nextSet = new Set<string>();

    for (const geo of geofences) {
      const d = haversineMeters(parsed.latitude, parsed.longitude, geo.latitude, geo.longitude);
      const isInside = d <= geo.radiusMeters;
      if (isInside) nextSet.add(geo.id);

      if (prevSet) {
        const wasInside = prevSet.has(geo.id);
        if (!wasInside && isInside && geo.alertOnEnter) {
          recordGt06Alert(tenantId, {
            imei,
            crewId: crew.id,
            crewName: crew.name,
            vehiclePlate: crew.vehiclePlate,
            type: "geofence_enter",
            title: `Entrada a Geocerca: ${geo.name}`,
            message: `${crew.name} ingresó a la zona "${geo.name}" (${geo.type}).`,
            severity: geo.type === "restringida" ? "critical" : "info",
            latitude: parsed.latitude,
            longitude: parsed.longitude,
            speedKmh: parsed.speedKmh,
          });
        } else if (wasInside && !isInside && geo.alertOnExit) {
          recordGt06Alert(tenantId, {
            imei,
            crewId: crew.id,
            crewName: crew.name,
            vehiclePlate: crew.vehiclePlate,
            type: "geofence_exit",
            title: `Salida de Geocerca: ${geo.name}`,
            message: `${crew.name} salió de la zona "${geo.name}" (${geo.type}).`,
            severity: "warning",
            latitude: parsed.latitude,
            longitude: parsed.longitude,
            speedKmh: parsed.speedKmh,
          });
        }
      }
    }
    geofenceInsideState.set(imei, nextSet);
  }
}

// ============================================================
// RESUMEN DIARIO DE RECORRIDOS Y CONDUCCIÓN
// ============================================================

export function getGt06DailySummaries(
  tenantId: string,
  date?: string,
  filterImei?: string
): Gt06DailySummary[] {
  const targetDate =
    date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : getLimaTimeParts().dateStr;
  const crews = loadJsonArray<CrewRecord>(tenantId, "apartado_crews.json");
  const allAlerts = loadJsonArray<Gt06AlertRecord>(tenantId, ALERTS_FILE);

  const imeiMap = new Map<string, { crewId?: string; crewName: string; vehiclePlate?: string }>();
  for (const crew of crews) {
    const clean = String(crew.trackerImei || "").replace(/\D/g, "");
    if (clean) {
      imeiMap.set(clean, {
        crewId: crew.id,
        crewName: crew.name,
        vehiclePlate: crew.vehiclePlate,
      });
    }
  }
  for (const s of trackerSessions.values()) {
    if (!s.tenantId || s.tenantId.toLowerCase() === tenantId.toLowerCase()) {
      if (!imeiMap.has(s.imei)) {
        imeiMap.set(s.imei, {
          crewId: s.crewId,
          crewName: s.crewName || `VL103M ${s.imei.slice(-6)}`,
          vehiclePlate: s.vehiclePlate,
        });
      }
    }
  }

  const summaries: Gt06DailySummary[] = [];
  for (const [imei, meta] of imeiMap.entries()) {
    if (filterImei && imei !== filterImei.replace(/\D/g, "")) continue;
    const synthUserId = getTrackerSyntheticUserId(imei);
    const pts = getTelemetryHistory(tenantId, { userId: synthUserId, date: targetDate });

    let distanceMeters = 0;
    let maxSpeedKmh = 0;
    let speedSum = 0;
    let movingPoints = 0;
    let drivingSeconds = 0;
    let idleSeconds = 0;
    let stopsCount = 0;
    let wasMoving = false;

    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const kmh = typeof p.speed === "number" ? p.speed * 3.6 : 0;
      if (kmh > maxSpeedKmh) maxSpeedKmh = kmh;
      if (kmh >= 3) {
        speedSum += kmh;
        movingPoints++;
      }

      if (i > 0) {
        const prev = pts[i - 1];
        const dtSec = Math.max(
          0,
          Math.min(600, (new Date(p.ts).getTime() - new Date(prev.ts).getTime()) / 1000)
        );
        const dM = haversineMeters(prev.lat, prev.lng, p.lat, p.lng);
        if (dM >= 5 && dM <= 5000) {
          distanceMeters += dM;
        }
        if (kmh >= 3) {
          drivingSeconds += dtSec;
          wasMoving = true;
        } else {
          idleSeconds += dtSec;
          if (wasMoving && dtSec >= 60) {
            stopsCount++;
            wasMoving = false;
          }
        }
      }
    }

    const dayAlerts = allAlerts.filter(
      (a) => a.imei === imei && a.createdAt.startsWith(targetDate)
    );
    const metrics = getVehicleMetrics(tenantId, imei);

    summaries.push({
      imei,
      crewId: meta.crewId,
      crewName: meta.crewName,
      vehiclePlate: meta.vehiclePlate,
      date: targetDate,
      pointsCount: pts.length,
      distanceKm: Number((distanceMeters / 1000).toFixed(2)),
      maxSpeedKmh: Math.round(maxSpeedKmh),
      avgSpeedKmh: movingPoints > 0 ? Math.round(speedSum / movingPoints) : 0,
      drivingMinutes: Math.round(drivingSeconds / 60),
      idleMinutes: Math.round(idleSeconds / 60),
      stopsCount,
      alertsCount: dayAlerts.length,
      criticalAlertsCount: dayAlerts.filter((a) => a.severity === "critical").length,
      odometerKm: metrics.odometerKm,
      nextMaintenanceKm: metrics.nextMaintenanceKm,
    });
  }

  return summaries;
}

// ============================================================
// ESTADO DEL SERVIDOR Y LISTA DE TRACKERS POR TENANT
// ============================================================

export function getGt06ServerStatus(filterTenantId?: string) {
  const all = Array.from(trackerSessions.values());
  const normalizedFilter = filterTenantId ? filterTenantId.toLowerCase() : null;
  const sessionByImei = new Map<string, Gt06TrackerSessionInfo>();

  for (const session of all) {
    const binding = findCrewByImeiAcrossTenants(session.imei);
    const resolvedTenant = binding?.tenantId || session.tenantId;
    if (normalizedFilter && resolvedTenant && resolvedTenant.toLowerCase() !== normalizedFilter) {
      continue;
    }
    const metrics = resolvedTenant
      ? getVehicleMetrics(resolvedTenant, session.imei)
      : undefined;

    sessionByImei.set(session.imei, {
      ...session,
      tenantId: resolvedTenant,
      crewId: binding?.crew.id || session.crewId,
      crewName: binding?.crew.name || session.crewName,
      vehiclePlate: binding?.crew.vehiclePlate || session.vehiclePlate,
      vehicleName: binding?.crew.vehicleName || session.vehicleName,
      vehicleType: binding?.crew.vehicleType || session.vehicleType,
      odometerKm: metrics?.odometerKm ?? session.odometerKm ?? 0,
      nextMaintenanceKm: metrics?.nextMaintenanceKm ?? session.nextMaintenanceKm,
      externalVoltageV: session.externalVoltageV ?? metrics?.externalVoltageV,
      relayCut: session.relayCut ?? metrics?.relayCut ?? false,
      simPhone: metrics?.simPhone ?? session.simPhone,
      monitorPhone: metrics?.monitorPhone ?? session.monitorPhone,
    });
  }

  // También incluir cuadrillas con trackerImei configurado aunque todavía no se hayan conectado
  if (filterTenantId) {
    const crews = loadJsonArray<CrewRecord>(filterTenantId, "apartado_crews.json");
    for (const crew of crews) {
      const cleanImei = String(crew.trackerImei || "").replace(/\D/g, "");
      if (!cleanImei || sessionByImei.has(cleanImei)) continue;
      const metrics = getVehicleMetrics(filterTenantId, cleanImei);
      sessionByImei.set(cleanImei, {
        imei: cleanImei,
        remoteAddress: "—",
        connectedAt: "",
        lastSeenAt: metrics.updatedAt || "",
        lastPacketType: "sin_conexion",
        tenantId: filterTenantId,
        crewId: crew.id,
        crewName: crew.name,
        vehiclePlate: crew.vehiclePlate,
        vehicleName: crew.vehicleName,
        vehicleType: crew.vehicleType,
        odometerKm: metrics.odometerKm,
        nextMaintenanceKm: metrics.nextMaintenanceKm,
        externalVoltageV: metrics.externalVoltageV,
        relayCut: metrics.relayCut ?? false,
        simPhone: metrics.simPhone,
        monitorPhone: metrics.monitorPhone,
        lastLat: metrics.lastLat,
        lastLng: metrics.lastLng,
        online: false,
      });
    }
  }

  const trackers = Array.from(sessionByImei.values()).sort((a, b) => {
    if (a.online !== b.online) return a.online ? -1 : 1;
    return (a.crewName || a.imei).localeCompare(b.crewName || b.imei);
  });

  const unreadAlertsCount = filterTenantId
    ? listGt06Alerts(filterTenantId, { unacknowledgedOnly: true, limit: 500 }).length
    : 0;

  return {
    enabled: serverEnabled,
    running: Boolean(tcpServer && tcpServer.listening),
    port: listeningPort,
    protocol: "GT06 / Jimi VL103M (TCP)",
    connectedCount: trackers.filter((t) => t.online).length,
    totalCount: trackers.length,
    unreadAlertsCount,
    trackers,
  };
}

function hasUsableGt06Coords(
  parsed: Gt06ParsedLocation | null | undefined
): parsed is Gt06ParsedLocation {
  if (!parsed) return false;
  if (!Number.isFinite(parsed.latitude) || !Number.isFinite(parsed.longitude)) return false;
  // Descartar (0, 0) "Null Island" cuando el módulo GPS aún no tiene fix satelital
  if (Math.abs(parsed.latitude) < 0.001 && Math.abs(parsed.longitude) < 0.001) return false;
  return Math.abs(parsed.latitude) <= 90 && Math.abs(parsed.longitude) <= 180;
}

function broadcastUnassignedTrackerLocation(
  imei: string,
  parsed: Gt06ParsedLocation,
  batteryLevel: number | undefined,
  nowIso: string
): void {
  const synthUserId = getTrackerSyntheticUserId(imei);
  broadcastTelemetryEventToAllTenants("location", {
    userId: synthUserId,
    userName: `VL103M ${imei.slice(-6)}`,
    roleName: "GPS Vehicular VL103M (Sin asignar)",
    deviceId: `imei:${imei}`,
    deviceStatus: "authorized",
    crewName: "VL103M sin asignar",
    vehicleType: "auto",
    trackerImei: imei,
    latitude: parsed.latitude,
    longitude: parsed.longitude,
    speed: parsed.speedKmh / 3.6,
    heading: parsed.heading,
    batteryLevel,
    isMoving: parsed.speedKmh >= 3,
    source: "gt06_vl103m",
    updatedAt: nowIso,
  });
}

// ============================================================
// SERVIDOR TCP GT06 (PUERTO 5023)
// ============================================================

export function startGt06TrackerServer(): void {
  if (tcpServer) return;
  if (String(process.env.GPS_GT06_ENABLED || "true").toLowerCase() === "false") {
    serverEnabled = false;
    return;
  }

  serverEnabled = true;
  const port = Number(process.env.GPS_GT06_PORT || 5023);
  const host = process.env.GPS_GT06_HOST || "0.0.0.0";

  const server = net.createServer((socket) => {
    socket.setKeepAlive(true, 60000);
    socket.setTimeout(15 * 60 * 1000);

    let buffer = Buffer.alloc(0);
    let currentImei: string | null = null;
    const remoteAddress = `${socket.remoteAddress || "unknown"}:${socket.remotePort || 0}`;

    const markOffline = () => {
      if (currentImei) {
        const currentSock = activeSockets.get(currentImei);
        if (currentSock && currentSock.socket === socket) {
          activeSockets.delete(currentImei);
          const prev = trackerSessions.get(currentImei);
          if (prev) {
            trackerSessions.set(currentImei, { ...prev, online: false });
          }
        }
      }
    };

    socket.on("timeout", () => {
      markOffline();
      socket.destroy();
    });

    socket.on("close", markOffline);
    socket.on("error", markOffline);

    socket.on("data", (chunk: Buffer) => {
      buffer = Buffer.concat([buffer, chunk]);
      // Prevenir crecimiento descontrolado ante basura en el puerto TCP
      if (buffer.length > 65536) {
        buffer = buffer.subarray(buffer.length - 4096);
      }

      while (buffer.length >= 10) {
        // Buscar cabecera 0x78 0x78 o 0x79 0x79
        let startIdx = -1;
        let isExtended = false;
        for (let i = 0; i < buffer.length - 1; i++) {
          if (buffer[i] === 0x78 && buffer[i + 1] === 0x78) {
            startIdx = i;
            isExtended = false;
            break;
          }
          if (buffer[i] === 0x79 && buffer[i + 1] === 0x79) {
            startIdx = i;
            isExtended = true;
            break;
          }
        }

        if (startIdx < 0) {
          buffer = Buffer.alloc(0);
          break;
        }
        if (startIdx > 0) {
          buffer = buffer.subarray(startIdx);
        }

        const headerBytes = isExtended ? 4 : 3;
        if (buffer.length < headerBytes + 6) break;

        const packetLength = isExtended ? buffer.readUInt16BE(2) : buffer[2];
        const totalLength = headerBytes + packetLength + 2; // + 0x0D 0x0A
        if (packetLength < 5 || totalLength > 4096) {
          buffer = buffer.subarray(2);
          continue;
        }
        if (buffer.length < totalLength) {
          // Esperar el resto del paquete TCP
          break;
        }

        const frame = buffer.subarray(0, totalLength);
        buffer = buffer.subarray(totalLength);

        // Validar stop bytes 0x0D 0x0A
        if (frame[totalLength - 2] !== 0x0d || frame[totalLength - 1] !== 0x0a) {
          continue;
        }

        // Validar CRC-16/X.25 sobre [length ... serial]
        const crcData = frame.subarray(2, totalLength - 4);
        const expectedCrc = frame.readUInt16BE(totalLength - 4);
        const computedCrc = crc16Itu(crcData);
        if (expectedCrc !== computedCrc) {
          continue;
        }

        const protocol = frame[headerBytes];
        const info = frame.subarray(headerBytes + 1, totalLength - 6);
        const serial = frame.readUInt16BE(totalLength - 6);
        const nowIso = new Date().toISOString();

        // 1. Login Packet (0x01)
        if (protocol === 0x01 && info.length >= 8) {
          currentImei = decodeBcdImei(info.subarray(0, 8));
          activeSockets.set(currentImei, { socket, serial });

          const binding = findCrewByImeiAcrossTenants(currentImei);
          const prev = trackerSessions.get(currentImei);
          trackerSessions.set(currentImei, {
            ...prev,
            imei: currentImei,
            remoteAddress,
            connectedAt: prev?.connectedAt || nowIso,
            lastSeenAt: nowIso,
            lastPacketType: "login(0x01)",
            tenantId: binding?.tenantId,
            crewId: binding?.crew.id,
            crewName: binding?.crew.name,
            vehiclePlate: binding?.crew.vehiclePlate,
            vehicleName: binding?.crew.vehicleName,
            vehicleType: binding?.crew.vehicleType,
            online: true,
          });
          socket.write(buildGt06Ack(0x01, serial));
          console.log(
            `📡 [GPS-VL103M] Login IMEI=${currentImei} (${remoteAddress})${
              binding
                ? ` -> tenant=${binding.tenantId} cuadrilla="${binding.crew.name}"`
                : " (sin asignar a cuadrilla)"
            }`
          );

          // Despachar comandos encolados mientras estuvo offline
          const queueTenant = binding?.tenantId || lastCommandTenantByImei.get(currentImei);
          if (queueTenant) {
            flushQueuedCommandsForImei(queueTenant, currentImei);
          }
          continue;
        }

        // 2. Time Calibration Request (0x8A)
        if (protocol === 0x8a) {
          socket.write(buildGt06TimeCalibration(serial));
          continue;
        }

        if (!currentImei) {
          continue;
        }

        // 3. Heartbeat / Status Packet (0x13 o 0x23)
        if (protocol === 0x13 || protocol === 0x23) {
          const termInfo = info.length >= 1 ? info[0] : 0;
          const voltageLvl = info.length >= 2 ? info[1] : 4;
          const gsmSignal = info.length >= 3 ? info[2] : 0;
          const ignition = (termInfo & 0x02) !== 0;
          const relayCut = (termInfo & 0x80) !== 0;
          const charging = (termInfo & 0x04) !== 0;
          const armed = (termInfo & 0x01) !== 0;
          const batteryLevel = voltageLevelToBatteryPercent(voltageLvl);

          const prev = trackerSessions.get(currentImei);
          if (prev) {
            trackerSessions.set(currentImei, {
              ...prev,
              lastSeenAt: nowIso,
              lastPacketType: `heartbeat(0x${protocol.toString(16)})`,
              batteryLevel,
              gsmSignal,
              ignition,
              relayCut,
              charging,
              armed,
              online: true,
            });
          }
          socket.write(buildGt06Ack(protocol, serial));
          continue;
        }

        // 4. Online Command Response (0x21 o 0x15)
        if (protocol === 0x21 || protocol === 0x15) {
          const reply = parseGt06CommandReply(protocol, info);
          const binding = findCrewByImeiAcrossTenants(currentImei);
          const replyTenant = binding?.tenantId || lastCommandTenantByImei.get(currentImei);
          if (reply) {
            console.log(
              `📥 [GPS-VL103M] Respuesta 0x${protocol.toString(16)} IMEI=${currentImei}: "${reply.text}"`
            );
            if (replyTenant) {
              recordCommandReply(replyTenant, currentImei, reply.serverFlag, reply.text);
            }
          }
          const prev = trackerSessions.get(currentImei);
          if (prev) {
            trackerSessions.set(currentImei, {
              ...prev,
              lastSeenAt: nowIso,
              lastPacketType: `cmd_reply(0x${protocol.toString(16)})`,
              online: true,
            });
          }
          continue;
        }

        // 5. Information Transmission Packet (0x94: Voltaje externo, Puerta, ICCID, Estado)
        if (protocol === 0x94) {
          const ext = parseGt06InfoTransmission(info);
          socket.write(buildGt06Ack(0x94, serial));

          const binding = findCrewByImeiAcrossTenants(currentImei);
          const prev = trackerSessions.get(currentImei);
          if (prev && ext) {
            trackerSessions.set(currentImei, {
              ...prev,
              lastSeenAt: nowIso,
              lastPacketType: `info(0x94:${ext.infoType})`,
              externalVoltageV: ext.externalVoltageV ?? prev.externalVoltageV,
              doorOpen: ext.doorOpen ?? prev.doorOpen,
              iccid: ext.iccid ?? prev.iccid,
              online: true,
            });
          }

          if (binding && ext?.externalVoltageV !== undefined) {
            updateVehicleMetrics(binding.tenantId, currentImei, {
              externalVoltageV: ext.externalVoltageV,
            });
            const rules = getFleetRules(binding.tenantId);
            if (
              ext.externalVoltageV > 1 &&
              ext.externalVoltageV < rules.lowVoltageThresholdV &&
              isAlertCooledDown(currentImei, "low_voltage_v", 15 * 60 * 1000)
            ) {
              recordGt06Alert(binding.tenantId, {
                imei: currentImei,
                crewId: binding.crew.id,
                crewName: binding.crew.name,
                vehiclePlate: binding.crew.vehiclePlate,
                type: "low_ext_battery",
                title: "Voltaje Bajo de Batería del Vehículo",
                message: `${binding.crew.name} reporta ${ext.externalVoltageV}V (mínimo: ${rules.lowVoltageThresholdV}V).`,
                severity: "warning",
                latitude: prev?.lastLat,
                longitude: prev?.lastLng,
                externalVoltageV: ext.externalVoltageV,
              });
            }
          }
          continue;
        }

        // 6. Alarm Packets (0x16, 0x26)
        if (protocol === 0x16 || protocol === 0x26) {
          socket.write(buildGt06Ack(protocol, serial));
          const alarm = parseGt06AlarmPayload(protocol, info);
          const binding = findCrewByImeiAcrossTenants(currentImei);
          const prev = trackerSessions.get(currentImei);

          if (alarm) {
            const batteryLevel = voltageLevelToBatteryPercent(alarm.voltageLevel);
            const alarmHasCoords = hasUsableGt06Coords(alarm.location);
            if (prev) {
              trackerSessions.set(currentImei, {
                ...prev,
                lastSeenAt: nowIso,
                lastPacketType: `alarm(0x${protocol.toString(16)}:${alarm.alarmType})`,
                tenantId: binding?.tenantId,
                crewId: binding?.crew.id,
                crewName: binding?.crew.name,
                vehiclePlate: binding?.crew.vehiclePlate,
                batteryLevel,
                gsmSignal: alarm.gsmSignal,
                ignition: alarm.ignition,
                relayCut: alarm.relayCut,
                charging: alarm.charging,
                armed: alarm.armed,
                satellites: alarm.location?.satellites ?? prev.satellites,
                lastLat: alarmHasCoords ? alarm.location!.latitude : prev.lastLat,
                lastLng: alarmHasCoords ? alarm.location!.longitude : prev.lastLng,
                lastSpeedKmh: alarmHasCoords
                  ? alarm.location!.speedKmh
                  : prev.lastSpeedKmh,
                lastAlarmType: alarm.alarmTitle,
                lastAlarmAt: nowIso,
                online: true,
              });
            }

            if (binding) {
              if (alarm.alarmCode !== 0x00) {
                recordGt06Alert(binding.tenantId, {
                  imei: currentImei,
                  crewId: binding.crew.id,
                  crewName: binding.crew.name,
                  vehiclePlate: binding.crew.vehiclePlate,
                  type: alarm.alarmType,
                  code: alarm.alarmCode,
                  title: alarm.alarmTitle,
                  message: `${binding.crew.name}${
                    binding.crew.vehiclePlate ? ` (${binding.crew.vehiclePlate})` : ""
                  }: ${alarm.alarmTitle}${
                    alarmHasCoords ? ` a ${alarm.location!.speedKmh} km/h` : ""
                  }.`,
                  severity: alarm.severity,
                  latitude: alarmHasCoords ? alarm.location!.latitude : prev?.lastLat,
                  longitude: alarmHasCoords ? alarm.location!.longitude : prev?.lastLng,
                  speedKmh: alarmHasCoords ? alarm.location!.speedKmh : prev?.lastSpeedKmh,
                });
              }

              if (alarmHasCoords) {
                recordHardwareTrackerLocation(binding.tenantId, {
                  imei: currentImei,
                  crewId: binding.crew.id,
                  crewName: binding.crew.name,
                  vehicleName: binding.crew.vehicleName,
                  vehiclePlate: binding.crew.vehiclePlate,
                  vehicleType: binding.crew.vehicleType,
                  latitude: alarm.location!.latitude,
                  longitude: alarm.location!.longitude,
                  speed: alarm.location!.speedKmh / 3.6,
                  heading: alarm.location!.heading,
                  batteryLevel,
                  isMoving: alarm.location!.speedKmh >= 3,
                  source: "gt06_vl103m",
                });
              }
            } else if (alarmHasCoords) {
              broadcastUnassignedTrackerLocation(currentImei, alarm.location!, batteryLevel, nowIso);
            }
          }
          continue;
        }

        // 7. Location Packets (0x12, 0x22, 0xA0)
        if (protocol === 0x12 || protocol === 0x22 || protocol === 0xa0) {
          const parsed = parseGt06LocationPayload(protocol, info);
          const hasCoords = hasUsableGt06Coords(parsed);
          const binding = findCrewByImeiAcrossTenants(currentImei);
          const prev = trackerSessions.get(currentImei);

          if (prev) {
            trackerSessions.set(currentImei, {
              ...prev,
              lastSeenAt: nowIso,
              lastPacketType: `location(0x${protocol.toString(16)})`,
              tenantId: binding?.tenantId,
              crewId: binding?.crew.id,
              crewName: binding?.crew.name,
              vehiclePlate: binding?.crew.vehiclePlate,
              satellites: parsed?.satellites ?? prev.satellites,
              ignition: parsed?.ignition ?? prev.ignition,
              lastLat: hasCoords ? parsed.latitude : prev.lastLat,
              lastLng: hasCoords ? parsed.longitude : prev.lastLng,
              lastSpeedKmh: hasCoords ? parsed.speedKmh : prev.lastSpeedKmh,
              online: true,
            });
          }

          if (hasCoords && binding) {
            const speedMs = parsed.speedKmh / 3.6;
            recordHardwareTrackerLocation(binding.tenantId, {
              imei: currentImei,
              crewId: binding.crew.id,
              crewName: binding.crew.name,
              vehicleName: binding.crew.vehicleName,
              vehiclePlate: binding.crew.vehiclePlate,
              vehicleType: binding.crew.vehicleType,
              latitude: parsed.latitude,
              longitude: parsed.longitude,
              speed: speedMs,
              heading: parsed.heading,
              batteryLevel: prev?.batteryLevel,
              isMoving: parsed.speedKmh >= 3,
              source: "gt06_vl103m",
            });

            evaluateFleetIntelligence(
              binding.tenantId,
              currentImei,
              binding.crew,
              parsed,
              trackerSessions.get(currentImei)
            );
          } else if (hasCoords) {
            broadcastUnassignedTrackerLocation(currentImei, parsed, prev?.batteryLevel, nowIso);
          }
          continue;
        }
      }
    });
  });

  server.on("error", (err: any) => {
    console.warn(
      `⚠️ [GPS-VL103M] No se pudo iniciar servidor TCP GT06 en puerto ${port}:`,
      err?.message || err
    );
  });

  server.listen(port, host, () => {
    listeningPort = port;
    console.log(`🛰️  [GPS-VL103M] Servidor TCP GT06 escuchando en ${host}:${port}`);
  });

  tcpServer = server;
}

export function stopGt06TrackerServer(): Promise<void> {
  return new Promise((resolve) => {
    if (!tcpServer) return resolve();
    const srv = tcpServer;
    tcpServer = null;
    srv.close(() => resolve());
  });
}
