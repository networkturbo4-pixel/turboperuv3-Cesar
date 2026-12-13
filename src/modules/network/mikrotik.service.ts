import net from "net";
import tls from "tls";
import { DeviceConnectionConfig, DeviceStatusResult } from "./adapters/device.adapter";

export interface MikroTikActionResult {
  success: boolean;
  action: "suspend" | "reactivate" | "test" | "sync" | "command";
  targetCustomer?: {
    id: number;
    name: string;
    ip?: string;
    pppoeUsername?: string;
  };
  details: Record<string, any>;
  message: string;
  isSimulated?: boolean;
}

export class MikroTikService {
  /**
   * Codifica la longitud según la especificación del protocolo binario de RouterOS
   */
  private static encodeLength(len: number): Buffer {
    if (len < 0x80) {
      return Buffer.from([len]);
    } else if (len < 0x4000) {
      const val = len | 0x8000;
      return Buffer.from([(val >> 8) & 0xff, val & 0xff]);
    } else if (len < 0x200000) {
      const val = len | 0xc00000;
      return Buffer.from([(val >> 16) & 0xff, (val >> 8) & 0xff, val & 0xff]);
    } else if (len < 0x10000000) {
      const val = (len | 0xe0000000) >>> 0;
      return Buffer.from([(val >>> 24) & 0xff, (val >> 16) & 0xff, (val >> 8) & 0xff, val & 0xff]);
    } else {
      return Buffer.from([0xf0, (len >>> 24) & 0xff, (len >> 16) & 0xff, (len >> 8) & 0xff, len & 0xff]);
    }
  }

  private static encodeWord(word: string): Buffer {
    const wordBuf = Buffer.from(word, "utf-8");
    const lenBuf = this.encodeLength(wordBuf.length);
    return Buffer.concat([lenBuf, wordBuf]);
  }

  private static encodeSentence(words: string[]): Buffer {
    const parts = words.map((w) => this.encodeWord(w));
    parts.push(Buffer.from([0x00]));
    return Buffer.concat(parts);
  }

  private static parseLength(buf: Buffer, offset: number): { length: number; bytesRead: number } {
    if (offset >= buf.length) return { length: 0, bytesRead: 0 };
    const b = buf[offset];
    if ((b & 0x80) === 0) {
      return { length: b, bytesRead: 1 };
    } else if ((b & 0xc0) === 0x80) {
      if (offset + 1 >= buf.length) return { length: 0, bytesRead: 0 };
      return { length: ((b & 0x3f) << 8) | buf[offset + 1], bytesRead: 2 };
    } else if ((b & 0xe0) === 0xc0) {
      if (offset + 2 >= buf.length) return { length: 0, bytesRead: 0 };
      return { length: ((b & 0x1f) << 16) | (buf[offset + 1] << 8) | buf[offset + 2], bytesRead: 3 };
    } else if ((b & 0xf0) === 0xe0) {
      if (offset + 3 >= buf.length) return { length: 0, bytesRead: 0 };
      const val = (((b & 0x0f) << 24) | (buf[offset + 1] << 16) | (buf[offset + 2] << 8) | buf[offset + 3]) >>> 0;
      return { length: val, bytesRead: 4 };
    } else if (b === 0xf0) {
      if (offset + 4 >= buf.length) return { length: 0, bytesRead: 0 };
      const val = ((buf[offset + 1] << 24) | (buf[offset + 2] << 16) | (buf[offset + 3] << 8) | buf[offset + 4]) >>> 0;
      return { length: val, bytesRead: 5 };
    }
    return { length: 0, bytesRead: 1 };
  }

  /**
   * Convierte sentencias `!re` de RouterOS en objetos clave-valor limpios
   */
  public static parseRows(sentences: string[][]): Array<Record<string, string>> {
    const rows: Array<Record<string, string>> = [];
    for (const sentence of sentences) {
      if (sentence[0] !== "!re") continue;
      const obj: Record<string, string> = {};
      for (let i = 1; i < sentence.length; i++) {
        const w = sentence[i];
        if (!w.startsWith("=")) continue;
        const eqIdx = w.indexOf("=", 1);
        if (eqIdx === -1) continue;
        const key = w.slice(1, eqIdx);
        const val = w.slice(eqIdx + 1);
        obj[key] = val;
      }
      rows.push(obj);
    }
    return rows;
  }

  /**
   * Extrae mensaje de error si hubo un `!trap` o `!fatal`
   */
  public static extractTrapError(sentences: string[][]): string | null {
    for (const s of sentences) {
      if (s[0] === "!trap" || s[0] === "!fatal") {
        const msg = s.find((w) => w.startsWith("=message="))?.slice(9);
        return msg || "Error reportado por RouterOS";
      }
    }
    return null;
  }

  /**
   * Ejecuta comandos en el socket de RouterOS API (v6.43+ / v7) con soporte IPv4 + SSL 8729
   */
  public static async executeCommands(
    config: DeviceConnectionConfig,
    commands: string[][],
    timeoutMs = 7000
  ): Promise<{ success: boolean; sentences: string[][]; error?: string }> {
    return new Promise((resolve) => {
      const host = String(config.ipAddress || "").trim();
      const port = Number(config.port) || 8728;
      const username = String(config.username || "admin").trim();
      const password = String(config.password || "");
      const isSsl = port === 8729 || config.apiType === "routeros_api_ssl";

      if (!host) {
        return resolve({ success: false, sentences: [], error: "Falta la IP o dominio DDNS del MikroTik." });
      }

      let timer: NodeJS.Timeout;
      let hasEnded = false;

      const finish = (result: { success: boolean; sentences: string[][]; error?: string }) => {
        if (hasEnded) return;
        hasEnded = true;
        clearTimeout(timer);
        try {
          socket.destroy();
        } catch {}
        resolve(result);
      };

      timer = setTimeout(() => {
        finish({
          success: false,
          sentences: [],
          error: `Timeout de conexión (${timeoutMs}ms) al MikroTik en ${host}:${port}. Verifica IP/DDNS, puerto API y firewall.`,
        });
      }, timeoutMs);

      const socket: net.Socket = isSsl
        ? tls.connect({
            socket: net.createConnection({ host, port, family: 4 }),
            servername: net.isIP(host) ? undefined : host,
            rejectUnauthorized: false,
          })
        : net.createConnection({ host, port, family: 4 });

      let rxBuffer = Buffer.alloc(0);
      const allReceivedSentences: string[][] = [];
      let currentSentence: string[] = [];
      let authenticated = false;
      let commandIndex = 0;

      const onConnected = () => {
        const loginSentence = ["/login", `=name=${username}`, `=password=${password}`];
        socket.write(MikroTikService.encodeSentence(loginSentence));
      };

      if (isSsl) {
        socket.on("secureConnect", onConnected);
      } else {
        socket.on("connect", onConnected);
      }

      socket.on("data", (chunk: Buffer) => {
        rxBuffer = Buffer.concat([rxBuffer, chunk]);

        while (rxBuffer.length > 0) {
          const { length, bytesRead } = MikroTikService.parseLength(rxBuffer, 0);
          if (bytesRead === 0) break;

          if (length === 0) {
            const completed = [...currentSentence];
            currentSentence = [];
            rxBuffer = rxBuffer.subarray(bytesRead);
            allReceivedSentences.push(completed);

            if (!authenticated) {
              const statusWord = completed[0] || "";
              if (statusWord === "!done") {
                authenticated = true;
                if (commands.length > 0) {
                  socket.write(MikroTikService.encodeSentence(commands[commandIndex]));
                } else {
                  finish({ success: true, sentences: allReceivedSentences });
                }
              } else if (statusWord === "!trap" || statusWord === "!fatal") {
                const errMsg =
                  completed.find((w) => w.startsWith("=message="))?.slice(9) ||
                  "Credenciales inválidas en RouterOS";
                finish({ success: false, sentences: allReceivedSentences, error: errMsg });
                return;
              }
            } else {
              const lastWord = completed[0] || "";
              if (lastWord === "!done") {
                commandIndex++;
                if (commandIndex < commands.length) {
                  socket.write(MikroTikService.encodeSentence(commands[commandIndex]));
                } else {
                  finish({ success: true, sentences: allReceivedSentences });
                }
              } else if (lastWord === "!fatal") {
                const errMsg =
                  completed.find((w) => w.startsWith("=message="))?.slice(9) || "Conexión cerrada por RouterOS";
                finish({ success: false, sentences: allReceivedSentences, error: errMsg });
                return;
              }
              // Nota: en RouterOS un `!trap` siempre va seguido de `!done`, esperamos `!done` para avanzar
            }
          } else {
            const totalWordSize = bytesRead + length;
            if (rxBuffer.length < totalWordSize) break;
            const wordData = rxBuffer.subarray(bytesRead, totalWordSize).toString("utf-8");
            currentSentence.push(wordData);
            rxBuffer = rxBuffer.subarray(totalWordSize);
          }
        }
      });

      socket.on("error", (err) => {
        finish({
          success: false,
          sentences: allReceivedSentences,
          error: `Error de red hacia ${host}:${port}: ${err.message}`,
        });
      });
    });
  }

  /**
   * Ejecuta un único comando y devuelve las filas `!re` parseadas
   */
  public static async queryRows(
    config: DeviceConnectionConfig,
    words: string[],
    timeoutMs = 8000
  ): Promise<{ success: boolean; rows: Array<Record<string, string>>; error?: string }> {
    const res = await this.executeCommands(config, [words], timeoutMs);
    if (!res.success) {
      return { success: false, rows: [], error: res.error };
    }
    const trap = this.extractTrapError(res.sentences);
    if (trap) {
      return { success: false, rows: [], error: trap };
    }
    return { success: true, rows: this.parseRows(res.sentences) };
  }

  /**
   * Comprueba conectividad real e inspecciona recursos del RouterOS (sin falsos positivos)
   */
  public static async testDevice(config: DeviceConnectionConfig): Promise<DeviceStatusResult> {
    const startTime = Date.now();
    const res = await this.executeCommands(
      config,
      [["/system/resource/print"], ["/system/identity/print"]],
      6000
    );
    const latencyMs = Date.now() - startTime;

    if (!res.success) {
      return {
        success: false,
        status: "offline",
        latencyMs,
        message: res.error || `No se pudo conectar a ${config.ipAddress}:${config.port || 8728}`,
        details: {
          ipAddress: config.ipAddress,
          port: config.port || 8728,
          error: res.error,
        },
      };
    }

    const rows = this.parseRows(res.sentences);
    const resource = rows.find((r) => r["board-name"] || r["version"] || r["cpu-load"]) || rows[0] || {};
    const identity = rows.find((r) => r["name"] && !r["board-name"]) || {};

    const totalMem = Number(resource["total-memory"] || 0);
    const freeMem = Number(resource["free-memory"] || 0);
    const usedMemPct = totalMem > 0 ? Math.round(((totalMem - freeMem) / totalMem) * 100) : 0;

    return {
      success: true,
      status: "online",
      latencyMs,
      message: `Conectado a ${identity.name || config.name} (${resource["board-name"] || "MikroTik"}) en ${latencyMs}ms`,
      details: {
        identity: identity.name || config.name,
        version: resource["version"] || "RouterOS",
        boardName: resource["board-name"] || config.model || "MikroTik",
        architecture: resource["architecture-name"] || "",
        cpuLoad: resource["cpu-load"] ? `${resource["cpu-load"]}%` : "0%",
        cpuCount: resource["cpu-count"] || "1",
        freeMemoryMb: freeMem ? Math.round(freeMem / 1024 / 1024) : 0,
        totalMemoryMb: totalMem ? Math.round(totalMem / 1024 / 1024) : 0,
        usedMemoryPct: usedMemPct,
        uptime: resource["uptime"] || "—",
        protocol: config.port === 8729 ? "RouterOS API SSL (8729)" : `RouterOS API (${config.port || 8728})`,
      },
    };
  }

  /**
   * Snapshot completo tipo WinBox para un router (Recursos, PPPoE Activos, Secrets, Perfiles, Address-Lists, Interfaces, Logs)
   */
  public static async getRouterOverview(config: DeviceConnectionConfig) {
    const [resourceRes, identityRes, activeRes, secretsRes, profilesRes, addrListRes, ifacesRes] =
      await Promise.all([
        this.queryRows(config, ["/system/resource/print"], 7000),
        this.queryRows(config, ["/system/identity/print"], 5000),
        this.queryRows(config, ["/ppp/active/print"], 10000),
        this.queryRows(config, ["/ppp/secret/print"], 12000),
        this.queryRows(config, ["/ppp/profile/print"], 8000),
        this.queryRows(config, ["/ip/firewall/address-list/print"], 10000),
        this.queryRows(config, ["/interface/print"], 8000),
      ]);

    if (!resourceRes.success) {
      return {
        connected: false,
        error: resourceRes.error || "No se pudo conectar al router MikroTik.",
        resource: null,
        identity: config.name,
        pppActive: [],
        pppSecrets: [],
        pppProfiles: [],
        addressLists: [],
        interfaces: [],
      };
    }

    const r = resourceRes.rows[0] || {};
    const totalMem = Number(r["total-memory"] || 0);
    const freeMem = Number(r["free-memory"] || 0);

    return {
      connected: true,
      error: null,
      identity: identityRes.rows[0]?.name || config.name,
      resource: {
        version: r["version"] || "RouterOS",
        boardName: r["board-name"] || config.model || "MikroTik",
        architecture: r["architecture-name"] || "",
        cpuLoad: Number(r["cpu-load"] || 0),
        cpuCount: Number(r["cpu-count"] || 1),
        freeMemoryMb: freeMem ? Math.round(freeMem / 1024 / 1024) : 0,
        totalMemoryMb: totalMem ? Math.round(totalMem / 1024 / 1024) : 0,
        usedMemoryPct: totalMem > 0 ? Math.round(((totalMem - freeMem) / totalMem) * 100) : 0,
        uptime: r["uptime"] || "—",
      },
      pppActive: activeRes.rows || [],
      pppSecrets: secretsRes.rows || [],
      pppProfiles: profilesRes.rows || [],
      addressLists: addrListRes.rows || [],
      interfaces: ifacesRes.rows || [],
    };
  }

  // === Operaciones PPPoE Reales ===

  public static async disconnectPppActive(config: DeviceConnectionConfig, activeIdOrName: string) {
    let targetId = activeIdOrName;
    if (!targetId.startsWith("*")) {
      const found = await this.queryRows(config, ["/ppp/active/print", `?name=${activeIdOrName}`]);
      if (!found.success) return { success: false, error: found.error };
      if (!found.rows.length) return { success: false, error: `No hay sesión PPPoE activa para '${activeIdOrName}'.` };
      targetId = found.rows[0][".id"];
    }
    const res = await this.executeCommands(config, [["/ppp/active/remove", `=.id=${targetId}`]]);
    const trap = this.extractTrapError(res.sentences);
    if (!res.success || trap) return { success: false, error: trap || res.error };
    return { success: true, message: "Sesión PPPoE desconectada (reconectará automáticamente)." };
  }

  public static async createPppSecret(
    config: DeviceConnectionConfig,
    payload: {
      name: string;
      password: string;
      profile?: string;
      service?: string;
      remoteAddress?: string;
      comment?: string;
    }
  ) {
    const cmd = [
      "/ppp/secret/add",
      `=name=${payload.name.trim()}`,
      `=password=${payload.password}`,
      `=service=${payload.service || "pppoe"}`,
    ];
    if (payload.profile) cmd.push(`=profile=${payload.profile}`);
    if (payload.remoteAddress) cmd.push(`=remote-address=${payload.remoteAddress.trim()}`);
    if (payload.comment) cmd.push(`=comment=${payload.comment.trim()}`);

    const res = await this.executeCommands(config, [cmd]);
    const trap = this.extractTrapError(res.sentences);
    if (!res.success || trap) return { success: false, error: trap || res.error };
    return { success: true, message: `Usuario PPPoE '${payload.name}' creado en MikroTik.` };
  }

  public static async updatePppSecret(
    config: DeviceConnectionConfig,
    secretIdOrName: string,
    patch: { profile?: string; password?: string; disabled?: boolean; remoteAddress?: string; comment?: string }
  ) {
    let targetId = secretIdOrName;
    let secretName = secretIdOrName;
    if (!targetId.startsWith("*")) {
      const found = await this.queryRows(config, ["/ppp/secret/print", `?name=${secretIdOrName}`]);
      if (!found.success) return { success: false, error: found.error };
      if (!found.rows.length) return { success: false, error: `Secret PPPoE '${secretIdOrName}' no encontrado.` };
      targetId = found.rows[0][".id"];
      secretName = found.rows[0]["name"] || secretIdOrName;
    }

    const cmd = ["/ppp/secret/set", `=.id=${targetId}`];
    if (patch.profile !== undefined) cmd.push(`=profile=${patch.profile}`);
    if (patch.password !== undefined && patch.password !== "") cmd.push(`=password=${patch.password}`);
    if (patch.disabled !== undefined) cmd.push(`=disabled=${patch.disabled ? "yes" : "no"}`);
    if (patch.remoteAddress !== undefined) cmd.push(`=remote-address=${patch.remoteAddress}`);
    if (patch.comment !== undefined) cmd.push(`=comment=${patch.comment}`);

    const res = await this.executeCommands(config, [cmd]);
    const trap = this.extractTrapError(res.sentences);
    if (!res.success || trap) return { success: false, error: trap || res.error };

    // Si se deshabilitó o cambió de perfil, desconectar sesión activa para que tome el cambio de inmediato
    if (patch.disabled === true || patch.profile !== undefined) {
      await this.disconnectPppActive(config, secretName).catch(() => null);
    }

    return { success: true, message: `Secret PPPoE actualizado correctamente en MikroTik.` };
  }

  public static async removePppSecret(config: DeviceConnectionConfig, secretId: string) {
    const res = await this.executeCommands(config, [["/ppp/secret/remove", `=.id=${secretId}`]]);
    const trap = this.extractTrapError(res.sentences);
    if (!res.success || trap) return { success: false, error: trap || res.error };
    return { success: true, message: "Secret PPPoE eliminado del MikroTik." };
  }

  // === Operaciones Firewall Address-List (Cortes / Morosos) ===

  public static async addAddressListEntry(
    config: DeviceConnectionConfig,
    listName: string,
    address: string,
    comment = ""
  ) {
    const cmd = [
      "/ip/firewall/address-list/add",
      `=list=${listName}`,
      `=address=${address.trim()}`,
    ];
    if (comment) cmd.push(`=comment=${comment}`);
    const res = await this.executeCommands(config, [cmd]);
    const trap = this.extractTrapError(res.sentences);
    if (!res.success || trap) {
      if (trap && /already have such entry/i.test(trap)) {
        return { success: true, message: `La IP ${address} ya estaba en la lista ${listName}.` };
      }
      return { success: false, error: trap || res.error };
    }
    return { success: true, message: `IP ${address} agregada a ${listName}.` };
  }

  public static async removeAddressListEntry(
    config: DeviceConnectionConfig,
    idOrLookup: { id?: string; list?: string; address?: string }
  ) {
    const ids: string[] = [];
    if (idOrLookup.id) {
      ids.push(idOrLookup.id);
    } else if (idOrLookup.list && idOrLookup.address) {
      const found = await this.queryRows(config, [
        "/ip/firewall/address-list/print",
        `?list=${idOrLookup.list}`,
        `?address=${idOrLookup.address.trim()}`,
      ]);
      if (!found.success) return { success: false, error: found.error };
      for (const r of found.rows) {
        if (r[".id"]) ids.push(r[".id"]);
      }
    }
    if (!ids.length) {
      return { success: true, message: "La IP no figuraba en la lista de corte." };
    }
    const cmds = ids.map((id) => ["/ip/firewall/address-list/remove", `=.id=${id}`]);
    const res = await this.executeCommands(config, cmds);
    const trap = this.extractTrapError(res.sentences);
    if (!res.success || trap) return { success: false, error: trap || res.error };
    return { success: true, message: `Entrada removida de la lista de firewall.` };
  }

  /**
   * Suspender servicio de un cliente en MikroTik (Corte real por Address-List y/o PPPoE Secret)
   */
  public static async suspendCustomerService(
    device: DeviceConnectionConfig,
    customer: { id: number; name: string; ip?: string; pppoeUsername?: string; addressList?: string }
  ): Promise<MikroTikActionResult> {
    const listName = customer.addressList || "CORTE_MOROSOS";
    const errors: string[] = [];
    let executed = 0;

    if (customer.ip && customer.ip !== "Dinámica") {
      const r = await this.addAddressListEntry(
        device,
        listName,
        customer.ip,
        `Corte-${customer.name.replace(/\s+/g, "_")}-ID${customer.id}`
      );
      if (r.success) executed++;
      else if (r.error) errors.push(r.error);
    }

    if (customer.pppoeUsername) {
      const r = await this.updatePppSecret(device, customer.pppoeUsername, { disabled: true });
      if (r.success) executed++;
      else if (r.error) errors.push(r.error);
    }

    const ok = executed > 0 && errors.length === 0;
    return {
      success: ok || executed > 0,
      action: "suspend",
      targetCustomer: customer,
      isSimulated: !ok && executed === 0,
      details: {
        device: device.name,
        ipAddress: device.ipAddress,
        blockedIp: customer.ip || null,
        disabledPppoe: customer.pppoeUsername || null,
        firewallList: listName,
        commandsExecuted: executed,
        driverResponse: errors.length ? errors.join(" | ") : "Corte aplicado correctamente en RouterOS",
      },
      message:
        errors.length === 0
          ? `Servicio de '${customer.name}' suspendido en MikroTik '${device.name}'.`
          : `Aviso en corte de '${customer.name}': ${errors.join("; ")}`,
    };
  }

  /**
   * Reactivar servicio de un cliente en MikroTik (Quita de Address-List y habilita PPPoE Secret)
   */
  public static async reactivateCustomerService(
    device: DeviceConnectionConfig,
    customer: { id: number; name: string; ip?: string; pppoeUsername?: string; addressList?: string }
  ): Promise<MikroTikActionResult> {
    const listName = customer.addressList || "CORTE_MOROSOS";
    const errors: string[] = [];
    let executed = 0;

    if (customer.ip && customer.ip !== "Dinámica") {
      const r = await this.removeAddressListEntry(device, { list: listName, address: customer.ip });
      if (r.success) executed++;
      else if (r.error) errors.push(r.error);
    }

    if (customer.pppoeUsername) {
      const r = await this.updatePppSecret(device, customer.pppoeUsername, { disabled: false });
      if (r.success) executed++;
      else if (r.error) errors.push(r.error);
    }

    const ok = executed > 0 && errors.length === 0;
    return {
      success: ok || executed > 0,
      action: "reactivate",
      targetCustomer: customer,
      isSimulated: !ok && executed === 0,
      details: {
        device: device.name,
        ipAddress: device.ipAddress,
        unblockedIp: customer.ip || null,
        enabledPppoe: customer.pppoeUsername || null,
        firewallListRemoved: listName,
        commandsExecuted: executed,
        driverResponse: errors.length ? errors.join(" | ") : "Servicio reactivado en RouterOS",
      },
      message:
        errors.length === 0
          ? `Servicio de '${customer.name}' reactivado en MikroTik '${device.name}'.`
          : `Aviso en reactivación de '${customer.name}': ${errors.join("; ")}`,
    };
  }

  /**
   * Sincronización masiva de estados (Cortes y Reactivaciones)
   */
  public static async batchSync(
    device: DeviceConnectionConfig,
    suspendedCustomers: Array<{ id: number; name: string; ip?: string; pppoeUsername?: string }>,
    activeCustomers: Array<{ id: number; name: string; ip?: string; pppoeUsername?: string }>
  ): Promise<{ success: boolean; cutsProcessed: number; restoredProcessed: number; message: string }> {
    let cutsProcessed = 0;
    let restoredProcessed = 0;

    for (const c of suspendedCustomers) {
      await this.suspendCustomerService(device, c);
      cutsProcessed++;
    }

    for (const c of activeCustomers) {
      await this.reactivateCustomerService(device, c);
      restoredProcessed++;
    }

    return {
      success: true,
      cutsProcessed,
      restoredProcessed,
      message: `Sincronización MikroTik completada: ${cutsProcessed} suspendidos y ${restoredProcessed} activos procesados.`,
    };
  }
}
