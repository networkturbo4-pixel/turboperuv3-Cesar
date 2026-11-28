import net from "net";
import { loadTenantsFromDisk } from "../tenants/tenants.service";
import {
  loadJsonArray,
  recordHardwareTrackerLocation,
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
  batteryLevel?: number;
  gsmSignal?: number;
  ignition?: boolean;
  satellites?: number;
  lastLat?: number;
  lastLng?: number;
  lastSpeedKmh?: number;
  online: boolean;
}

interface CrewRecord {
  id: string;
  name: string;
  vehicleName?: string;
  vehiclePlate?: string;
  vehicleType?: "auto" | "moto" | "camioneta";
  trackerImei?: string;
}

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

function voltageLevelToBatteryPercent(level: number): number {
  // Estándar GT06: 0=0%, 1=10%, 2=25%, 3=50%, 4=70%, 5=85%, 6=100%
  const map = [0, 10, 25, 50, 70, 85, 100];
  return map[Math.max(0, Math.min(6, level))] ?? 50;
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

let tcpServer: net.Server | null = null;
let listeningPort = 0;
let serverEnabled = false;
const trackerSessions = new Map<string, Gt06TrackerSessionInfo>();

export function getGt06ServerStatus(filterTenantId?: string) {
  const all = Array.from(trackerSessions.values());
  const normalizedFilter = filterTenantId ? filterTenantId.toLowerCase() : null;

  // Filtrar estrictamente por tenant: solo mostrar trackers asignados al tenant activo
  // o trackers recién conectados aún sin asignar (para que el admin pueda vincular el IMEI).
  const trackers = all
    .map((session) => {
      const binding = findCrewByImeiAcrossTenants(session.imei);
      return {
        ...session,
        tenantId: binding?.tenantId || session.tenantId,
        crewId: binding?.crew.id || session.crewId,
        crewName: binding?.crew.name || session.crewName,
        vehiclePlate: binding?.crew.vehiclePlate || session.vehiclePlate,
      };
    })
    .filter((s) => !normalizedFilter || !s.tenantId || s.tenantId.toLowerCase() === normalizedFilter);

  return {
    enabled: serverEnabled,
    running: Boolean(tcpServer && tcpServer.listening),
    port: listeningPort,
    protocol: "GT06 / Jimi VL103M (TCP)",
    connectedCount: trackers.filter((t) => t.online).length,
    trackers,
  };
}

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
    socket.setTimeout(5 * 60 * 1000);

    let buffer = Buffer.alloc(0);
    let currentImei: string | null = null;
    const remoteAddress = `${socket.remoteAddress || "unknown"}:${socket.remotePort || 0}`;

    const markOffline = () => {
      if (currentImei) {
        const prev = trackerSessions.get(currentImei);
        if (prev) {
          trackerSessions.set(currentImei, { ...prev, online: false });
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
            online: true,
          });
          socket.write(buildGt06Ack(0x01, serial));
          console.log(
            `📡 [GPS-VL103M] Login IMEI=${currentImei} (${remoteAddress})${
              binding ? ` -> tenant=${binding.tenantId} cuadrilla="${binding.crew.name}"` : " (sin asignar a cuadrilla)"
            }`
          );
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
              online: true,
            });
          }
          socket.write(buildGt06Ack(protocol, serial));
          continue;
        }

        // 4. Location / Alarm Packets (0x12, 0x22, 0xA0, 0x16, 0x26)
        if (
          protocol === 0x12 ||
          protocol === 0x22 ||
          protocol === 0xa0 ||
          protocol === 0x16 ||
          protocol === 0x26
        ) {
          const parsed = parseGt06LocationPayload(protocol, info);
          if (protocol === 0x16 || protocol === 0x26) {
            socket.write(buildGt06Ack(protocol, serial));
          }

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
              lastLat: parsed?.gpsValid ? parsed.latitude : prev.lastLat,
              lastLng: parsed?.gpsValid ? parsed.longitude : prev.lastLng,
              lastSpeedKmh: parsed?.gpsValid ? parsed.speedKmh : prev.lastSpeedKmh,
              online: true,
            });
          }

          if (parsed && parsed.gpsValid && binding) {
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
          }
          continue;
        }
      }
    });
  });

  server.on("error", (err: any) => {
    console.warn(`⚠️ [GPS-VL103M] No se pudo iniciar servidor TCP GT06 en puerto ${port}:`, err?.message || err);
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
