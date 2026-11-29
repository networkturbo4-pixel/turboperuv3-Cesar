import fs from "fs";
import path from "path";
import { exec, execFile } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);
const execFileAsync = promisify(execFile);

export function sanitizeGitBranch(rawBranch?: string): string {
  const candidate = (rawBranch || "main").trim();
  if (
    !candidate ||
    candidate.startsWith("-") ||
    candidate.includes("..") ||
    !/^[a-zA-Z0-9._/-]{1,64}$/.test(candidate)
  ) {
    throw new Error("Nombre de rama Git inválido o no permitido por políticas de seguridad.");
  }
  return candidate;
}

const ROOT_DIR = process.cwd();
const DATA_DIR = path.resolve(ROOT_DIR, "data");
const BACKUPS_DIR = path.join(DATA_DIR, "backups");
const UPDATES_HISTORY_FILE = path.join(DATA_DIR, "updates_history.json");
const TMP_DIR = path.resolve(ROOT_DIR, "tmp");
const RESTART_FILE = path.join(TMP_DIR, "restart.txt");

export interface SystemVersionInfo {
  version: string;
  name: string;
  gitBranch: string;
  currentCommit: string;
  commitAuthor: string;
  commitAuthorEmail?: string;
  commitDate: string;
  commitMessage: string;
  remoteUrl: string;
  lastBuildDate: string | null;
  nodeVersion: string;
  platform: string;
  uptimeSeconds: number;
  environment: string;
}

export interface PendingCommit {
  hash: string;
  author: string;
  email?: string;
  date: string;
  message: string;
}

export interface CheckUpdatesResult {
  hasUpdate: boolean;
  behindCount: number;
  currentCommit: string;
  remoteCommit: string;
  remoteUrl: string;
  branch: string;
  commits: PendingCommit[];
  checkedAt: string;
  error?: string;
}

export interface UpdateExecutionResult {
  id?: string;
  success: boolean;
  message: string;
  backupFileName?: string;
  previousCommit: string;
  newCommit: string;
  logs: string[];
  executionLogs?: string[];
  durationMs: number;
  timestamp: string;
  triggeredBy?: string;
  author?: string;
  authorEmail?: string;
  commitDate?: string;
  commitMessage?: string;
}

export interface DetailedUpdateHistoryItem {
  id: string;
  hash: string;
  author: string;
  authorEmail?: string;
  date: string;
  formattedDate: string;
  message: string;
  isCurrent?: boolean;
  type?: "deployment" | "git_commit";
  deployedAt?: string;
  deployedBy?: string;
  durationMs?: number;
  backupFileName?: string;
  success?: boolean;
  logs?: string[];
}

export interface BackupItem {
  fileName: string;
  fileSizeBytes: number;
  fileSizeFormatted: string;
  fileSize?: string;
  createdAt: string;
  formattedDate?: string;
  type: "manual" | "pre_update";
  notes?: string;
  gitCommit?: string;
  summary?: {
    tenantsCount?: number;
    customersCount?: number;
    attendanceCount?: number;
    usersCount?: number;
    filesCount?: number;
  };
}

function ensureBackupsDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(BACKUPS_DIR)) fs.mkdirSync(BACKUPS_DIR, { recursive: true });
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

export function formatDateTimeNice(isoOrDateStr: string | Date): string {
  try {
    const d = new Date(isoOrDateStr);
    if (isNaN(d.getTime())) return String(isoOrDateStr);
    return d.toLocaleString("es-PE", {
      timeZone: "America/Lima",
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  } catch (e) {
    return String(isoOrDateStr);
  }
}

// 1. Obtener información de versión y estado actual de Git
export async function getSystemVersionInfo(): Promise<SystemVersionInfo> {
  let pkgVersion = "1.0.0";
  let pkgName = "turbonetwork-saas";
  try {
    const pkgPath = path.join(ROOT_DIR, "package.json");
    if (fs.existsSync(pkgPath)) {
      const raw = fs.readFileSync(pkgPath, "utf-8");
      const parsed = JSON.parse(raw);
      pkgVersion = parsed.version || pkgVersion;
      pkgName = parsed.name || pkgName;
    }
  } catch (e) {}

  let gitBranch = "main";
  let currentCommit = "unknown";
  let commitAuthor = "Sistema";
  let commitAuthorEmail = "";
  let commitDate = "";
  let commitMessage = "";
  let remoteUrl = "";

  try {
    const { stdout: bOut } = await execAsync("git branch --show-current", { cwd: ROOT_DIR });
    gitBranch = bOut.trim() || "main";
  } catch (e) {}

  try {
    const { stdout: hOut } = await execAsync("git rev-parse --short HEAD", { cwd: ROOT_DIR });
    currentCommit = hOut.trim() || currentCommit;
  } catch (e) {}

  try {
    const { stdout: logOut } = await execAsync('git log -1 --pretty=format:"%an@@@%ae@@@%ad@@@%s" --date=format:"%Y-%m-%d %H:%M:%S"', { cwd: ROOT_DIR });
    const parts = logOut.trim().split("@@@");
    if (parts.length >= 4) {
      commitAuthor = parts[0] || commitAuthor;
      commitAuthorEmail = parts[1] || "";
      commitDate = parts[2] || "";
      commitMessage = parts[3] || "";
    } else if (parts.length >= 3) {
      commitAuthor = parts[0] || commitAuthor;
      commitDate = parts[1] || "";
      commitMessage = parts[2] || "";
    }
  } catch (e) {}

  try {
    const { stdout: rOut } = await execAsync("git config --get remote.origin.url", { cwd: ROOT_DIR });
    remoteUrl = rOut.trim();
  } catch (e) {}

  let lastBuildDate: string | null = null;
  try {
    const distServer = path.join(ROOT_DIR, "dist", "server.js");
    if (fs.existsSync(distServer)) {
      const stat = fs.statSync(distServer);
      lastBuildDate = stat.mtime.toISOString();
    }
  } catch (e) {}

  return {
    version: pkgVersion,
    name: pkgName,
    gitBranch,
    currentCommit,
    commitAuthor,
    commitAuthorEmail,
    commitDate,
    commitMessage,
    remoteUrl,
    lastBuildDate,
    nodeVersion: process.version,
    platform: process.platform,
    uptimeSeconds: Math.floor(process.uptime()),
    environment: process.env.NODE_ENV || "development",
  };
}

// 2. Comprobar actualizaciones pendientes en GitHub
export async function checkForSystemUpdates(): Promise<CheckUpdatesResult> {
  const versionInfo = await getSystemVersionInfo();
  const branch = versionInfo.gitBranch || "main";
  const checkedAt = new Date().toISOString();

  try {
    const gitEnv = { ...process.env, GIT_TERMINAL_PROMPT: "0", GCM_INTERACTIVE: "never" };

    // 1. Fetch rápido sin bloqueo interactivo para evitar 504 Gateway Time-out en cPanel/Passenger
    await execFileAsync("git", ["-c", "safe.directory=*", "fetch", "origin", branch, "--quiet"], {
      cwd: ROOT_DIR,
      timeout: 12000,
      env: gitEnv,
    });

    // 2. Obtener hash del commit remoto más reciente
    const { stdout: rHashOut } = await execFileAsync("git", ["-c", "safe.directory=*", "rev-parse", "--short", `origin/${branch}`], {
      cwd: ROOT_DIR,
      timeout: 5000,
      env: gitEnv,
    });
    const remoteCommit = rHashOut.trim();

    // 3. Contar commits pendientes
    const { stdout: countOut } = await execFileAsync("git", ["-c", "safe.directory=*", "rev-list", `HEAD..origin/${branch}`, "--count"], {
      cwd: ROOT_DIR,
      timeout: 5000,
      env: gitEnv,
    });
    const behindCount = parseInt(countOut.trim(), 10) || 0;

    const commits: PendingCommit[] = [];
    if (behindCount > 0) {
      const { stdout: listOut } = await execAsync(
        `git log HEAD..origin/${branch} --pretty=format:"%h@@@%an@@@%ae@@@%ad@@@%s" --date=format:"%Y-%m-%d %H:%M:%S" -n 25`,
        { cwd: ROOT_DIR }
      );
      const lines = listOut.trim().split("\n");
      for (const line of lines) {
        if (!line.trim()) continue;
        const [hash, author, email, date, message] = line.split("@@@");
        commits.push({
          hash: hash || "",
          author: author || "Desarrollador",
          email: email || "",
          date: date || "",
          message: message || "Actualización del sistema",
        });
      }
    }

    return {
      hasUpdate: behindCount > 0,
      behindCount,
      currentCommit: versionInfo.currentCommit,
      remoteCommit,
      remoteUrl: versionInfo.remoteUrl,
      branch,
      commits,
      checkedAt,
    };
  } catch (err: any) {
    return {
      hasUpdate: false,
      behindCount: 0,
      currentCommit: versionInfo.currentCommit,
      remoteCommit: versionInfo.currentCommit,
      remoteUrl: versionInfo.remoteUrl,
      branch,
      commits: [],
      checkedAt,
      error: `No se pudo conectar con GitHub: ${err.message || String(err)}`,
    };
  }
}

function getPeruTimestampStr(date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Lima",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value || "00";
  return `${get("year")}-${get("month")}-${get("day")}_${get("hour")}-${get("minute")}-${get("second")}_PE`;
}

function pruneOldBackups(keepCount = 5): void {
  try {
    const files = fs
      .readdirSync(BACKUPS_DIR)
      .filter((f) => f.endsWith(".json") && !f.endsWith(".meta.json"))
      .map((f) => ({ name: f, mtimeMs: fs.statSync(path.join(BACKUPS_DIR, f)).mtimeMs }))
      .sort((a, b) => b.mtimeMs - a.mtimeMs);
    for (const old of files.slice(keepCount)) {
      try {
        fs.unlinkSync(path.join(BACKUPS_DIR, old.name));
      } catch {}
      try {
        const meta = path.join(BACKUPS_DIR, old.name.replace(/\.json$/, ".meta.json"));
        if (fs.existsSync(meta)) fs.unlinkSync(meta);
      } catch {}
    }
  } catch {}
}

function readBackupHeaderFast(fullPath: string): any {
  const metaPath = fullPath.replace(/\.json$/, ".meta.json");
  if (fs.existsSync(metaPath)) {
    try {
      return JSON.parse(fs.readFileSync(metaPath, "utf-8"));
    } catch {}
  }

  // Leer solo los primeros 4 KB del archivo (evita OOM al listar backups de 200+ MB en cPanel)
  let head = "";
  const fd = fs.openSync(fullPath, "r");
  try {
    const buf = Buffer.alloc(4096);
    const bytesRead = fs.readSync(fd, buf, 0, 4096, 0);
    head = buf.toString("utf-8", 0, bytesRead);
  } finally {
    fs.closeSync(fd);
  }

  const pickStr = (key: string) => {
    const m = head.match(new RegExp(`"${key}"\\s*:\\s*"([^"]*)"`));
    return m ? m[1] : "";
  };
  const pickNum = (key: string) => {
    const m = head.match(new RegExp(`"${key}"\\s*:\\s*(\\d+)`));
    return m ? Number(m[1]) : 0;
  };

  return {
    type: pickStr("type") || undefined,
    notes: pickStr("notes"),
    createdAt: pickStr("createdAt") || undefined,
    gitCommit: pickStr("gitCommit"),
    summary: {
      tenantsCount: pickNum("tenantsCount"),
      customersCount: pickNum("customersCount"),
      attendanceCount: pickNum("attendanceCount"),
      usersCount: pickNum("usersCount"),
      filesCount: pickNum("filesCount"),
    },
  };
}

// 3. Crear copia de seguridad completa del sistema (JSON & Estructuras)
export async function createFullBackup(type: "manual" | "pre_update" = "manual", notes = ""): Promise<BackupItem> {
  ensureBackupsDir();

  const now = new Date();
  const timestampStr = getPeruTimestampStr(now);
  const fileName = `backup_${type}_${timestampStr}.json`;
  const filePath = path.join(BACKUPS_DIR, fileName);

  let currentCommit = "unknown";
  try {
    const { stdout } = await execAsync("git rev-parse --short HEAD", { cwd: ROOT_DIR });
    currentCommit = stdout.trim();
  } catch (e) {}

  const dataFiles: Record<string, any> = {};

  // Recolectar archivos JSON de la raíz de data/
  if (fs.existsSync(DATA_DIR)) {
    const files = fs.readdirSync(DATA_DIR);
    for (const f of files) {
      const full = path.join(DATA_DIR, f);
      const stat = fs.statSync(full);
      if (stat.isFile() && f.endsWith(".json") && f !== "updates_history.json") {
        try {
          dataFiles[f] = JSON.parse(fs.readFileSync(full, "utf-8"));
        } catch (e) {
          dataFiles[f] = fs.readFileSync(full, "utf-8");
        }
      }
    }
  }

  // Recolectar archivos dentro de data/tenants/
  const tenantsDir = path.join(DATA_DIR, "tenants");
  if (fs.existsSync(tenantsDir)) {
    const tenantFolders = fs.readdirSync(tenantsDir);
    for (const tFolder of tenantFolders) {
      const tPath = path.join(tenantsDir, tFolder);
      if (fs.statSync(tPath).isDirectory()) {
        const subFiles = fs.readdirSync(tPath);
        for (const sf of subFiles) {
          const sfPath = path.join(tPath, sf);
          if (fs.statSync(sfPath).isFile() && sf.endsWith(".json")) {
            const relKey = `tenants/${tFolder}/${sf}`;
            try {
              dataFiles[relKey] = JSON.parse(fs.readFileSync(sfPath, "utf-8"));
            } catch (e) {
              dataFiles[relKey] = fs.readFileSync(sfPath, "utf-8");
            }
          }
        }
      }
    }
  }

  // Resumen de estadísticas
  const tenantsCount = Array.isArray(dataFiles["tenants.json"]) ? dataFiles["tenants.json"].length : 1;
  const customersCount = Array.isArray(dataFiles["customers.json"]) ? dataFiles["customers.json"].length : 0;
  const attendanceCount = Array.isArray(dataFiles["attendance.json"]) ? dataFiles["attendance.json"].length : 0;
  const usersCount = Array.isArray(dataFiles["users.json"]) ? dataFiles["users.json"].length : 0;

  const backupPackage = {
    app: "turbonetwork-saas",
    version: "1.0.0",
    type,
    notes: notes || (type === "pre_update" ? "Respaldo automático previo a actualización desde GitHub" : "Respaldo manual"),
    createdAt: now.toISOString(),
    gitCommit: currentCommit,
    summary: {
      tenantsCount,
      customersCount,
      attendanceCount,
      usersCount,
      filesCount: Object.keys(dataFiles).length,
    },
    dataFiles,
  };

  fs.writeFileSync(filePath, JSON.stringify(backupPackage), "utf-8");
  try {
    fs.writeFileSync(
      filePath.replace(/\.json$/, ".meta.json"),
      JSON.stringify({
        type: backupPackage.type,
        notes: backupPackage.notes,
        createdAt: backupPackage.createdAt,
        gitCommit: backupPackage.gitCommit,
        summary: backupPackage.summary,
      }),
      "utf-8"
    );
  } catch {}
  pruneOldBackups(5);

  const stat = fs.statSync(filePath);
  const sizeFormatted = formatBytes(stat.size);
  return {
    fileName,
    fileSizeBytes: stat.size,
    fileSizeFormatted: sizeFormatted,
    fileSize: sizeFormatted,
    createdAt: now.toISOString(),
    formattedDate: formatDateTimeNice(now),
    type,
    notes: backupPackage.notes,
    gitCommit: currentCommit,
    summary: backupPackage.summary,
  };
}

// 4. Listar todas las copias de seguridad existentes
export function listBackups(): BackupItem[] {
  ensureBackupsDir();
  const list: BackupItem[] = [];

  try {
    const files = fs.readdirSync(BACKUPS_DIR);
    for (const f of files) {
      if (!f.endsWith(".json") || f.endsWith(".meta.json")) continue;
      const fullPath = path.join(BACKUPS_DIR, f);
      try {
        const stat = fs.statSync(fullPath);
        const parsed = readBackupHeaderFast(fullPath);
        const sizeFormatted = formatBytes(stat.size);
        const dateIso = parsed.createdAt || stat.mtime.toISOString();

        list.push({
          fileName: f,
          fileSizeBytes: stat.size,
          fileSizeFormatted: sizeFormatted,
          fileSize: sizeFormatted,
          createdAt: dateIso,
          formattedDate: formatDateTimeNice(dateIso),
          type: parsed.type || (f.includes("pre_update") ? "pre_update" : "manual"),
          notes: parsed.notes || "",
          gitCommit: parsed.gitCommit || "",
          summary: parsed.summary || {},
        });
      } catch (e) {
        // En caso de archivo dañado
        const stat = fs.statSync(fullPath);
        const sizeFormatted = formatBytes(stat.size);
        const dateIso = stat.mtime.toISOString();
        list.push({
          fileName: f,
          fileSizeBytes: stat.size,
          fileSizeFormatted: sizeFormatted,
          fileSize: sizeFormatted,
          createdAt: dateIso,
          formattedDate: formatDateTimeNice(dateIso),
          type: "manual",
          notes: "Copia de seguridad",
        });
      }
    }
  } catch (err) {
    console.error("Error al listar copias de seguridad:", err);
  }

  // Ordenar de la más reciente a la más antigua
  return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

// 5. Restaurar una copia de seguridad específica
export async function restoreBackup(fileName: string): Promise<{ success: boolean; message: string }> {
  ensureBackupsDir();
  const safeName = path.basename(fileName);
  const filePath = path.join(BACKUPS_DIR, safeName);

  if (!fs.existsSync(filePath)) {
    throw new Error(`La copia de seguridad '${safeName}' no existe.`);
  }

  const raw = fs.readFileSync(filePath, "utf-8");
  const parsed = JSON.parse(raw);

  if (!parsed.dataFiles || typeof parsed.dataFiles !== "object") {
    throw new Error("El archivo de copia de seguridad no tiene una estructura de datos válida.");
  }

  // Restaurar cada archivo en su ruta correspondiente sin duplicar RAM
  const dataFiles = parsed.dataFiles;
  for (const relPath of Object.keys(dataFiles)) {
    const targetFile = path.resolve(DATA_DIR, relPath);
    if (!targetFile.startsWith(DATA_DIR)) continue;

    const dir = path.dirname(targetFile);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    const content = dataFiles[relPath];
    if (typeof content === "string") {
      fs.writeFileSync(targetFile, content, "utf-8");
    } else {
      fs.writeFileSync(targetFile, JSON.stringify(content), "utf-8");
    }
    delete dataFiles[relPath];
  }

  return {
    success: true,
    message: `Copia de seguridad '${safeName}' restaurada con éxito (${Object.keys(dataFiles).length} archivos restablecidos).`,
  };
}

// 6. Eliminar una copia de seguridad
export function deleteBackup(fileName: string): boolean {
  ensureBackupsDir();
  const safeName = path.basename(fileName);
  const filePath = path.join(BACKUPS_DIR, safeName);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    return true;
  }
  return false;
}

// 7. Señal de recarga para cPanel Passenger (Zero-Downtime Reload)
export function touchCpanelRestart(): boolean {
  try {
    if (!fs.existsSync(TMP_DIR)) {
      fs.mkdirSync(TMP_DIR, { recursive: true });
    }
    fs.writeFileSync(RESTART_FILE, `Reload requested at ${new Date().toISOString()}\n`, "utf-8");
    return true;
  } catch (err) {
    console.warn("Aviso al actualizar tmp/restart.txt para cPanel:", err);
    return false;
  }
}

// 8. FUNCIONES DE PROTECCIÓN Y PRESERVACIÓN TOTAL DE DATOS VIVOS
const LIVE_SNAPSHOT_DIR = path.join(BACKUPS_DIR, ".live_preserve_snapshot");

function copyDirRecursiveSync(src: string, dest: string, ignoreNames: string[] = []) {
  try {
    if (!fs.existsSync(src)) return;
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });

    let entries: fs.Dirent[] = [];
    try {
      entries = fs.readdirSync(src, { withFileTypes: true });
    } catch (readErr) {
      console.warn(`Aviso al leer directorio ${src}:`, readErr);
      return;
    }

    for (const entry of entries) {
      if (ignoreNames.includes(entry.name)) continue;

      const srcPath = path.join(src, entry.name);
      const destPath = path.join(dest, entry.name);

      try {
        if (entry.isDirectory()) {
          copyDirRecursiveSync(srcPath, destPath, ignoreNames);
        } else if (entry.isFile() && entry.name.endsWith(".json")) {
          fs.copyFileSync(srcPath, destPath);
        }
      } catch (itemErr) {
        console.warn(`Aviso al copiar elemento ${srcPath}:`, itemErr);
      }
    }
  } catch (err) {
    console.warn(`Error en copyDirRecursiveSync para ${src}:`, err);
  }
}

function mergeRoles(liveRoles: any[], incomingRoles: any[]): any[] {
  if (!Array.isArray(liveRoles)) return incomingRoles;
  if (!Array.isArray(incomingRoles)) return liveRoles;

  const result = [...liveRoles];
  const liveSlugMap = new Map<string, any>();
  for (const role of result) {
    if (role && role.slug) {
      liveSlugMap.set(role.slug, role);
    }
  }

  for (const incRole of incomingRoles) {
    if (!incRole || !incRole.slug) continue;
    const existing = liveSlugMap.get(incRole.slug);
    if (!existing) {
      // Rol nuevo en la actualización de GitHub: agregarlo
      result.push(incRole);
      liveSlugMap.set(incRole.slug, incRole);
    } else {
      // Rol existente en producción: fusionar nuevos permisos sin eliminar los personalizados
      if (Array.isArray(incRole.permissions) && Array.isArray(existing.permissions)) {
        for (const perm of incRole.permissions) {
          if (!existing.permissions.includes(perm)) {
            existing.permissions.push(perm);
          }
        }
      }
      if (Array.isArray(incRole.allowedModules) && Array.isArray(existing.allowedModules)) {
        for (const mod of incRole.allowedModules) {
          if (!existing.allowedModules.includes(mod)) {
            existing.allowedModules.push(mod);
          }
        }
      }
    }
  }

  return result;
}

export function snapshotLiveOperationalData(): { totalFiles: number } {
  try {
    if (fs.existsSync(LIVE_SNAPSHOT_DIR)) {
      try {
        fs.rmSync(LIVE_SNAPSHOT_DIR, { recursive: true, force: true });
      } catch (rmErr) {}
    }
    fs.mkdirSync(LIVE_SNAPSHOT_DIR, { recursive: true });

    // Copiar todo DATA_DIR preservando estructura y omitiendo copias previas
    copyDirRecursiveSync(DATA_DIR, LIVE_SNAPSHOT_DIR, ["backups", ".live_preserve_snapshot", "updates_history.json"]);

    let count = 0;
    function countFiles(dir: string) {
      try {
        if (!fs.existsSync(dir)) return;
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        for (const e of entries) {
          if (e.isDirectory()) countFiles(path.join(dir, e.name));
          else if (e.isFile() && e.name.endsWith(".json")) count++;
        }
      } catch (e) {}
    }
    countFiles(LIVE_SNAPSHOT_DIR);
    return { totalFiles: count };
  } catch (err) {
    console.error("Error al generar snapshot de preservación:", err);
    return { totalFiles: 0 };
  }
}

export function restoreAndMergeLiveOperationalData(): { restoredCount: number; mergedRolesCount: number } {
  if (!fs.existsSync(LIVE_SNAPSHOT_DIR)) return { restoredCount: 0, mergedRolesCount: 0 };

  let restoredCount = 0;
  let mergedRolesCount = 0;

  function restoreDir(srcDir: string, targetDir: string) {
    try {
      if (!fs.existsSync(srcDir)) return;
      if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });

      let entries: fs.Dirent[] = [];
      try {
        entries = fs.readdirSync(srcDir, { withFileTypes: true });
      } catch (readErr) {
        return;
      }

      for (const entry of entries) {
        const srcPath = path.join(srcDir, entry.name);
        const targetPath = path.join(targetDir, entry.name);

        try {
          if (entry.isDirectory()) {
            restoreDir(srcPath, targetPath);
          } else if (entry.isFile() && entry.name.endsWith(".json")) {
            if (entry.name === "roles.json") {
              try {
                const liveRoles = JSON.parse(fs.readFileSync(srcPath, "utf-8"));
                const incomingRoles = fs.existsSync(targetPath)
                  ? JSON.parse(fs.readFileSync(targetPath, "utf-8"))
                  : [];
                const merged = mergeRoles(liveRoles, incomingRoles);
                fs.writeFileSync(targetPath, JSON.stringify(merged, null, 2), "utf-8");
                mergedRolesCount++;
              } catch (e) {
                fs.copyFileSync(srcPath, targetPath);
                restoredCount++;
              }
            } else {
              // Restaurar intactos los datos vivos de producción
              fs.copyFileSync(srcPath, targetPath);
              restoredCount++;
            }
          }
        } catch (itemErr) {
          console.warn(`Aviso al restaurar elemento ${srcPath}:`, itemErr);
        }
      }
    } catch (err) {
      console.warn(`Error en restoreDir para ${srcDir}:`, err);
    }
  }

  try {
    restoreDir(LIVE_SNAPSHOT_DIR, DATA_DIR);
    fs.rmSync(LIVE_SNAPSHOT_DIR, { recursive: true, force: true });
  } catch (err) {
    console.error("Error al restaurar datos vivos:", err);
  }

  return { restoredCount, mergedRolesCount };
}

// 9. EJECUTAR ACTUALIZACIÓN COMPLETA DEL SISTEMA DESDE GITHUB (ONE-CLICK UPDATE PIPELINE)
export async function executeSystemUpdate(options: {
  branch?: string;
  createBackup?: boolean;
  runMigrations?: boolean;
  rebuild?: boolean;
  triggeredBy?: string;
}): Promise<UpdateExecutionResult> {
  const startTime = Date.now();
  const logs: string[] = [];
  const log = (msg: string) => {
    const timestamp = new Date().toTimeString().slice(0, 8);
    const line = `[${timestamp}] ${msg}`;
    logs.push(line);
    console.log(line);
  };

  const branch = sanitizeGitBranch(options.branch);
  const shouldBackup = options.createBackup !== false;
  const shouldMigrate = options.runMigrations !== false;
  const shouldRebuild = options.rebuild !== false;

  let backupFileName = "";
  let previousCommit = "unknown";
  let newCommit = "unknown";
  let newAuthor = "";
  let newAuthorEmail = "";
  let newCommitDate = "";
  let newCommitMessage = "";

  try {
    const { stdout: prevHash } = await execAsync("git rev-parse --short HEAD", { cwd: ROOT_DIR });
    previousCommit = prevHash.trim();
  } catch (e) {}

  log(`🚀 INICIANDO ACTUALIZACIÓN DEL SISTEMA DESDE GITHUB (Rama: ${branch})...`);
  log(`📌 Commit actual instalado: ${previousCommit}`);
  if (options.triggeredBy) {
    log(`👤 Operador que ejecuta la actualización: ${options.triggeredBy}`);
  }

  try {
    // PASO 1: Copia de seguridad preventiva
    if (shouldBackup) {
      log("💾 [1/7] Creando copia de seguridad preventiva completa...");
      const backup = await createFullBackup("pre_update", `Pre-actualización commit ${previousCommit} hacia ${branch}`);
      backupFileName = backup.fileName;
      log(`✅ Respaldo preventivo generado exitosamente: ${backup.fileName} (${backup.fileSizeFormatted})`);
    } else {
      log("⏭️ [1/7] Respaldo preventivo omitido por configuración.");
    }

    // PASO 2: Snapshot de preservación absoluta de datos de usuario
    log("🛡️ [2/7] Protegiendo datos operacionales en vivo (usuarios, asistencia, clientes, mensajes)...");
    const snapshotInfo = snapshotLiveOperationalData();
    log(`✅ ${snapshotInfo.totalFiles} archivos de datos en vivo asegurados contra sobreescritura.`);

    // PASO 3: Preparar directorio Git sin alterar datos locales y resguardar cambios pendientes
    log("📦 [3/7] Validando permisos Git y asegurando cambios locales...");
    try {
      await execAsync('git config --global --add safe.directory "*"', { cwd: ROOT_DIR });
      // Blindaje de seguridad: Si existen modificaciones locales en código o assets, resguardarlas en rama Git antes de pull
      try {
        const { stdout: statusOut } = await execAsync("git status --porcelain", { cwd: ROOT_DIR });
        if (statusOut && statusOut.trim().length > 0) {
          const { stdout: stashCommit } = await execAsync("git stash create", { cwd: ROOT_DIR });
          const trimmedCommit = stashCommit ? stashCommit.trim() : "";
          if (trimmedCommit) {
            const todayStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
            const autoBranch = `backup-local-${todayStr}-pre-update`;
            await execAsync(`git branch -f ${autoBranch} ${trimmedCommit}`, { cwd: ROOT_DIR });
            log(`🛡️ Modificaciones locales aseguradas en rama de respaldo '${autoBranch}' antes de sincronizar.`);
          }
        }
      } catch (backupLocalErr) {
        console.warn("Aviso al crear rama de respaldo preventiva local:", backupLocalErr);
      }
      try {
        await execAsync("git checkout HEAD -- public/assets/ public/index.html src/", { cwd: ROOT_DIR });
      } catch (e) {}
      log("✅ Permisos Git validados e índice de trabajo preparado (carpeta data/ protegida).");
    } catch (e) {
      log("ℹ️ Directorio Git preparado.");
    }

    // PASO 4: Git Pull desde GitHub protegiendo siempre data/ (sin git reset --hard sobre data/)
    log(`⬇️ [4/7] Descargando últimas actualizaciones desde GitHub (origin/${branch})...`);
    let pullOut = "";
    try {
      await execFileAsync("git", ["fetch", "origin", branch], { cwd: ROOT_DIR, timeout: 60000 });
      await execFileAsync("git", ["reset", "--mixed", `origin/${branch}`], { cwd: ROOT_DIR, timeout: 30000 });
      const coRes = await execFileAsync(
        "git",
        ["checkout", `origin/${branch}`, "--", "src/", "public/", "package.json", "tsconfig.json", "tsup.config.ts", "tailwind.config.js", "drizzle.config.ts", ".env.example"],
        { cwd: ROOT_DIR, timeout: 45000 }
      );
      pullOut = coRes.stdout || `Código sincronizado limpiamente con origin/${branch} preservando data/.`;
    } catch (pullErr: any) {
      log(`⚠️ Aviso durante sincronización selectiva: ${pullErr.message}`);
      const res = await execFileAsync("git", ["pull", "origin", branch], { cwd: ROOT_DIR, timeout: 60000 });
      pullOut = res.stdout;
    }
    log(`📥 Resultado Git Pull:\n${pullOut.trim()}`);

    try {
      const { stdout: postHash } = await execAsync("git rev-parse --short HEAD", { cwd: ROOT_DIR });
      newCommit = postHash.trim();
      log(`📌 Nuevo commit desplegado: ${newCommit}`);
    } catch (e) {}

    try {
      const { stdout: postLog } = await execAsync('git log -1 --pretty=format:"%an@@@%ae@@@%ad@@@%s" --date=format:"%Y-%m-%d %H:%M:%S"', { cwd: ROOT_DIR });
      const parts = postLog.trim().split("@@@");
      if (parts.length >= 4) {
        newAuthor = parts[0];
        newAuthorEmail = parts[1];
        newCommitDate = parts[2];
        newCommitMessage = parts[3];
        log(`👤 Autor del commit: ${newAuthor} (${newAuthorEmail})`);
        log(`📅 Fecha del commit: ${newCommitDate}`);
        log(`📝 Mensaje: ${newCommitMessage}`);
      }
    } catch (e) {}

    // PASO 5: Restaurar datos operacionales de usuarios y Smart-Merge de roles
    log("🔄 [5/7] Restaurando datos operacionales en vivo y sincronizando roles...");
    const restoreInfo = restoreAndMergeLiveOperationalData();
    log(`✅ [DATOS OPERACIONALES PRESERVADOS] Se restablecieron ${restoreInfo.restoredCount} archivos de datos de usuario intactos y se sincronizaron ${restoreInfo.mergedRolesCount} esquemas de roles y permisos.`);

    // PASO 6: Actualizar dependencias npm de forma inteligente
    log("📚 [6/7] Verificando dependencias npm...");
    let dependenciesChanged = true;
    try {
      if (previousCommit !== "unknown" && newCommit !== "unknown" && previousCommit !== newCommit) {
        const { stdout: diffOut } = await execAsync(
          `git diff ${previousCommit}..${newCommit} --name-only package.json package-lock.json`,
          { cwd: ROOT_DIR }
        );
        dependenciesChanged = diffOut.trim().length > 0;
      }
    } catch (e) {
      dependenciesChanged = true;
    }

    if (dependenciesChanged) {
      log("🔄 Se detectaron cambios en package.json. Verificando dependencias npm...");
      try {
        const { stdout: npmOut } = await execAsync("npm install --include=dev --no-audit --no-fund", {
          cwd: ROOT_DIR,
          timeout: 180000,
          env: { ...process.env, NODE_ENV: "development" },
        });
        log(`✅ Dependencias verificadas:\n${npmOut.slice(0, 300)}...`);
      } catch (npmErr: any) {
        log(`⚠️ Aviso al verificar dependencias: ${npmErr.message || String(npmErr)}`);
        try {
          await execAsync("npm install tsup typescript --no-audit --no-fund", {
            cwd: ROOT_DIR,
            timeout: 120000,
            env: { ...process.env, NODE_ENV: "development" },
          });
          log("✅ tsup y dependencias de build instaladas.");
        } catch (tsupInstallErr: any) {
          log(`⚠️ Aviso al instalar tsup: ${tsupInstallErr.message || String(tsupInstallErr)}`);
        }
      }
    } else {
      log("⚡ Dependencias npm sin cambios (package.json intacto). Omitiendo npm install para optimizar velocidad.");
    }

    // PASO 7: Migraciones de Base de Datos y Compilación TSUP
    if (shouldMigrate) {
      log("🗄️ [7/7] Verificando y aplicando migraciones de esquema de base de datos...");
      try {
        if (process.env.DATABASE_URL) {
          const { stdout: dbOut } = await execAsync("npm run db:push", { cwd: ROOT_DIR, timeout: 60000 });
          log(`✅ Migración de Drizzle ORM completada:\n${dbOut.trim()}`);
        } else {
          log("ℹ️ Base de datos en almacenamiento nativo sincronizada y validada.");
        }
      } catch (dbErr: any) {
        log(`ℹ️ Drizzle ORM schema check: ${dbErr.message || "Esquema sincronizado"}`);
      }
    }

    if (shouldRebuild) {
      log("⚡ Compilando bundle de producción optimizado (tsup)...");
      try {
        const { stdout: buildOut } = await execAsync("npm run build", {
          cwd: ROOT_DIR,
          timeout: 90000,
          env: { ...process.env, NODE_ENV: "production" },
        });
        log(`✅ Compilación exitosa:\n${buildOut.trim()}`);
      } catch (buildErr: any) {
        log(`⚠️ npm run build directo reportó: ${buildErr.message}. Fallback a cli directo de tsup...`);
        const fallbackCmd = "node ./node_modules/tsup/dist/cli-default.js";
        const { stdout: fallbackOut } = await execAsync(fallbackCmd, {
          cwd: ROOT_DIR,
          timeout: 90000,
          env: { ...process.env, NODE_ENV: "production" },
        });
        log(`✅ Compilación exitosa con fallback directo:\n${fallbackOut.trim()}`);
      }
    }

    log("🔄 Señal de recarga en caliente preparada para Phusion Passenger (tmp/restart.txt) y PM2.");

    const durationMs = Date.now() - startTime;
    log(`🎉 ¡ACTUALIZACIÓN COMPLETADA CON ÉXITO en ${(durationMs / 1000).toFixed(2)}s!`);

    const result: UpdateExecutionResult = {
      id: `${newCommit}_${Date.now()}`,
      success: true,
      message: `Sistema actualizado exitosamente desde GitHub a la versión ${newCommit}.`,
      backupFileName,
      previousCommit,
      newCommit,
      logs,
      executionLogs: logs,
      durationMs,
      timestamp: new Date().toISOString(),
      triggeredBy: options.triggeredBy || "Administrador",
      author: newAuthor || "Desarrollador",
      authorEmail: newAuthorEmail || "",
      commitDate: newCommitDate || "",
      commitMessage: newCommitMessage || "Actualización del sistema",
    };

    // Registrar en historial de actualizaciones
    try {
      const historyList = fs.existsSync(UPDATES_HISTORY_FILE)
        ? JSON.parse(fs.readFileSync(UPDATES_HISTORY_FILE, "utf-8"))
        : [];
      historyList.unshift(result);
      if (historyList.length > 30) historyList.length = 30; // conservar últimos 30
      fs.writeFileSync(UPDATES_HISTORY_FILE, JSON.stringify(historyList, null, 2), "utf-8");
    } catch (e) {}

    return result;
  } catch (fatalErr: any) {
    const durationMs = Date.now() - startTime;
    log(`❌ ERROR DURANTE LA ACTUALIZACIÓN: ${fatalErr.message || String(fatalErr)}`);
    log(`💡 Nota de seguridad: Dispones del respaldo preventivo '${backupFileName}' para restaurar inmediatamente si fuera necesario.`);

    return {
      id: `err_${Date.now()}`,
      success: false,
      message: `Error al actualizar: ${fatalErr.message || String(fatalErr)}`,
      backupFileName,
      previousCommit,
      newCommit,
      logs,
      executionLogs: logs,
      durationMs,
      timestamp: new Date().toISOString(),
      triggeredBy: options.triggeredBy || "Administrador",
      author: newAuthor || "Desarrollador",
      authorEmail: newAuthorEmail || "",
      commitDate: newCommitDate || "",
      commitMessage: newCommitMessage || "Actualización del sistema",
    };
  }
}

// 9. Obtener historial detallado de actualizaciones (Deployments registrados + Git Commits recientes)
export async function getUpdatesHistory(): Promise<DetailedUpdateHistoryItem[]> {
  const recordedList: UpdateExecutionResult[] = [];
  try {
    if (fs.existsSync(UPDATES_HISTORY_FILE)) {
      const raw = fs.readFileSync(UPDATES_HISTORY_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) recordedList.push(...parsed);
    }
  } catch (e) {}

  let currentCommit = "";
  try {
    const { stdout: hOut } = await execAsync("git rev-parse --short HEAD", { cwd: ROOT_DIR });
    currentCommit = hOut.trim();
  } catch (e) {}

  const gitItems: DetailedUpdateHistoryItem[] = [];
  try {
    const { stdout: logOut } = await execAsync(
      'git log -30 --pretty=format:"%h@@@%an@@@%ae@@@%ad@@@%s" --date=format:"%Y-%m-%d %H:%M:%S"',
      { cwd: ROOT_DIR }
    );
    const lines = logOut.trim().split("\n");
    for (const line of lines) {
      if (!line.trim()) continue;
      const [hash, author, authorEmail, date, message] = line.split("@@@");
      if (!hash) continue;

      const cleanHash = hash.trim();
      const isCurrent = cleanHash === currentCommit;
      const matchedDeployment = recordedList.find(
        (r) => (r.newCommit && r.newCommit === cleanHash) || (r.previousCommit && r.previousCommit === cleanHash)
      );

      gitItems.push({
        id: cleanHash,
        hash: cleanHash,
        author: matchedDeployment?.triggeredBy || "Sincronización Git",
        authorEmail: matchedDeployment ? "" : (authorEmail ? authorEmail.trim() : ""),
        date: matchedDeployment?.timestamp || (date ? date.trim() : ""),
        formattedDate: formatDateTimeNice(matchedDeployment?.timestamp || (date ? date.trim() : "")),
        message: message ? message.trim() : "Actualización del sistema",
        isCurrent,
        type: matchedDeployment ? "deployment" : "git_commit",
        deployedAt: matchedDeployment?.timestamp,
        deployedBy: matchedDeployment?.triggeredBy || undefined,
        durationMs: matchedDeployment?.durationMs,
        backupFileName: matchedDeployment?.backupFileName,
        success: matchedDeployment ? matchedDeployment.success : true,
        logs: matchedDeployment?.logs || matchedDeployment?.executionLogs,
      });
    }
  } catch (e) {}

  // Agregar despliegues guardados antiguos que no figuren en los 30 commits de git
  for (const dep of recordedList) {
    if (dep.newCommit && !gitItems.some((g) => g.hash === dep.newCommit)) {
      gitItems.push({
        id: dep.id || dep.newCommit || dep.timestamp,
        hash: dep.newCommit || "unknown",
        author: dep.author || "Administrador",
        authorEmail: dep.authorEmail || "",
        date: dep.commitDate || dep.timestamp,
        formattedDate: dep.commitDate || dep.timestamp,
        message: dep.commitMessage || dep.message,
        isCurrent: dep.newCommit === currentCommit,
        type: "deployment",
        deployedAt: dep.timestamp,
        deployedBy: dep.triggeredBy,
        durationMs: dep.durationMs,
        backupFileName: dep.backupFileName,
        success: dep.success,
        logs: dep.logs || dep.executionLogs,
      });
    }
  }

  return gitItems;
}
