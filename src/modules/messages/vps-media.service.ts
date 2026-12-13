import fs from "fs";
import path from "path";
import crypto from "crypto";
import { execFile } from "child_process";
import { promisify } from "util";
import ffmpegPath from "ffmpeg-static";
import { env } from "../../config/env";
import { omnichannelDb as db } from "./omnichannel-db";

const execFileAsync = promisify(execFile);

export const OMNICHANNEL_MEDIA_DIR = path.resolve(process.cwd(), "data", "media");

export type MediaCategory = "image" | "video" | "audio" | "document" | "sticker";

export interface MediaStorageSettings {
  vpsStorageEnabled: boolean;
  compressEnabled: boolean;
  publicBaseUrl: string;
  autoCleanupEnabled: boolean;
  autoCleanupDays: number;
  autoCleanupTypes: MediaCategory[];
}

export interface MediaStorageStats {
  totalFiles: number;
  totalBytes: number;
  totalMB: number;
  byType: Record<MediaCategory | "other", { count: number; bytes: number; mb: number }>;
  oldestFileDate: string | null;
}

const DEFAULT_STORAGE_SETTINGS: MediaStorageSettings = {
  vpsStorageEnabled: true,
  compressEnabled: true,
  publicBaseUrl: "",
  autoCleanupEnabled: false,
  autoCleanupDays: 30,
  autoCleanupTypes: ["image", "video", "audio", "document", "sticker"],
};

function ensureMediaDir(): void {
  if (!fs.existsSync(OMNICHANNEL_MEDIA_DIR)) {
    fs.mkdirSync(OMNICHANNEL_MEDIA_DIR, { recursive: true });
  }
}

function getSigningSecret(): string {
  return String(env.JWT_SECRET || process.env.JWT_SECRET || "turbonetwork_media_sign_2026");
}

/**
 * Genera una URL pública firmada con HMAC-SHA256 válida por `ttlSeconds` (default 15 min)
 * para que Octuvia/Meta descargue archivos directamente desde tu VPS sin usar POST /media.
 */
export function buildSignedVpsMediaUrl(
  publicBaseUrl: string,
  filename: string,
  ttlSeconds = 900
): string {
  const safeName = path.basename(filename);
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(`${safeName}.${exp}`)
    .digest("hex");
  const base = publicBaseUrl.replace(/\/+$/, "");
  return `${base}/media/signed/${encodeURIComponent(safeName)}?exp=${exp}&sig=${sig}`;
}

export function verifySignedVpsMediaToken(
  filename: string,
  expRaw: string | undefined,
  sigRaw: string | undefined
): boolean {
  if (!filename || !expRaw || !sigRaw) return false;
  const exp = Number(expRaw);
  if (!Number.isFinite(exp) || Date.now() / 1000 > exp) return false;
  const safeName = path.basename(filename);
  const expected = crypto
    .createHmac("sha256", getSigningSecret())
    .update(`${safeName}.${exp}`)
    .digest("hex");
  const a = Buffer.from(sigRaw, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  try {
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export function inferCategoryFromFilename(filename: string): MediaCategory | "other" {
  const lower = filename.toLowerCase();
  if (lower.includes("_sticker_") || lower.endsWith(".webp")) return "sticker";
  if (/\.(jpg|jpeg|png|gif|bmp|avif)$/.test(lower)) return "image";
  if (/\.(mp4|mov|webm|mkv|avi|3gp)$/.test(lower)) return "video";
  if (/\.(ogg|opus|mp3|m4a|wav|aac)$/.test(lower)) return "audio";
  if (/\.(pdf|doc|docx|xls|xlsx|ppt|pptx|csv|txt|zip|rar)$/.test(lower)) return "document";
  return "other";
}

function extFromMimeOrUrl(mimeType: string, fallbackUrl = "", fallbackFilename = ""): string {
  const cleanMime = String(mimeType || "").split(";")[0].trim().toLowerCase();
  const map: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/jpg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/gif": "gif",
    "video/mp4": "mp4",
    "video/quicktime": "mov",
    "video/webm": "webm",
    "audio/ogg": "ogg",
    "audio/mpeg": "mp3",
    "audio/mp4": "m4a",
    "audio/aac": "aac",
    "audio/wav": "wav",
    "audio/webm": "webm",
    "application/pdf": "pdf",
    "text/plain": "txt",
    "text/csv": "csv",
    "application/zip": "zip",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "xlsx",
  };
  if (map[cleanMime]) return map[cleanMime];
  const fromName = fallbackFilename.includes(".")
    ? fallbackFilename.split(".").pop()!.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 8)
    : "";
  if (fromName) return fromName;
  try {
    const u = new URL(fallbackUrl);
    const base = path.basename(u.pathname);
    if (base.includes(".")) {
      return base.split(".").pop()!.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 8);
    }
  } catch {
    // ignorar
  }
  return "bin";
}

/**
 * Comprime imágenes, videos, audios y documentos en el VPS para ahorrar almacenamiento
 * sin pérdida perceptible de calidad. Siempre conserva el original si falla o no ahorra espacio.
 */
export async function compressMediaFileInPlace(
  filePath: string,
  category: MediaCategory | "other"
): Promise<{ compressed: boolean; originalBytes: number; finalBytes: number; finalPath: string }> {
  const origStat = fs.statSync(filePath);
  const originalBytes = origStat.size;

  // Omitir archivos muy pequeños (< 30 KB)
  if (originalBytes < 30 * 1024) {
    return { compressed: false, originalBytes, finalBytes: originalBytes, finalPath: filePath };
  }

  if (category === "sticker" || category === "other") {
    return { compressed: false, originalBytes, finalBytes: originalBytes, finalPath: filePath };
  }

  const ext = path.extname(filePath).toLowerCase();
  const baseNoExt = filePath.slice(0, -ext.length);

  try {
    if (category === "document") {
      // 1. PDF: optimizar con Ghostscript (gs / gswin64c) si está instalado en el servidor
      if (ext === ".pdf" && originalBytes > 120 * 1024) {
        const tmpPdf = `${baseNoExt}.opt.pdf`;
        const gsBin = process.platform === "win32" ? "gswin64c" : "gs";
        try {
          await execFileAsync(
            gsBin,
            [
              "-sDEVICE=pdfwrite",
              "-dCompatibilityLevel=1.4",
              "-dPDFSETTINGS=/ebook",
              "-dNOPAUSE",
              "-dQUIET",
              "-dBATCH",
              `-sOutputFile=${tmpPdf}`,
              filePath,
            ],
            { timeout: 35000 }
          );
          if (fs.existsSync(tmpPdf)) {
            const newSize = fs.statSync(tmpPdf).size;
            if (newSize > 0 && newSize < originalBytes * 0.94) {
              fs.renameSync(tmpPdf, filePath);
              return { compressed: true, originalBytes, finalBytes: newSize, finalPath: filePath };
            }
            fs.unlinkSync(tmpPdf);
          }
        } catch {
          if (fs.existsSync(tmpPdf)) fs.unlinkSync(tmpPdf);
        }
      }

      // 2. Documentos de texto estructurado (JSON / SVG / XML / HTML): minificar sin alterar datos
      if (ext === ".json") {
        const raw = fs.readFileSync(filePath, "utf8");
        const minified = JSON.stringify(JSON.parse(raw));
        const newBytes = Buffer.byteLength(minified, "utf8");
        if (newBytes > 0 && newBytes < originalBytes * 0.95) {
          fs.writeFileSync(filePath, minified, "utf8");
          return { compressed: true, originalBytes, finalBytes: newBytes, finalPath: filePath };
        }
      } else if ([".svg", ".xml", ".html"].includes(ext)) {
        const raw = fs.readFileSync(filePath, "utf8");
        const minified = raw
          .replace(/<!--[\s\S]*?-->/g, "")
          .replace(/>\s+</g, "><")
          .replace(/\s{2,}/g, " ")
          .trim();
        const newBytes = Buffer.byteLength(minified, "utf8");
        if (newBytes > 0 && newBytes < originalBytes * 0.94) {
          fs.writeFileSync(filePath, minified, "utf8");
          return { compressed: true, originalBytes, finalBytes: newBytes, finalPath: filePath };
        }
      }

      return { compressed: false, originalBytes, finalBytes: originalBytes, finalPath: filePath };
    }

    if (!ffmpegPath) {
      return { compressed: false, originalBytes, finalBytes: originalBytes, finalPath: filePath };
    }

    if (category === "image" && [".jpg", ".jpeg", ".png", ".webp", ".bmp"].includes(ext)) {
      // Convertir a WebP optimizado (máx 1440px, calidad 78) — reduce hasta 80-90% el peso
      const tmpWebp = `${baseNoExt}.opt.webp`;
      try {
        await execFileAsync(
          ffmpegPath,
          [
            "-y",
            "-i",
            filePath,
            "-vf",
            "scale='min(1440,iw)':'min(1440,ih)':force_original_aspect_ratio=decrease",
            "-c:v",
            "libwebp",
            "-quality",
            "78",
            "-compression_level",
            "5",
            tmpWebp,
          ],
          { timeout: 25000 }
        );
        if (fs.existsSync(tmpWebp)) {
          const newSize = fs.statSync(tmpWebp).size;
          if (newSize > 0 && newSize < originalBytes * 0.94) {
            const finalWebp = `${baseNoExt}.webp`;
            if (finalWebp !== filePath && fs.existsSync(filePath)) fs.unlinkSync(filePath);
            fs.renameSync(tmpWebp, finalWebp);
            return { compressed: true, originalBytes, finalBytes: newSize, finalPath: finalWebp };
          }
          fs.unlinkSync(tmpWebp);
        }
      } catch {
        if (fs.existsSync(tmpWebp)) fs.unlinkSync(tmpWebp);
      }

      // Fallback a JPEG optimizado si libwebp no está disponible
      const tmpJpg = `${baseNoExt}.opt.jpg`;
      await execFileAsync(
        ffmpegPath,
        [
          "-y",
          "-i",
          filePath,
          "-vf",
          "scale='min(1440,iw)':'min(1440,ih)':force_original_aspect_ratio=decrease",
          "-q:v",
          "6",
          tmpJpg,
        ],
        { timeout: 25000 }
      );
      if (fs.existsSync(tmpJpg)) {
        const newSize = fs.statSync(tmpJpg).size;
        if (newSize > 0 && newSize < originalBytes * 0.94) {
          const finalJpg = `${baseNoExt}.jpg`;
          if (finalJpg !== filePath && fs.existsSync(filePath)) fs.unlinkSync(filePath);
          fs.renameSync(tmpJpg, finalJpg);
          return { compressed: true, originalBytes, finalBytes: newSize, finalPath: finalJpg };
        }
        fs.unlinkSync(tmpJpg);
      }
    } else if (category === "video" && [".mp4", ".mov", ".webm", ".mkv", ".avi"].includes(ext)) {
      const tmpOut = `${baseNoExt}.opt.mp4`;
      const args = [
        "-y",
        "-i",
        filePath,
        "-vf",
        "scale='min(960,iw)':-2",
        "-c:v",
        "libx264",
        "-crf",
        "28",
        "-preset",
        "veryfast",
        "-movflags",
        "+faststart",
        "-c:a",
        "aac",
        "-b:a",
        "96k",
        tmpOut,
      ];

      await execFileAsync(ffmpegPath, args, { timeout: 90000 });
      if (fs.existsSync(tmpOut)) {
        const newSize = fs.statSync(tmpOut).size;
        if (newSize > 0 && newSize < originalBytes * 0.94) {
          const finalMp4 = ext === ".mp4" ? filePath : `${baseNoExt}.mp4`;
          if (finalMp4 !== filePath && fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
          }
          fs.renameSync(tmpOut, finalMp4);
          return { compressed: true, originalBytes, finalBytes: newSize, finalPath: finalMp4 };
        }
        fs.unlinkSync(tmpOut);
      }
    } else if (category === "audio" && originalBytes > 300 * 1024 && [".wav", ".mp3", ".m4a"].includes(ext)) {
      const tmpOut = `${baseNoExt}.opt.m4a`;
      const args = ["-y", "-i", filePath, "-c:a", "aac", "-b:a", "80k", tmpOut];
      await execFileAsync(ffmpegPath, args, { timeout: 30000 });
      if (fs.existsSync(tmpOut)) {
        const newSize = fs.statSync(tmpOut).size;
        if (newSize > 0 && newSize < originalBytes * 0.9) {
          const finalM4a = `${baseNoExt}.m4a`;
          if (finalM4a !== filePath && fs.existsSync(filePath)) fs.unlinkSync(filePath);
          fs.renameSync(tmpOut, finalM4a);
          return { compressed: true, originalBytes, finalBytes: newSize, finalPath: finalM4a };
        }
        fs.unlinkSync(tmpOut);
      }
    }
  } catch (err) {
    console.warn("[VPS-MEDIA] Compresión omitida (se mantiene original):", (err as Error).message);
  }

  return { compressed: false, originalBytes, finalBytes: originalBytes, finalPath: filePath };
}

/**
 * Descarga un archivo multimedia remoto (de Octuvia/Meta) al VPS en data/media/,
 * lo comprime si está habilitado y devuelve su URL local (/media/...).
 */
export async function downloadRemoteMediaToVps(opts: {
  remoteUrl: string;
  category: MediaCategory;
  mimeType?: string;
  filename?: string;
  compress?: boolean;
}): Promise<{ localUrl: string; filename: string; mimeType: string; bytes: number } | null> {
  if (!opts.remoteUrl || !/^https?:\/\//i.test(opts.remoteUrl)) return null;
  ensureMediaDir();

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);
  try {
    const res = await fetch(opts.remoteUrl, { signal: controller.signal });
    if (!res.ok) return null;
    const arrBuf = await res.arrayBuffer();
    const buf = Buffer.from(arrBuf);
    if (buf.length === 0) return null;

    const detectedMime = opts.mimeType || res.headers.get("content-type") || "application/octet-stream";
    const ext = extFromMimeOrUrl(detectedMime, opts.remoteUrl, opts.filename || "");
    const savedName = `oct_${opts.category}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}.${ext}`;
    const targetPath = path.join(OMNICHANNEL_MEDIA_DIR, savedName);
    fs.writeFileSync(targetPath, buf);

    let finalPath = targetPath;
    let finalBytes = buf.length;
    if (opts.compress !== false) {
      const comp = await compressMediaFileInPlace(targetPath, opts.category);
      finalPath = comp.finalPath;
      finalBytes = comp.finalBytes;
    }

    const finalName = path.basename(finalPath);
    return {
      localUrl: `/media/${finalName}`,
      filename: opts.filename || finalName,
      mimeType: detectedMime.split(";")[0].trim(),
      bytes: finalBytes,
    };
  } catch (err) {
    console.warn("[VPS-MEDIA] No se pudo descargar archivo a VPS:", (err as Error).message);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function getMediaStorageSettings(tenantId = "turbonetwork"): Promise<MediaStorageSettings> {
  const row = (await db.getOrCreateChannelConnection(tenantId)) || {};
  let types: MediaCategory[] = DEFAULT_STORAGE_SETTINGS.autoCleanupTypes;
  try {
    if (Array.isArray(row.media_auto_cleanup_types)) {
      types = row.media_auto_cleanup_types;
    } else if (typeof row.media_auto_cleanup_types === "string" && row.media_auto_cleanup_types) {
      types = JSON.parse(row.media_auto_cleanup_types);
    }
  } catch {
    types = DEFAULT_STORAGE_SETTINGS.autoCleanupTypes;
  }
  return {
    vpsStorageEnabled:
      row.media_vps_storage_enabled !== undefined ? Boolean(row.media_vps_storage_enabled) : true,
    compressEnabled:
      row.media_compress_enabled !== undefined ? Boolean(row.media_compress_enabled) : true,
    publicBaseUrl: String(row.media_public_base_url || process.env.PUBLIC_BASE_URL || "").trim(),
    autoCleanupEnabled: Boolean(row.media_auto_cleanup_enabled),
    autoCleanupDays: Math.max(1, Number(row.media_auto_cleanup_days || 30)),
    autoCleanupTypes: types,
  };
}

export async function updateMediaStorageSettings(
  tenantId = "turbonetwork",
  patch: Partial<MediaStorageSettings>
): Promise<MediaStorageSettings> {
  await db.getOrCreateChannelConnection(tenantId);
  await db.query(
    `UPDATE channel_connections SET
      media_vps_storage_enabled = COALESCE($1, media_vps_storage_enabled),
      media_compress_enabled = COALESCE($2, media_compress_enabled),
      media_public_base_url = COALESCE($3, media_public_base_url),
      media_auto_cleanup_enabled = COALESCE($4, media_auto_cleanup_enabled),
      media_auto_cleanup_days = COALESCE($5, media_auto_cleanup_days),
      media_auto_cleanup_types = COALESCE($6::jsonb, media_auto_cleanup_types),
      updated_at = CURRENT_TIMESTAMP
     WHERE tenant_id = $7`,
    [
      patch.vpsStorageEnabled !== undefined ? Boolean(patch.vpsStorageEnabled) : null,
      patch.compressEnabled !== undefined ? Boolean(patch.compressEnabled) : null,
      patch.publicBaseUrl !== undefined ? String(patch.publicBaseUrl).trim().replace(/\/+$/, "") : null,
      patch.autoCleanupEnabled !== undefined ? Boolean(patch.autoCleanupEnabled) : null,
      patch.autoCleanupDays !== undefined ? Math.max(1, Number(patch.autoCleanupDays)) : null,
      patch.autoCleanupTypes !== undefined ? JSON.stringify(patch.autoCleanupTypes) : null,
      tenantId,
    ]
  );
  return getMediaStorageSettings(tenantId);
}

export function getVpsMediaStorageStats(): MediaStorageStats {
  ensureMediaDir();
  const byType: MediaStorageStats["byType"] = {
    image: { count: 0, bytes: 0, mb: 0 },
    video: { count: 0, bytes: 0, mb: 0 },
    audio: { count: 0, bytes: 0, mb: 0 },
    document: { count: 0, bytes: 0, mb: 0 },
    sticker: { count: 0, bytes: 0, mb: 0 },
    other: { count: 0, bytes: 0, mb: 0 },
  };
  let totalFiles = 0;
  let totalBytes = 0;
  let oldestMs: number | null = null;

  const files = fs.readdirSync(OMNICHANNEL_MEDIA_DIR);
  for (const f of files) {
    const full = path.join(OMNICHANNEL_MEDIA_DIR, f);
    try {
      const st = fs.statSync(full);
      if (!st.isFile()) continue;
      const cat = inferCategoryFromFilename(f);
      byType[cat].count++;
      byType[cat].bytes += st.size;
      totalFiles++;
      totalBytes += st.size;
      if (oldestMs === null || st.mtimeMs < oldestMs) oldestMs = st.mtimeMs;
    } catch {
      // ignorar
    }
  }

  for (const k of Object.keys(byType) as Array<keyof typeof byType>) {
    byType[k].mb = Number((byType[k].bytes / (1024 * 1024)).toFixed(2));
  }

  return {
    totalFiles,
    totalBytes,
    totalMB: Number((totalBytes / (1024 * 1024)).toFixed(2)),
    byType,
    oldestFileDate: oldestMs ? new Date(oldestMs).toISOString() : null,
  };
}

/**
 * Elimina archivos de data/media/ según antigüedad (olderThanDays: 0 = todos) y categorías seleccionadas.
 */
export async function cleanupVpsMediaFiles(opts: {
  olderThanDays: number;
  types?: Array<MediaCategory | "other">;
}): Promise<{ deletedFiles: number; freedBytes: number; freedMB: number }> {
  ensureMediaDir();
  const cutoffMs =
    opts.olderThanDays <= 0 ? Date.now() + 60_000 : Date.now() - opts.olderThanDays * 86_400_000;
  const allowed = new Set(
    opts.types && opts.types.length > 0
      ? opts.types
      : ["image", "video", "audio", "document", "sticker", "other"]
  );

  let deletedFiles = 0;
  let freedBytes = 0;
  const deletedUrls: string[] = [];

  const files = fs.readdirSync(OMNICHANNEL_MEDIA_DIR);
  for (const f of files) {
    const full = path.join(OMNICHANNEL_MEDIA_DIR, f);
    try {
      const st = fs.statSync(full);
      if (!st.isFile()) continue;
      const cat = inferCategoryFromFilename(f);
      if (!allowed.has(cat)) continue;
      if (st.mtimeMs <= cutoffMs) {
        fs.unlinkSync(full);
        deletedFiles++;
        freedBytes += st.size;
        deletedUrls.push(`/media/${f}`);
      }
    } catch {
      // ignorar
    }
  }

  // Limpiar referencias huérfanas en omnichannel_messages para que no muestren imágenes rotas
  if (deletedUrls.length > 0) {
    try {
      await db.query(
        `UPDATE omnichannel_messages
         SET media_url = '', media_type = 'none',
             body = CASE WHEN body = '' THEN '[Archivo eliminado por limpieza de almacenamiento]' ELSE body END
         WHERE media_url = ANY($1::text[])`,
        [deletedUrls]
      );
    } catch {
      // ignorar si la tabla no está lista
    }
  }

  return {
    deletedFiles,
    freedBytes,
    freedMB: Number((freedBytes / (1024 * 1024)).toFixed(2)),
  };
}

let autoCleanupWorkerStarted = false;

export function startVpsMediaAutoCleanupWorker(): void {
  if (autoCleanupWorkerStarted) return;
  autoCleanupWorkerStarted = true;

  const runCheck = async () => {
    try {
      const res = await db.query<{
        tenant_id: string;
        media_auto_cleanup_days: number;
        media_auto_cleanup_types: any;
      }>(
        `SELECT tenant_id, media_auto_cleanup_days, media_auto_cleanup_types
         FROM channel_connections
         WHERE media_auto_cleanup_enabled = TRUE`
      );
      for (const row of res.rows) {
        const days = Math.max(1, Number(row.media_auto_cleanup_days || 30));
        const types = Array.isArray(row.media_auto_cleanup_types)
          ? row.media_auto_cleanup_types
          : ["image", "video", "audio", "document", "sticker"];
        const report = await cleanupVpsMediaFiles({ olderThanDays: days, types });
        if (report.deletedFiles > 0) {
          console.log(
            `[VPS-MEDIA-CLEANUP] Limpieza automática (${days}d): ${report.deletedFiles} archivos eliminados (${report.freedMB} MB liberados).`
          );
        }
      }
    } catch {
      // ignorar
    }
  };

  // Ejecutar 60 s después del arranque y luego cada 6 horas
  const bootTimer = setTimeout(() => void runCheck(), 60_000);
  bootTimer.unref?.();
  const interval = setInterval(() => void runCheck(), 6 * 60 * 60 * 1000);
  interval.unref?.();
}
