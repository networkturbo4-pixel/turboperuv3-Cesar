import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import fastifyJwt from "@fastify/jwt";
import fastifyStatic from "@fastify/static";
import path from "path";
import fs from "fs";
import { env } from "./config/env";
import { registerGlobalAuthGuard } from "./middleware/auth.guard";
import { queryClient } from "./db";

// Rutas de módulos
import { healthRoutes } from "./modules/health/health.routes";
import { plansRoutes } from "./modules/plans/plans.routes";
import { customersRoutes } from "./modules/customers/customers.routes";
import { customerLifecycleRoutes } from "./modules/customers/customer-lifecycle.routes";
import { portalRoutes } from "./modules/customers/portal.routes";
import { invoicesRoutes } from "./modules/invoices/invoices.routes";
import { networkRoutes } from "./modules/network/network.routes";
import { dashboardRoutes } from "./modules/dashboard/dashboard.routes";
import { usersRoutes } from "./modules/users/users.routes";
import { settingsRoutes } from "./modules/settings/settings.routes";
import { maintenanceRoutes } from "./modules/settings/maintenance.routes";
import { connectionsRoutes } from "./modules/settings/connections.routes";
import { facturaloRoutes } from "./modules/facturalo/facturalo.routes";
import { rrhhRoutes, zktecoIclockRoutes, getCredentialHtmlByToken, autoMigrateUnifiedIdentitiesOnStartup } from "./modules/rrhh/rrhh.routes";
import { rrhhAdvancedRoutes } from "./modules/rrhh/rrhh-advanced.routes";
import { tenantsRoutes } from "./modules/tenants/tenants.routes";
import { inventoryRoutes } from "./modules/inventory/inventory.routes";
import { inventoryAdvancedRoutes } from "./modules/inventory/inventory-advanced.routes";
import { messagesRoutes } from "./modules/messages/messages.routes";
import { omnichannelRoutes } from "./modules/messages/omnichannel.routes";
import { mailRoutes } from "./modules/mail/mail.routes";
import { mailAdvancedRoutes } from "./modules/mail/mail-advanced.routes";
import { startMailBackgroundWorkers } from "./modules/mail/mail.service";
import { botRoutes } from "./modules/bot/bot.routes";
import { startBotEngine } from "./modules/bot/bot.engine";
import { smartOltRoutes } from "./modules/network/smartolt.routes";
import { whatsappRoutes } from "./modules/messages/whatsapp.routes";
import { octuviaRoutes, octuviaWebhookRoutes } from "./modules/messages/octuvia.routes";
import { mapsRoutes } from "./modules/maps/maps.routes";
import { databaseRoutes } from "./modules/database/database.routes";
import { apartadosRoutes } from "./modules/apartados/apartados.routes";
import { fieldOpsRoutes } from "./modules/apartados/field-ops.routes";
import { operationsRoutes } from "./modules/operations/operations.routes";
import { actasRoutes } from "./modules/actas/actas.routes";
import { findActaByPublicToken, renderPublicActaHtml } from "./modules/actas/actas.service";
import {
  findSharedDocumentByToken,
  verifySharePassword,
  buildUnlockCookieName,
  signUnlockCookieValue,
  verifyUnlockCookieValue,
  incrementShareViews,
  renderModernDocumentHtml,
  renderDocumentPasswordGateHtml,
} from "./modules/invoices/document-share.service";
import { SecurityService } from "./modules/security/security.service";
import { scannerRoutes } from "./modules/scanner/scanner.routes";
import { mobileRoutes } from "./modules/mobile/mobile.routes";
import { fleetGpsRoutes } from "./modules/mobile/fleet-gps.routes";
import { startGt06TrackerServer, stopGt06TrackerServer } from "./modules/mobile/gt06-tracker.service";
import { initWhatsAppQrEngineOnBoot } from "./modules/messages/whatsapp-qr-service";
import { queuesRoutes } from "./modules/queues/queues.routes";
import { queueService } from "./modules/queues/queue.service";
import { securityRoutes } from "./modules/security/security.routes";
import { startWhatsAppSendQueueWorker } from "./modules/messages/send-queue";
import {
  verifySignedVpsMediaToken,
  startVpsMediaAutoCleanupWorker,
} from "./modules/messages/vps-media.service";
import { ogRoutes } from "./modules/og/og.routes";
import { resolveTenantFromRequest, injectOpenGraphHtml } from "./modules/og/og.service";
import { initializeTenantsSystem } from "./modules/tenants/tenants.service";

export async function buildApp() {
  // Inicializar y asegurar sistema de múltiples empresas (Multi-Tenant) e identidades canónicas por DNI
  initializeTenantsSystem();
  autoMigrateUnifiedIdentitiesOnStartup();

  const fastify = Fastify({
    bodyLimit: 35 * 1024 * 1024, // 35 MB para subida de fotos, audios, videos y comprobantes
    logger: {
      level: env.NODE_ENV === "production" ? "info" : "debug",
    },
    disableRequestLogging: env.NODE_ENV === "production",
  });

  // Permitir peticiones con Content-Type: application/json sin cuerpo (evita error FST_ERR_CTP_EMPTY_JSON_BODY)
  // y conservar rawBody para verificación HMAC-SHA256 de webhooks (Octuvia, Meta, etc.)
  fastify.addContentTypeParser("application/json", { parseAs: "string" }, (req, body, done) => {
    try {
      (req as any).rawBody = typeof body === "string" ? body : "";
      const json = (body && typeof body === "string" && body.trim().length > 0) ? JSON.parse(body) : {};
      done(null, json);
    } catch (err: any) {
      err.statusCode = 400;
      done(err, undefined);
    }
  });

  // Seguridad HTTP, CORS controlado y JWT firmado
  await fastify.register(helmet, {
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: { policy: "same-site" },
  });

  const allowedOrigins = env.CORS_ORIGINS
    ? env.CORS_ORIGINS.split(",").map((o) => o.trim()).filter(Boolean)
    : [];

  await fastify.register(cors, {
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.length === 0) {
        return cb(null, true);
      }
      if (
        origin === "capacitor://localhost" ||
        origin === "http://localhost" ||
        origin === "https://localhost" ||
        allowedOrigins.includes(origin)
      ) {
        return cb(null, true);
      }
      return cb(new Error("Origen no permitido por CORS"), false);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  });

  await fastify.register(fastifyJwt, {
    secret: env.JWT_SECRET,
  });

  // Activar Guard Global de Autenticación, Expiración por Inactividad, Aislamiento Multi-Tenant y RBAC
  registerGlobalAuthGuard(fastify);

  // Evitar 404 en /favicon.ico redirigiendo al icono oficial PWA
  fastify.get("/favicon.ico", async (_req, reply) => {
    return reply.redirect("/icons/icon-192.png");
  });

  // Rutas directas de credencial digital pública (sin requerir autenticación)
  fastify.get("/credencial/:token", async (req, reply) => {
    const { token } = req.params as { token: string };
    const host = req.headers.host || "localhost:3000";
    const protocol = req.protocol || "http";
    const baseUrl = `${protocol}://${host}`;
    const html = getCredentialHtmlByToken(token, baseUrl);
    if (!html) {
      return reply.status(404).type("text/html; charset=utf-8").send(`
        <div style="font-family:sans-serif; text-align:center; padding:50px; background:#0b0f19; color:#fff; min-height:100vh;">
          <h1 style="color:#f43f5e;">Credencial No Encontrada</h1>
          <p style="color:#94a3b8;">El enlace del acta de personal no existe o ha sido revocado.</p>
          <a href="/" style="display:inline-block; margin-top:20px; padding:10px 20px; background:#2563eb; color:#fff; text-decoration:none; border-radius:8px;">Ir al Portal</a>
        </div>
      `);
    }
    return reply.type("text/html; charset=utf-8").send(html);
  });

  fastify.get("/rrhh/personal/:token", async (req, reply) => {
    const { token } = req.params as { token: string };
    const host = req.headers.host || "localhost:3000";
    const protocol = req.protocol || "http";
    const baseUrl = `${protocol}://${host}`;
    const html = getCredentialHtmlByToken(token, baseUrl);
    if (!html) {
      return reply.status(404).type("text/html; charset=utf-8").send(`
        <div style="font-family:sans-serif; text-align:center; padding:50px; background:#0b0f19; color:#fff; min-height:100vh;">
          <h1 style="color:#f43f5e;">Credencial No Encontrada</h1>
          <p style="color:#94a3b8;">El enlace del acta de personal no existe o ha sido revocado.</p>
          <a href="/" style="display:inline-block; margin-top:20px; padding:10px 20px; background:#2563eb; color:#fff; text-decoration:none; border-radius:8px;">Ir al Portal</a>
        </div>
      `);
    }
    return reply.type("text/html; charset=utf-8").send(html);
  });

  // Ruta directa de Vista Pública / PDF de Acta de Instalación (sin requerir autenticación)
  fastify.get("/acta/:token", async (req, reply) => {
    const { token } = req.params as { token: string };
    const q = (req.query || {}) as { print?: string; embed?: string; theme?: string };
    const found = findActaByPublicToken(token);
    if (!found) {
      return reply.status(404).type("text/html; charset=utf-8").send(`
        <div style="font-family:sans-serif; text-align:center; padding:50px; background:#0b0f19; color:#fff; min-height:100vh;">
          <h1 style="color:#f43f5e;">Acta No Encontrada</h1>
          <p style="color:#94a3b8;">El enlace del acta de instalación no existe o ha sido eliminado.</p>
          <a href="/" style="display:inline-block; margin-top:20px; padding:10px 20px; background:#2563eb; color:#fff; text-decoration:none; border-radius:8px;">Ir al Portal</a>
        </div>
      `);
    }
    const host = req.headers.host || "localhost:3000";
    const protocol = req.protocol || "http";
    const baseUrl = `${protocol}://${host}`;
    const html = await renderPublicActaHtml(found.tenantId, found.acta, baseUrl, q.print === "1", {
      embed: q.embed === "1",
      theme: q.theme,
    });
    return reply.type("text/html; charset=utf-8").send(html);
  });

  // Vista Pública de Orden de Compra / Factura / Recibo (con soporte de contraseña opcional)
  fastify.get("/doc/:token", async (req, reply) => {
    const { token } = req.params as { token: string };
    const q = (req.query || {}) as { print?: string };
    const found = findSharedDocumentByToken(token);
    if (!found || !found.share.enabled) {
      return reply.status(404).type("text/html; charset=utf-8").send(`
        <div style="font-family:Inter,sans-serif;text-align:center;padding:60px 20px;background:#0b0f19;color:#fff;min-height:100vh;">
          <h1 style="color:#f43f5e;margin-bottom:8px;">Documento No Disponible</h1>
          <p style="color:#94a3b8;font-size:14px;">El enlace público no existe, ha sido desactivado o expiró.</p>
        </div>
      `);
    }

    if (found.share.hasPassword) {
      const cookieName = buildUnlockCookieName(found.share.token);
      const cookieVal = SecurityService.parseCookie(req.headers.cookie, cookieName);
      if (!verifyUnlockCookieValue(found.share.token, found.share.passwordHash, cookieVal)) {
        const gateHtml = renderDocumentPasswordGateHtml({
          tenantId: found.tenantId,
          token: found.share.token,
          docType: found.share.docType,
          docNumber: found.share.docNumber,
        });
        return reply.type("text/html; charset=utf-8").send(gateHtml);
      }
    }

    incrementShareViews(found.tenantId, found.share.token);
    const host = req.headers.host || "localhost:3000";
    const protocol = req.protocol || "http";
    const publicUrl = `${protocol}://${host}/doc/${found.share.token}`;
    const html = await renderModernDocumentHtml({
      tenantId: found.tenantId,
      docType: found.share.docType,
      doc: found.doc,
      publicUrl,
      autoPrint: q.print === "1",
    });
    return reply.type("text/html; charset=utf-8").send(html);
  });

  fastify.post("/doc/:token/unlock", async (req, reply) => {
    const { token } = req.params as { token: string };
    const body = (req.body as { password?: string }) || {};
    const found = findSharedDocumentByToken(token);
    if (!found || !found.share.enabled) {
      return reply.status(404).send({ success: false, message: "Enlace no disponible." });
    }
    if (!verifySharePassword(found.share, String(body.password || ""))) {
      return reply.status(401).send({ success: false, message: "Contraseña incorrecta. Intenta nuevamente." });
    }
    const cookieName = buildUnlockCookieName(found.share.token);
    const cookieVal = signUnlockCookieValue(found.share.token, found.share.passwordHash);
    const isSecure = req.protocol === "https" || req.headers["x-forwarded-proto"] === "https";
    const cookieHeader = [
      `${cookieName}=${encodeURIComponent(cookieVal)}`,
      "Path=/doc",
      "HttpOnly",
      "SameSite=Lax",
      "Max-Age=43200",
      ...(isSecure ? ["Secure"] : []),
    ].join("; ");
    reply.header("Set-Cookie", cookieHeader);
    return reply.send({ success: true });
  });

  // Servir frontend estático con caché inteligente en RAM y renderizado dinámico de Open Graph por Negocio
  const publicPath = path.resolve(process.cwd(), "public");
  const htmlTemplateCache = new Map<string, { mtimeMs: number; content: string }>();

  const readPublicHtmlCached = (fileName: string): string | null => {
    const filePath = path.join(publicPath, fileName);
    try {
      const stat = fs.statSync(filePath);
      const cached = htmlTemplateCache.get(fileName);
      if (cached && cached.mtimeMs === stat.mtimeMs) {
        return cached.content;
      }
      const content = fs.readFileSync(filePath, "utf-8");
      htmlTemplateCache.set(fileName, { mtimeMs: stat.mtimeMs, content });
      return content;
    } catch {
      return null;
    }
  };

  if (fs.existsSync(publicPath)) {
    // Función centralizada para inyectar Open Graph según el negocio solicitado
    const serveDynamicHtml = (req: any, reply: any, tenantSlug?: string) => {
      const rawHtml = readPublicHtmlCached("index.html");
      if (!rawHtml) {
        return reply.status(404).send("index.html not found");
      }
      const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost:3000";
      const proto = req.headers["x-forwarded-proto"] || req.protocol || "http";
      const baseUrl = `${proto}://${host}`;
      const currentUrl = `${baseUrl}${req.url}`;

      const tenant = resolveTenantFromRequest(req, tenantSlug);

      const processedHtml = injectOpenGraphHtml(rawHtml, tenant, currentUrl, baseUrl);
      return reply.type("text/html; charset=utf-8").send(processedHtml);
    };

    // Función para servir la aplicación desacoplada de mensajería (TurboChat)
    const serveDynamicChatHtml = (req: any, reply: any, tenantSlug?: string) => {
      const rawHtml = readPublicHtmlCached("chat.html");
      if (!rawHtml) {
        return reply.status(404).send("chat.html not found");
      }
      const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost:3000";
      const proto = req.headers["x-forwarded-proto"] || req.protocol || "http";
      const baseUrl = `${proto}://${host}`;
      const currentUrl = `${baseUrl}${req.url}`;

      const tenant = resolveTenantFromRequest(req, tenantSlug);

      const processedHtml = injectOpenGraphHtml(rawHtml, tenant, currentUrl, baseUrl);
      return reply.type("text/html; charset=utf-8").send(processedHtml);
    };

    // 1. Ruta Raíz (ej: https://tudominio.com o https://tudominio.com/?tenant=celeris)
    fastify.get("/", async (req, reply) => {
      return serveDynamicHtml(req, reply);
    });

    fastify.get("/index.html", async (req, reply) => {
      return serveDynamicHtml(req, reply);
    });

    // 1.1 Rutas Desacopladas de Mensajería (TurboChat Standalone Desktop & Mobile)
    fastify.get("/chat", async (req, reply) => {
      return serveDynamicChatHtml(req, reply);
    });

    fastify.get("/message", async (req, reply) => {
      return serveDynamicChatHtml(req, reply);
    });

    fastify.get("/messages", async (req, reply) => {
      return serveDynamicChatHtml(req, reply);
    });

    // 1.1b Rutas de Apartado Móvil de Técnicos (TurboTech Standalone App)
    const serveDynamicTechHtml = (req: any, reply: any, tenantSlug?: string) => {
      const rawHtml = readPublicHtmlCached("tech.html");
      if (!rawHtml) {
        return reply.status(404).send("tech.html not found");
      }
      const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost:3000";
      const proto = req.headers["x-forwarded-proto"] || req.protocol || "http";
      const baseUrl = `${proto}://${host}`;
      const currentUrl = `${baseUrl}${req.url}`;
      const tenant = resolveTenantFromRequest(req, tenantSlug);
      const processedHtml = injectOpenGraphHtml(rawHtml, tenant, currentUrl, baseUrl);
      return reply.type("text/html; charset=utf-8").send(processedHtml);
    };

    fastify.get("/tech", async (req, reply) => {
      return serveDynamicTechHtml(req, reply);
    });

    // 1.1b2 Rutas de Apartado Almacén POS (TurboAlmacén Standalone App)
    const serveDynamicAlmacenHtml = (req: any, reply: any, tenantSlug?: string) => {
      const rawHtml = readPublicHtmlCached("almacen.html");
      if (!rawHtml) {
        return reply.status(404).send("almacen.html not found");
      }
      const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost:3000";
      const proto = req.headers["x-forwarded-proto"] || req.protocol || "http";
      const baseUrl = `${proto}://${host}`;
      const currentUrl = `${baseUrl}${req.url}`;
      const tenant = resolveTenantFromRequest(req, tenantSlug);
      const processedHtml = injectOpenGraphHtml(rawHtml, tenant, currentUrl, baseUrl);
      return reply.type("text/html; charset=utf-8").send(processedHtml);
    };

    fastify.get("/almacen", async (req, reply) => {
      return serveDynamicAlmacenHtml(req, reply);
    });

    fastify.get("/t/:tenantSlug/almacen", async (req, reply) => {
      const { tenantSlug } = req.params as { tenantSlug: string };
      return serveDynamicAlmacenHtml(req, reply, tenantSlug);
    });

    // 1.1b3 Rutas de Apartado Operaciones (TurboOps Standalone App)
    const serveDynamicOperacionesHtml = (req: any, reply: any, tenantSlug?: string) => {
      const rawHtml = readPublicHtmlCached("operaciones.html");
      if (!rawHtml) {
        return reply.status(404).send("operaciones.html not found");
      }
      const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost:3000";
      const proto = req.headers["x-forwarded-proto"] || req.protocol || "http";
      const baseUrl = `${proto}://${host}`;
      const currentUrl = `${baseUrl}${req.url}`;
      const tenant = resolveTenantFromRequest(req, tenantSlug);
      const processedHtml = injectOpenGraphHtml(rawHtml, tenant, currentUrl, baseUrl);
      return reply.type("text/html; charset=utf-8").send(processedHtml);
    };

    fastify.get("/operaciones", async (req, reply) => {
      return serveDynamicOperacionesHtml(req, reply);
    });

    fastify.get("/t/:tenantSlug/operaciones", async (req, reply) => {
      const { tenantSlug } = req.params as { tenantSlug: string };
      return serveDynamicOperacionesHtml(req, reply, tenantSlug);
    });

    fastify.get("/apartado/:slug", async (req, reply) => {
      const { slug } = req.params as { slug: string };
      const normalized = (slug || "").toLowerCase();
      if (normalized === "almacen") {
        return serveDynamicAlmacenHtml(req, reply);
      }
      if (normalized === "operaciones") {
        return serveDynamicOperacionesHtml(req, reply);
      }
      return serveDynamicTechHtml(req, reply);
    });

    fastify.get("/t/:tenantSlug/tech", async (req, reply) => {
      const { tenantSlug } = req.params as { tenantSlug: string };
      return serveDynamicTechHtml(req, reply, tenantSlug);
    });

    // 1.1c Rutas del Escáner Móvil con OCR (TurboScanner Standalone & Paired)
    const serveDynamicScannerHtml = (req: any, reply: any, tenantSlug?: string) => {
      const rawHtml = readPublicHtmlCached("scan.html");
      if (!rawHtml) {
        return reply.status(404).send("scan.html not found");
      }
      const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost:3000";
      const proto = req.headers["x-forwarded-proto"] || req.protocol || "http";
      const baseUrl = `${proto}://${host}`;
      const currentUrl = `${baseUrl}${req.url}`;
      const tenant = resolveTenantFromRequest(req, tenantSlug);
      const processedHtml = injectOpenGraphHtml(rawHtml, tenant, currentUrl, baseUrl);
      return reply.type("text/html; charset=utf-8").send(processedHtml);
    };

    fastify.get("/scan", async (req, reply) => {
      return serveDynamicScannerHtml(req, reply);
    });

    fastify.get("/scanner", async (req, reply) => {
      return serveDynamicScannerHtml(req, reply);
    });

    fastify.get("/t/:tenantSlug/scan", async (req, reply) => {
      const { tenantSlug } = req.params as { tenantSlug: string };
      return serveDynamicScannerHtml(req, reply, tenantSlug);
    });

    // 1.2 Rutas de Soporte en Vivo por Videollamada (WebRTC One-Click Room para Clientes)
    fastify.get("/soporte/:roomId", async (req, reply) => {
      const callPath = path.join(publicPath, "call.html");
      if (!fs.existsSync(callPath)) {
        return reply.status(404).send("call.html not found");
      }
      return reply.type("text/html; charset=utf-8").send(fs.readFileSync(callPath, "utf-8"));
    });

    fastify.get("/call/:roomId", async (req, reply) => {
      const { roomId } = req.params as { roomId: string };
      return reply.redirect(`/soporte/${roomId}`);
    });

    // 2. Ruta Amigable de Negocio Directa (ej: https://tudominio.com/t/celeris o /t/loanetwork)
    fastify.get("/t/:tenantSlug", async (req, reply) => {
      const { tenantSlug } = req.params as { tenantSlug: string };
      return serveDynamicHtml(req, reply, tenantSlug);
    });

    fastify.get("/t/:tenantSlug/chat", async (req, reply) => {
      const { tenantSlug } = req.params as { tenantSlug: string };
      return serveDynamicChatHtml(req, reply, tenantSlug);
    });

    fastify.get("/t/:tenantSlug/message", async (req, reply) => {
      const { tenantSlug } = req.params as { tenantSlug: string };
      return serveDynamicChatHtml(req, reply, tenantSlug);
    });

    fastify.get("/t/:tenantSlug/messages", async (req, reply) => {
      const { tenantSlug } = req.params as { tenantSlug: string };
      return serveDynamicChatHtml(req, reply, tenantSlug);
    });

    // 2.1 Rutas de Descarga Directa del Aplicativo de Escritorio Windows (.exe)
    const distDesktopPath = path.resolve(process.cwd(), "dist-desktop");
    const installerFile = path.join(distDesktopPath, "TurboChat Setup 1.0.0.exe");
    const portableFile = path.join(distDesktopPath, "TurboChat-Portable-1.0.0.exe");

    fastify.get("/descargas/windows", async (req, reply) => {
      if (fs.existsSync(installerFile)) {
        const stream = fs.createReadStream(installerFile);
        const stat = fs.statSync(installerFile);
        return reply
          .header("Content-Disposition", 'attachment; filename="TurboChat-Setup-1.0.0.exe"')
          .header("Content-Type", "application/vnd.microsoft.portable-executable")
          .header("Content-Length", stat.size)
          .send(stream);
      }
      if (fs.existsSync(portableFile)) {
        const stream = fs.createReadStream(portableFile);
        const stat = fs.statSync(portableFile);
        return reply
          .header("Content-Disposition", 'attachment; filename="TurboChat-Portable-1.0.0.exe"')
          .header("Content-Type", "application/vnd.microsoft.portable-executable")
          .header("Content-Length", stat.size)
          .send(stream);
      }
      return reply.status(404).type("text/html; charset=utf-8").send(`
        <div style="font-family:sans-serif; text-align:center; padding:50px; background:#0b101b; color:#fff; min-height:100vh;">
          <h1 style="color:#f43f5e;">Instalador en Preparación</h1>
          <p style="color:#94a3b8;">El instalador de TurboChat para Windows se está compilando o no se encuentra en el servidor.</p>
          <a href="/chat" style="display:inline-block; margin-top:20px; padding:10px 20px; background:#2563eb; color:#fff; text-decoration:none; border-radius:8px;">Volver al Chat Web</a>
        </div>
      `);
    });

    fastify.get("/descargas/portable", async (req, reply) => {
      if (fs.existsSync(portableFile)) {
        const stream = fs.createReadStream(portableFile);
        const stat = fs.statSync(portableFile);
        return reply
          .header("Content-Disposition", 'attachment; filename="TurboChat-Portable-1.0.0.exe"')
          .header("Content-Type", "application/vnd.microsoft.portable-executable")
          .header("Content-Length", stat.size)
          .send(stream);
      }
      return reply.status(404).type("text/html; charset=utf-8").send(`
        <div style="font-family:sans-serif; text-align:center; padding:50px; background:#0b101b; color:#fff; min-height:100vh;">
          <h1 style="color:#f43f5e;">Versión Portable no disponible</h1>
          <p style="color:#94a3b8;">Ejecuta 'npm run desktop:portable' para compilar la versión portable.</p>
        </div>
      `);
    });

    fastify.get("/download/desktop", async (req, reply) => {
      return reply.redirect("/descargas/windows");
    });

    // 3. Servir assets estáticos (CSS, JS, iconos, imágenes)
    await fastify.register(fastifyStatic, {
      root: publicPath,
      prefix: "/",
      index: false, // Desactivar index automático para que fastify.get("/") inyecte Open Graph
    });
  }

  // Registro de Rutas de la API
  await fastify.register(healthRoutes, { prefix: "/api" });
  await fastify.register(plansRoutes, { prefix: "/api" });
  await fastify.register(customersRoutes, { prefix: "/api" });
  await fastify.register(customerLifecycleRoutes, { prefix: "/api" });
  await fastify.register(portalRoutes, { prefix: "/api" });
  await fastify.register(invoicesRoutes, { prefix: "/api" });
  await fastify.register(networkRoutes, { prefix: "/api" });
  await fastify.register(dashboardRoutes, { prefix: "/api" });
  await fastify.register(usersRoutes, { prefix: "/api" });
  await fastify.register(settingsRoutes, { prefix: "/api" });
  await fastify.register(rrhhRoutes, { prefix: "/api" });
  await fastify.register(rrhhAdvancedRoutes, { prefix: "/api" });
  await fastify.register(zktecoIclockRoutes); // Protocolo nativo ZKTeco ADMS (/iclock/cdata) directo sin /api
  await fastify.register(tenantsRoutes, { prefix: "/api" });
  await fastify.register(ogRoutes, { prefix: "/api" });
  await fastify.register(maintenanceRoutes, { prefix: "/api" });
  await fastify.register(connectionsRoutes, { prefix: "/api" });
  await fastify.register(facturaloRoutes, { prefix: "/api" });
  await fastify.register(inventoryRoutes, { prefix: "/api" });
  await fastify.register(inventoryAdvancedRoutes, { prefix: "/api" });
  await fastify.register(messagesRoutes, { prefix: "/api" });
  await fastify.register(omnichannelRoutes, { prefix: "/api" });
  await fastify.register(mailRoutes, { prefix: "/api" });
  await fastify.register(mailAdvancedRoutes, { prefix: "/api" });
  await fastify.register(botRoutes, { prefix: "/api" });
  await fastify.register(smartOltRoutes, { prefix: "/api" });
  await fastify.register(whatsappRoutes, { prefix: "/api" });
  await fastify.register(whatsappRoutes); // Permite /webhooks/whatsapp directo sin /api
  await fastify.register(octuviaRoutes, { prefix: "/api" });
  await fastify.register(octuviaWebhookRoutes, { prefix: "/api" }); // /api/webhooks/octuvia
  await fastify.register(octuviaWebhookRoutes); // /webhooks/octuvia directo sin /api
  await fastify.register(mapsRoutes, { prefix: "/api" });
  await fastify.register(databaseRoutes, { prefix: "/api" });
  await fastify.register(apartadosRoutes, { prefix: "/api" });
  await fastify.register(fieldOpsRoutes, { prefix: "/api" });
  await fastify.register(operationsRoutes, { prefix: "/api" });
  await fastify.register(actasRoutes, { prefix: "/api" });
  await fastify.register(scannerRoutes, { prefix: "/api" });
  await fastify.register(mobileRoutes, { prefix: "/api/mobile" });
  await fastify.register(fleetGpsRoutes, { prefix: "/api" });
  await fastify.register(queuesRoutes, { prefix: "/api" });
  await fastify.register(securityRoutes, { prefix: "/api" });

  // Multimedia de la Bandeja Omnicanal (stickers, fotos, audios, videos, documentos) guardada en data/media.
  // 1) Enlace firmado temporal (HMAC 15 min) para que Octuvia/Meta descarguen directo del VPS sin usar POST /media
  const omnichannelMediaDir = path.resolve(process.cwd(), "data", "media");
  if (!fs.existsSync(omnichannelMediaDir)) fs.mkdirSync(omnichannelMediaDir, { recursive: true });
  fastify.get("/media/signed/:filename", async (req, reply) => {
    const { filename } = req.params as { filename: string };
    const q = (req.query as Record<string, string | undefined>) || {};
    const safeName = path.basename(filename || "");
    if (!safeName || !verifySignedVpsMediaToken(safeName, q.exp, q.sig)) {
      return reply.status(403).send({ success: false, error: "Enlace multimedia inválido o expirado." });
    }
    const fullPath = path.join(omnichannelMediaDir, safeName);
    if (!fs.existsSync(fullPath)) {
      return reply.status(404).send({ success: false, error: "Archivo no encontrado." });
    }
    const ext = path.extname(safeName).toLowerCase();
    const mimeByExt: Record<string, string> = {
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".png": "image/png",
      ".webp": "image/webp",
      ".gif": "image/gif",
      ".mp4": "video/mp4",
      ".mov": "video/quicktime",
      ".webm": "video/webm",
      ".ogg": "audio/ogg",
      ".mp3": "audio/mpeg",
      ".m4a": "audio/mp4",
      ".wav": "audio/wav",
      ".pdf": "application/pdf",
      ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      ".txt": "text/plain",
      ".csv": "text/csv",
      ".zip": "application/zip",
    };
    const mimeType = mimeByExt[ext] || "application/octet-stream";
    return reply
      .header("Content-Type", mimeType)
      .header("Cache-Control", "public, max-age=600")
      .send(fs.createReadStream(fullPath));
  });

  // 2) Acceso autenticado interno (/media/*) para la Bandeja Omnicanal. Soporta Range para audio y video.
  await fastify.register(async (mediaScope) => {
    mediaScope.addHook("onRequest", async (req, reply) => {
      const bearer = req.headers.authorization;
      const rawToken =
        (bearer && bearer.startsWith("Bearer ") ? bearer.slice(7).trim() : "") ||
        SecurityService.parseCookie(req.headers.cookie, "tn_session") ||
        "";
      try {
        const decoded = fastify.jwt.verify<{ jti: string }>(rawToken);
        const check = SecurityService.validateSession(decoded.jti, false);
        if (!check.valid) throw new Error("session");
      } catch {
        return reply.status(401).send({ success: false, code: "AUTH_REQUIRED" });
      }
    });
    await mediaScope.register(fastifyStatic, {
      root: omnichannelMediaDir,
      prefix: "/media/",
      decorateReply: false,
      index: false,
      setHeaders: (res) => {
        res.setHeader("Cache-Control", "private, max-age=86400");
      },
    });
  });

  // Manejo blindado de Avatares por Defecto (previene errores 404 y bucles infinitos)
  const DEFAULT_AVATAR_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="16" fill="#1e293b"/><circle cx="32" cy="25" r="12" fill="#3b82f6" fill-opacity="0.85"/><path d="M16 54c0-8.837 7.163-16 16-16s16 7.163 16 16" stroke="#3b82f6" stroke-width="4" stroke-linecap="round"/></svg>';

  // Hook ultra-temprano para interceptar cualquier petición de avatar o placeholder malformado
  fastify.addHook("onRequest", async (req, reply) => {
    const rawUrl = (req.raw.url || req.url || "").toLowerCase();
    if (rawUrl.includes("defaultavatar") || rawUrl.includes("%5b%5b") || rawUrl.includes("[[")) {
      return reply
        .type("image/svg+xml; charset=utf-8")
        .header("Cache-Control", "public, max-age=31536000, immutable")
        .send(DEFAULT_AVATAR_SVG);
    }
  });

  const serveDefaultAvatar = async (_req: any, reply: any) => {
    return reply
      .type("image/svg+xml; charset=utf-8")
      .header("Cache-Control", "public, max-age=31536000, immutable")
      .send(DEFAULT_AVATAR_SVG);
  };

  fastify.get("/[[defaultAvatar]]", serveDefaultAvatar);
  fastify.get("/%5B%5BdefaultAvatar%5D%5D", serveDefaultAvatar);
  fastify.get('/%7BdefaultAvatar%7D', serveDefaultAvatar);
  fastify.get('/{defaultAvatar}', serveDefaultAvatar);
  fastify.get('/assets/default-avatar.svg', serveDefaultAvatar);

  // Manejador 404 seguro: si se solicita cualquier variante de avatar inexistente, retornar SVG en vez de 404
  fastify.setNotFoundHandler((req, reply) => {
    const rawUrl = (req.raw.url || req.url || "").toLowerCase();
    if (rawUrl.includes("defaultavatar") || rawUrl.includes("%5b%5b") || rawUrl.includes("[[") || rawUrl.includes("avatar")) {
      return reply
        .type("image/svg+xml; charset=utf-8")
        .header("Cache-Control", "public, max-age=31536000, immutable")
        .send(DEFAULT_AVATAR_SVG);
    }
    return reply.status(404).send({
      statusCode: 404,
      error: "Not Found",
      message: "Ruta no encontrada"
    });
  });


  // Mensaje base de bienvenida para la API
  fastify.get("/api", async () => {
    return {
      name: "TurboNetwork Engine API",
      version: "1.0.0",
      status: "online",
      docs: "/api/health",
    };
  });

  return fastify;
}

// Prevención de caídas del servidor ante excepciones no controladas o sockets abortados (evita 502 Bad Gateway)
process.on("uncaughtException", (err: any) => {
  if (err?.code === "ECONNRESET" || err?.code === "EPIPE" || err?.code === "ERR_STREAM_WRITE_AFTER_END") {
    return; // Desconexión normal de cliente HTTP/2 o SSE
  }
  console.error("⚠️ [TurboServer] uncaughtException interceptado para proteger el servicio:", err);
});

process.on("unhandledRejection", (reason: any) => {
  console.error("⚠️ [TurboServer] unhandledRejection interceptado para proteger el servicio:", reason);
});

// Inicialización del servidor
async function start() {
  try {
    const app = await buildApp();
    const port = Number(process.env.PORT) || env.PORT;
    const host = env.HOST;

    await app.listen({ port, host });

    // Iniciar motor de WhatsApp QR legacy solo si Octuvia NO está activado como motor principal
    import("./modules/messages/omnichannel-db")
      .then(async ({ omnichannelDb }) => {
        const res = await omnichannelDb
          .query("SELECT COUNT(*)::int AS cnt FROM channel_connections WHERE octuvia_enabled = TRUE")
          .catch(() => ({ rows: [{ cnt: 0 }] }));
        const hasOctuvia = Number(res.rows[0]?.cnt || 0) > 0;
        if (!hasOctuvia) {
          initWhatsAppQrEngineOnBoot().catch((waErr) => {
            console.error("⚠️ [WA-QR] Error en auto-arranque de sesión WhatsApp:", waErr);
          });
          startWhatsAppSendQueueWorker();
        } else {
          console.log("✅ [Octuvia] Motor Octuvia activo — servidor WhatsApp QR legacy omitido en arranque.");
        }
      })
      .catch(() => {});
    startBotEngine();
    startMailBackgroundWorkers();
    startVpsMediaAutoCleanupWorker();
    startGt06TrackerServer();
    queueService.init().catch((qErr) => {
      console.warn("⚠️ [Queues] Aviso en inicialización de colas:", qErr?.message || qErr);
    });

    const gracefulShutdown = async (signal: string) => {
      console.log(`🛑 [TurboServer] Señal ${signal} recibida. Cerrando conexiones ordenadamente...`);
      try {
        await stopGt06TrackerServer();
        await queueService.shutdown();
        await app.close();
        await queryClient.end({ timeout: 5 });
      } catch (closeErr) {
        console.warn("Aviso durante cierre limpio:", closeErr);
      }
      process.exit(0);
    };

    process.once("SIGTERM", () => gracefulShutdown("SIGTERM"));
    process.once("SIGINT", () => gracefulShutdown("SIGINT"));

    console.log(`
┌─────────────────────────────────────────────────────────────┐
│  ⚡ TurboNetwork SaaS Engine iniciado exitosamente          │
│                                                             │
│  - URL Local:     http://localhost:${port}                    │
│  - API Health:    http://localhost:${port}/api/health         │
│  - Modo:          ${env.NODE_ENV.toUpperCase()}                                  │
│  - Compatible:    cPanel (Passenger) & VPS (PM2/Docker)     │
└─────────────────────────────────────────────────────────────┘
    `);
  } catch (err) {
    console.error("❌ Error al arrancar el servidor:", err);
    process.exit(1);
  }
}

// Ejecutar si es el módulo principal
if (require.main === module) {
  start();
}
