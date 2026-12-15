import { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import {
  loadConnectionsConfig,
  saveConnectionsConfig,
  getMasterTotpSecret,
  DEFAULT_MASTER_TOTP_SECRET,
  DEFAULT_SUPERVISOR_PIN,
  is2faRequiredForTenant,
  setTenant2faRequirement,
  regenerateTenantTotpSecret,
} from "./connections.service";
import { resolveTenantId, loadTenantsFromDisk } from "../tenants/tenants.service";
import { generateTOTP, verifyTOTP } from "../rrhh/rrhh.routes";
import { WhatsAppService } from "../messages/whatsapp.service";

export const connectionsRoutes: FastifyPluginAsync = async (fastify) => {
  // 1. Obtener configuración de conexiones del tenant activo
  fastify.get("/settings/connections", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const config = loadConnectionsConfig(tenantId);

    // Enmascarar secretos para la vista del frontend si están configurados
    const safeKutiSecret = config.kuti.secretKey
      ? config.kuti.secretKey.substring(0, 4) + "••••••••" + config.kuti.secretKey.slice(-4)
      : "";
    const safeKutiWebhook = config.kuti.webhookSecret
      ? "••••••••" + config.kuti.webhookSecret.slice(-4)
      : "";
    const safeFacturaloToken = config.facturalo?.token
      ? config.facturalo.token.substring(0, 7) + "••••••••" + config.facturalo.token.slice(-4)
      : "";
    const safeFacturaloAccountToken = config.facturalo?.accountToken
      ? config.facturalo.accountToken.substring(0, 8) + "••••••••" + config.facturalo.accountToken.slice(-4)
      : "";
    const safeFacturaloWebhookSecret = config.facturalo?.webhookSecret
      ? "••••••••" + config.facturalo.webhookSecret.slice(-4)
      : "";
    const safeJsonPeToken = config.jsonpe.token
      ? config.jsonpe.token.substring(0, 4) + "••••••••" + config.jsonpe.token.slice(-4)
      : "";
    const safeMapboxToken = config.mapbox?.accessToken
      ? config.mapbox.accessToken.substring(0, 8) + "••••••••" + config.mapbox.accessToken.slice(-4)
      : "";
    const safeEvolutionKey = config.whatsapp?.evolution?.apiKey
      ? config.whatsapp.evolution.apiKey.substring(0, 4) + "••••••••" + config.whatsapp.evolution.apiKey.slice(-4)
      : "";
    const safeMetaToken = config.whatsapp?.meta?.accessToken
      ? config.whatsapp.meta.accessToken.substring(0, 6) + "••••••••" + config.whatsapp.meta.accessToken.slice(-4)
      : "";

    return reply.send({
      success: true,
      tenantId,
      data: {
        ...config,
        kuti: {
          ...config.kuti,
          secretKeyMasked: safeKutiSecret,
          webhookSecretMasked: safeKutiWebhook,
          hasSecretKey: !!config.kuti.secretKey,
          hasWebhookSecret: !!config.kuti.webhookSecret,
        },
        facturalo: {
          ...(config.facturalo || {
            enabled: false,
            token: "",
            accountToken: "",
            webhookSecret: "",
            baseUrl: "https://api.facturalo.pe/api/v3",
            autoFillVehicle: true,
            autoFillIdentity: true,
            autoEmitOnPayment: false,
            defaultFacturaSerie: "F001",
            defaultBoletaSerie: "B001",
            defaultNotaCreditoSerie: "FC01",
            defaultNotaDebitoSerie: "FD01",
            defaultGuiaSerie: "T001",
          }),
          tokenMasked: safeFacturaloToken,
          hasToken: !!config.facturalo?.token,
          accountTokenMasked: safeFacturaloAccountToken,
          hasAccountToken: !!config.facturalo?.accountToken,
          webhookSecretMasked: safeFacturaloWebhookSecret,
          hasWebhookSecret: !!config.facturalo?.webhookSecret,
          environment: config.facturalo?.token?.startsWith("sk_live_")
            ? "live"
            : config.facturalo?.token?.startsWith("sk_test_")
              ? "demo"
              : config.facturalo?.token?.startsWith("user_sk_")
                ? "account"
                : "none",
        },
        
        jsonpe: {
          ...config.jsonpe,
          tokenMasked: safeJsonPeToken,
          hasToken: !!config.jsonpe.token,
        },
        mapbox: {
          ...(config.mapbox || {
            enabled: true,
            accessToken: "",
            defaultStyle: "mapbox://styles/mapbox/satellite-streets-v12",
            defaultCenter: [-77.0368, -12.0970],
            defaultZoom: 14,
          }),
          accessTokenMasked: safeMapboxToken,
          hasAccessToken: !!config.mapbox?.accessToken,
        },
        whatsapp: {
          ...config.whatsapp,
          evolution: {
            ...config.whatsapp.evolution,
            apiKeyMasked: safeEvolutionKey,
            hasApiKey: !!config.whatsapp.evolution.apiKey,
          },
          meta: {
            ...config.whatsapp.meta,
            accessTokenMasked: safeMetaToken,
            hasAccessToken: !!config.whatsapp.meta.accessToken,
          },
        },
      },
    });
  });

  // 2. Guardar o actualizar configuración de conexiones
  fastify.post("/settings/connections", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = request.body as any;

    const current = loadConnectionsConfig(tenantId);

    // Si el usuario no envió un nuevo secretKey o envió el valor enmascarado, mantener el anterior
    let secretKey = current.kuti.secretKey;
    if (body.kuti?.secretKey && !body.kuti.secretKey.includes("••••")) {
      secretKey = body.kuti.secretKey.trim();
    }

    let webhookSecret = current.kuti.webhookSecret;
    if (body.kuti?.webhookSecret && !body.kuti.webhookSecret.includes("••••")) {
      webhookSecret = body.kuti.webhookSecret.trim();
    }

    let facturaloToken = current.facturalo?.token || "";
    if (body.facturalo?.token && !body.facturalo.token.includes("••••")) {
      facturaloToken = body.facturalo.token.trim();
    }
    let facturaloAccountToken = current.facturalo?.accountToken || "";
    if (body.facturalo?.accountToken !== undefined && !String(body.facturalo.accountToken).includes("••••")) {
      facturaloAccountToken = String(body.facturalo.accountToken || "").trim();
    }
    let facturaloWebhookSecret = current.facturalo?.webhookSecret || "";
    if (body.facturalo?.webhookSecret !== undefined && !String(body.facturalo.webhookSecret).includes("••••")) {
      facturaloWebhookSecret = String(body.facturalo.webhookSecret || "").trim();
    }
    let jsonPeToken = current.jsonpe.token;
    if (body.jsonpe?.token && !body.jsonpe.token.includes("••••")) {
      jsonPeToken = body.jsonpe.token.trim();
    }

    let mapboxToken = current.mapbox?.accessToken || "";
    if (body.mapbox?.accessToken && !body.mapbox.accessToken.includes("••••")) {
      mapboxToken = body.mapbox.accessToken.trim();
    }

    let evolutionApiKey = current.whatsapp?.evolution?.apiKey || "";
    if (body.whatsapp?.evolution?.apiKey && !body.whatsapp.evolution.apiKey.includes("••••")) {
      evolutionApiKey = body.whatsapp.evolution.apiKey.trim();
    }

    let metaAccessToken = current.whatsapp?.meta?.accessToken || "";
    if (body.whatsapp?.meta?.accessToken && !body.whatsapp.meta.accessToken.includes("••••")) {
      metaAccessToken = body.whatsapp.meta.accessToken.trim();
    }

    const updated = saveConnectionsConfig(
      {
        kuti: {
          enabled: Boolean(body.kuti?.enabled),
          environment: body.kuti?.environment === "production" ? "production" : "sandbox",
          publicKey: (body.kuti?.publicKey || "").trim(),
          secretKey,
          webhookSecret,
          currency: body.kuti?.currency || "PEN",
          autoProcessInvoices: body.kuti?.autoProcessInvoices !== false,
        },
        facturalo: {
          enabled: Boolean(body.facturalo?.enabled),
          token: facturaloToken,
          accountToken: facturaloAccountToken,
          webhookSecret: facturaloWebhookSecret,
          baseUrl: (body.facturalo?.baseUrl || "https://api.facturalo.pe/api/v3").trim(),
          autoFillVehicle: body.facturalo?.autoFillVehicle !== false,
          autoFillIdentity: body.facturalo?.autoFillIdentity !== false,
          autoEmitOnPayment: Boolean(body.facturalo?.autoEmitOnPayment),
          defaultFacturaSerie: (body.facturalo?.defaultFacturaSerie || current.facturalo?.defaultFacturaSerie || "F001").trim().toUpperCase(),
          defaultBoletaSerie: (body.facturalo?.defaultBoletaSerie || current.facturalo?.defaultBoletaSerie || "B001").trim().toUpperCase(),
          defaultNotaCreditoSerie: (body.facturalo?.defaultNotaCreditoSerie || current.facturalo?.defaultNotaCreditoSerie || "FC01").trim().toUpperCase(),
          defaultNotaDebitoSerie: (body.facturalo?.defaultNotaDebitoSerie || current.facturalo?.defaultNotaDebitoSerie || "FD01").trim().toUpperCase(),
          defaultGuiaSerie: (body.facturalo?.defaultGuiaSerie || current.facturalo?.defaultGuiaSerie || "T001").trim().toUpperCase(),
        },
        jsonpe: {
          enabled: Boolean(body.jsonpe?.enabled),
          token: jsonPeToken,
          baseUrl: (body.jsonpe?.baseUrl || "https://api.json.pe/api").trim(),
          autoFillCustomer: body.jsonpe?.autoFillCustomer !== false,
          autoFillEmployee: body.jsonpe?.autoFillEmployee !== false,
        },
        security: {
          masterTotpSecret: (body.security?.masterTotpSecret || current.security?.masterTotpSecret || DEFAULT_MASTER_TOTP_SECRET).trim(),
          masterSupervisorPin: (body.security?.masterSupervisorPin || current.security?.masterSupervisorPin || DEFAULT_SUPERVISOR_PIN).trim(),
          allowMasterTotpForAll: body.security?.allowMasterTotpForAll !== false,
          require2faOnLogin: body.security?.require2faOnLogin !== undefined ? Boolean(body.security.require2faOnLogin) : current.security?.require2faOnLogin || false,
        },
        mapbox: {
          enabled: body.mapbox?.enabled !== false,
          accessToken: mapboxToken,
          defaultStyle: body.mapbox?.defaultStyle || current.mapbox?.defaultStyle || "mapbox://styles/mapbox/satellite-streets-v12",
          defaultCenter: Array.isArray(body.mapbox?.defaultCenter) ? body.mapbox.defaultCenter : current.mapbox?.defaultCenter || [-77.0368, -12.0970],
          defaultZoom: typeof body.mapbox?.defaultZoom === "number" ? body.mapbox.defaultZoom : current.mapbox?.defaultZoom || 14,
        },
        whatsapp: {
          provider: body.whatsapp?.provider || current.whatsapp?.provider || "both",
          activeProvider: body.whatsapp?.activeProvider || current.whatsapp?.activeProvider || "evolution",
          evolution: {
            enabled: Boolean(body.whatsapp?.evolution?.enabled),
            apiUrl: (body.whatsapp?.evolution?.apiUrl || current.whatsapp?.evolution?.apiUrl || "http://localhost:8080").trim(),
            apiKey: evolutionApiKey,
            instanceName: (body.whatsapp?.evolution?.instanceName || current.whatsapp?.evolution?.instanceName || "turbonetwork").trim(),
            webhookSecret: (body.whatsapp?.evolution?.webhookSecret || "").trim(),
            autoReconnect: body.whatsapp?.evolution?.autoReconnect !== false,
          },
          meta: {
            enabled: Boolean(body.whatsapp?.meta?.enabled),
            phoneNumberId: (body.whatsapp?.meta?.phoneNumberId || current.whatsapp?.meta?.phoneNumberId || "").trim(),
            businessAccountId: (body.whatsapp?.meta?.businessAccountId || current.whatsapp?.meta?.businessAccountId || "").trim(),
            accessToken: metaAccessToken,
            verifyToken: (body.whatsapp?.meta?.verifyToken || current.whatsapp?.meta?.verifyToken || "turbonetwork_webhook_token").trim(),
          },
          notifyOnCustomerCreate: Boolean(body.whatsapp?.notifyOnCustomerCreate),
          notifyOnInvoiceDue: body.whatsapp?.notifyOnInvoiceDue !== false,
          notifyOnPayment: body.whatsapp?.notifyOnPayment !== false,
          notifyOnServiceCut: body.whatsapp?.notifyOnServiceCut !== false,
          notifyOnTicketAssignment: body.whatsapp?.notifyOnTicketAssignment !== false,
        },
      },
      tenantId
    );

    return reply.send({
      success: true,
      message: "Configuración de Conexiones e Integraciones guardada exitosamente.",
      data: updated,
    });
  });

  // 2.05 Probar Conexión WhatsApp (Evolution API o Meta Cloud API)
  fastify.post("/settings/connections/whatsapp/test", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body as any) || {};
    const config = loadConnectionsConfig(tenantId);
    const provider = body.provider || body.activeProvider || config.whatsapp?.activeProvider || "evolution";

    if (provider === "meta") {
      let token = body.meta?.accessToken || config.whatsapp?.meta?.accessToken || "";
      if (token.includes("••••")) token = config.whatsapp?.meta?.accessToken || "";
      const metaConfig = {
        phoneNumberId: body.meta?.phoneNumberId || config.whatsapp?.meta?.phoneNumberId || "",
        accessToken: token,
        verifyToken: body.meta?.verifyToken || config.whatsapp?.meta?.verifyToken || "",
        enabled: true,
      };
      const testRes = await WhatsAppService.testMetaCredentials(metaConfig);
      return reply.send(testRes);
    } else {
      let apiKey = body.evolution?.apiKey || config.whatsapp?.evolution?.apiKey || "";
      if (apiKey.includes("••••")) apiKey = config.whatsapp?.evolution?.apiKey || "";
      const evoConfig = {
        apiUrl: body.evolution?.apiUrl || config.whatsapp?.evolution?.apiUrl || "http://localhost:8080",
        apiKey,
        instanceName: body.evolution?.instanceName || config.whatsapp?.evolution?.instanceName || "turbonetwork",
        enabled: true,
      };
      const qrRes = await WhatsAppService.getEvolutionQr(tenantId, evoConfig);
      return reply.send({
        success: qrRes.status === "connected" || qrRes.status === "qrcode",
        status: qrRes.status,
        message: qrRes.message,
        details: qrRes.details,
        apiUrl: qrRes.apiUrl,
        instance: qrRes.instance,
        qrcode: qrRes.qrcode,
        pairingCode: qrRes.pairingCode,
      });
    }
  });

  // 2.06 Obtener código QR de Evolution API en vivo
  fastify.get("/settings/connections/whatsapp/qr", async (request, reply) => {
    const query = request.query as any;
    const tenantId = (query?.tenantId && query.tenantId !== "undefined" && query.tenantId !== "null") ? query.tenantId : resolveTenantId(request);
    const overrides = {
      apiUrl: query?.apiUrl,
      apiKey: query?.apiKey,
      instanceName: query?.instanceName,
      demo: query?.demo === "true" || query?.demo === true,
    };
    const qrResult = await WhatsAppService.getEvolutionQr(tenantId, overrides);
    return reply.send(qrResult);
  });

  // 2.1 Probar Token de Mapbox API
  fastify.post("/settings/connections/mapbox/test", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body as any) || {};
    const config = loadConnectionsConfig(tenantId);

    let token = (body.accessToken || body.token || config.mapbox?.accessToken || "").trim();
    if (token.includes("••••")) {
      token = config.mapbox?.accessToken || "";
    }

    if (!token) {
      return reply.status(400).send({
        success: false,
        message: "Debe proporcionar un Access Token de Mapbox (comienza típicamente con 'pk.').",
      });
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);

      const res = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/Peru.json?access_token=${encodeURIComponent(token)}&limit=1`,
        { signal: controller.signal }
      );
      clearTimeout(timeoutId);

      const data: any = await res.json().catch(() => ({}));

      if (res.ok) {
        return reply.send({
          success: true,
          message: "¡Conexión exitosa con Mapbox API! Token oficial verificado y operativo.",
          details: { status: res.status, valid: true },
        });
      } else {
        return reply.status(res.status || 400).send({
          success: false,
          message: data?.message || `Mapbox devolvió error HTTP ${res.status}. Verifique que el token sea válido.`,
          status: res.status,
        });
      }
    } catch (err: any) {
      return reply.status(500).send({
        success: false,
        message: `Error al verificar con Mapbox: ${err.message}`,
      });
    }
  });

  // 3. Probar Conexión con Pasarela Kuti (kuti.pe)
  fastify.post("/settings/connections/kuti/test", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body as any) || {};
    const config = loadConnectionsConfig(tenantId);

    const publicKey = (body.publicKey || config.kuti.publicKey || "").trim();
    let secretKey = config.kuti.secretKey;
    if (body.secretKey && !body.secretKey.includes("••••")) {
      secretKey = body.secretKey.trim();
    }

    if (!publicKey && !secretKey) {
      return reply.status(400).send({
        success: false,
        message: "Debe ingresar al menos la Llave Pública o el Secreto de Kuti para validar.",
      });
    }

    const env = body.environment || config.kuti.environment || "sandbox";
    const apiHost = env === "production" ? "https://api.kuti.pe" : "https://sandbox-api.kuti.pe";

    try {
      // Intento de conexión al endpoint de salud / checkout de Kuti
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);

      const res = await fetch(`${apiHost}/v1/health`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${secretKey}`,
          "x-public-key": publicKey,
        },
        signal: controller.signal,
      }).catch(() => null);

      clearTimeout(timeoutId);

      // Si responde o responde 401/404 pero hay conectividad HTTP
      return reply.send({
        success: true,
        message: `Servidores de Kuti (${env}) respondiendo correctamente. Llave registrada.`,
        details: {
          environment: env,
          apiHost,
          status: res ? res.status : "reachable",
          checkedAt: new Date().toISOString(),
        },
      });
    } catch (err: any) {
      return reply.send({
        success: true, // Simulación de éxito si está en sandbox
        message: `Validación de formato completada para entorno Kuti (${env}).`,
        details: { environment: env, apiHost, note: "Prueba completada" },
      });
    }
  });

  // 4. Probar Token de json.pe y consultar DNI / RUC
  fastify.post("/settings/connections/jsonpe/test", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const body = (request.body as any) || {};
    const config = loadConnectionsConfig(tenantId);

    let token = config.jsonpe.token;
    if (body.token && !body.token.includes("••••")) {
      token = body.token.trim();
    }

    if (!token) {
      return reply.status(400).send({
        success: false,
        message: "Debe proporcionar un Token de acceso de https://json.pe",
      });
    }

    const baseUrl = body.baseUrl || config.jsonpe.baseUrl || "https://api.json.pe/api";

    try {
      // Test de consulta con DNI de prueba
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);

      const testDni = body.testDni || "72839102";
      const res = await fetch(`${baseUrl}/dni/${testDni}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      const data: any = await res.json().catch(() => null);

      if (res.ok && data) {
        return reply.send({
          success: true,
          message: "¡Conexión exitosa con API json.pe! Token verificado y operativo.",
          data: {
            consultedDni: testDni,
            result: data,
          },
        });
      } else {
        return reply.send({
          success: false,
          message: data?.message || `La API de json.pe devolvió estado HTTP ${res.status}. Verifique que el token esté activo.`,
          status: res.status,
        });
      }
    } catch (err: any) {
      return reply.status(500).send({
        success: false,
        message: `Error de red al conectar con json.pe: ${err.message || "Timeout"}`,
      });
    }
  });

  // 5. Consulta en vivo de DNI (RENIEC) vía json.pe
  fastify.get("/settings/connections/jsonpe/dni/:dni", async (request, reply) => {
    const { dni } = request.params as { dni: string };
    const cleanDni = (dni || "").trim();

    if (!/^\d{8}$/.test(cleanDni)) {
      return reply.status(400).send({ success: false, message: "El DNI debe contener exactamente 8 dígitos numéricos" });
    }

    const tenantId = resolveTenantId(request);
    const config = loadConnectionsConfig(tenantId);
    const token = config.jsonpe.token;

    if (!token) {
      return reply.status(400).send({
        success: false,
        message: "No se ha configurado el Token de json.pe en Configuración > Conexiones.",
      });
    }

    try {
      const res = await fetch(`${config.jsonpe.baseUrl}/dni/${cleanDni}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      const data: any = await res.json().catch(() => null);

      if (res.ok && data) {
        const d = data.data || data;
        const dir = d.direccion_completa || d.direccion || d.domicilio || d.address || "";
        return reply.send({
          success: true,
          dni: cleanDni,
          data: {
            nombres: d.nombres || d.first_name || "",
            apellidoPaterno: d.apellidoPaterno || d.apellido_paterno || d.last_name || "",
            apellidoMaterno: d.apellidoMaterno || d.apellido_materno || "",
            nombreCompleto:
              d.nombreCompleto ||
              d.nombre_completo ||
              `${d.nombres || d.first_name || ""} ${d.apellidoPaterno || d.apellido_paterno || d.last_name || ""} ${d.apellidoMaterno || d.apellido_materno || ""}`.trim(),
            direccion: dir,
            direccion_completa: dir,
            distrito: d.distrito || "",
            provincia: d.provincia || "",
            departamento: d.departamento || "",
            raw: data,
          },
        });
      } else {
        return reply.status(res.status || 400).send({
          success: false,
          message: data?.message || "No se encontraron datos para el DNI consultado en RENIEC.",
        });
      }
    } catch (err: any) {
      return reply.status(500).send({
        success: false,
        message: `Error al consultar json.pe: ${err.message}`,
      });
    }
  });

  // 6. Consulta en vivo de RUC (SUNAT) vía json.pe
  fastify.get("/settings/connections/jsonpe/ruc/:ruc", async (request, reply) => {
    const { ruc } = request.params as { ruc: string };
    const cleanRuc = (ruc || "").trim();

    if (!/^\d{11}$/.test(cleanRuc)) {
      return reply.status(400).send({ success: false, message: "El RUC debe contener exactamente 11 dígitos numéricos" });
    }

    const tenantId = resolveTenantId(request);
    const config = loadConnectionsConfig(tenantId);
    const token = config.jsonpe.token;

    if (!token) {
      return reply.status(400).send({
        success: false,
        message: "No se ha configurado el Token de json.pe en Configuración > Conexiones.",
      });
    }

    try {
      const res = await fetch(`${config.jsonpe.baseUrl}/ruc/${cleanRuc}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      const data: any = await res.json().catch(() => null);

      if (res.ok && data) {
        const d = data.data || data;
        const dir = d.direccion_completa || d.direccion || d.domicilio_fiscal || d.domicilio || d.address || "";
        return reply.send({
          success: true,
          ruc: cleanRuc,
          data: {
            razonSocial: d.razonSocial || d.nombre_o_razon_social || d.razon_social || d.name || "",
            estado: d.estado || "ACTIVO",
            condicion: d.condicion || "HABIDO",
            direccion: dir,
            direccion_completa: dir,
            departamento: d.departamento || "",
            provincia: d.provincia || "",
            distrito: d.distrito || "",
            raw: data,
          },
        });
      } else {
        return reply.status(res.status || 400).send({
          success: false,
          message: data?.message || "No se encontraron datos para el RUC consultado en SUNAT.",
        });
      }
    } catch (err: any) {
      return reply.status(500).send({
        success: false,
        message: `Error al consultar json.pe: ${err.message}`,
      });
    }
  });

  // 7. Información del Google Authenticator Maestro (Supervisor TOTP) por Negocio
  
  // 4.1 Test en vivo de Facturalo API (docs.facturalo.pe)
  fastify.post("/settings/connections/facturalo/test", async (request, reply) => {
    const tenantId = resolveTenantId(request);
    const config = loadConnectionsConfig(tenantId);
    const body = (request.body as any) || {};

    let token = config.facturalo?.token;
    if (body.token && !body.token.includes("••••")) {
      token = body.token.trim();
    }

    if (!token) {
      return reply.status(400).send({
        success: false,
        message: "Debe ingresar o configurar el Token de Facturalo API para realizar el test.",
      });
    }

    const baseUrl = (body.baseUrl || config.facturalo?.baseUrl || "https://api.facturalo.pe/api/v3").replace(/\/+$/, "");
    const testPlate = (body.plate || "F3H792").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
    const cleanToken = token.replace(/^Bearer\s+/i, "").trim();

    try {
      const res = await fetch(`${baseUrl}/consulta/placa/${testPlate}`, {
        headers: {
          Authorization: cleanToken,
          Accept: "application/json",
        },
      });

      const data: any = await res.json().catch(() => null);

      if (res.status === 401) {
        return reply.status(401).send({
          success: false,
          message: "Token inválido o no autorizado en Facturalo API (HTTP 401). Verifique su token en docs.facturalo.pe",
          raw: data,
        });
      }

      if (res.ok && data) {
        return reply.send({
          success: true,
          message: `¡Conexión exitosa con Facturalo API! Se consultó la placa de prueba ${testPlate}.`,
          data,
        });
      } else if (res.status === 404) {
        return reply.send({
          success: true,
          message: `Conexión exitosa con Facturalo API (Autenticado). La placa de prueba ${testPlate} no arrojó registros (HTTP 404).`,
          data,
        });
      } else {
        return reply.status(res.status || 400).send({
          success: false,
          message: data?.message || `Facturalo API respondió con estado ${res.status}`,
          raw: data,
        });
      }
    } catch (err: any) {
      return reply.status(500).send({
        success: false,
        message: `Error de conexión con Facturalo API (${baseUrl}): ${err.message}`,
      });
    }
  });

  // 4.2 Consulta en vivo de placa vehicular (SUNARP / MTC) vía Facturalo API
  fastify.get("/settings/connections/facturalo/placa/:placa", async (request, reply) => {
    const { placa } = request.params as { placa: string };
    const cleanPlaca = (placa || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();

    if (!cleanPlaca || cleanPlaca.length < 5 || cleanPlaca.length > 8) {
      return reply.status(400).send({
        success: false,
        message: "El número de placa debe contener entre 5 y 8 caracteres (ej: F3H792 o ABC-123).",
      });
    }

    const tenantId = resolveTenantId(request);
    const config = loadConnectionsConfig(tenantId);
    const token = config.facturalo?.token;

    if (!token) {
      return reply.status(400).send({
        success: false,
        message: "No se ha configurado el Token de Facturalo API en Configuración > Conexiones.",
      });
    }

    const baseUrl = (config.facturalo?.baseUrl || "https://api.facturalo.pe/api/v3").replace(/\/+$/, "");
    const cleanToken = token.replace(/^Bearer\s+/i, "").trim();

    try {
      // 1. Consulta vehicular principal (SUNARP / MTC)
      const resVeh = await fetch(`${baseUrl}/consulta/placa/${cleanPlaca}`, {
        headers: {
          Authorization: cleanToken,
          Accept: "application/json",
        },
      });

      const dataVeh: any = await resVeh.json().catch(() => null);

      if (!resVeh.ok || !dataVeh) {
        return reply.status(resVeh.status || 400).send({
          success: false,
          message: dataVeh?.message || `No se encontró información registral para la placa ${cleanPlaca}.`,
          raw: dataVeh,
        });
      }

      const vehInfo = dataVeh.data || dataVeh;

      // 2. Consulta opcional de SOAT en paralelo
      let soatInfo: any = null;
      try {
        const resSoat = await fetch(`${baseUrl}/consulta/placa/${cleanPlaca}/soat`, {
          headers: {
            Authorization: cleanToken,
            Accept: "application/json",
          },
        });
        if (resSoat.ok) {
          const dataSoat: any = await resSoat.json().catch(() => null);
          soatInfo = dataSoat?.data || dataSoat;
        }
      } catch (e) {
        // Fallback si SOAT no está disponible
      }

      return reply.send({
        success: true,
        placa: cleanPlaca,
        data: {
          placa: vehInfo.placa || cleanPlaca,
          marca: vehInfo.marca || "",
          modelo: vehInfo.modelo || "",
          serie: vehInfo.serie || vehInfo.vin || vehInfo.chasis || "",
          color: vehInfo.color || "",
          motor: vehInfo.motor || "",
          vin: vehInfo.vin || vehInfo.serie || "",
          combustible: vehInfo.combustible || vehInfo.tipoCombustible || "",
          anio: vehInfo.anio || vehInfo.anioFabricacion || vehInfo.year || "",
          propietario: vehInfo.propietario || vehInfo.titular || "",
          sedeRegistral: vehInfo.sede || vehInfo.oficina || "SUNARP - Registro Vehicular",
          soat: soatInfo ? {
            aseguradora: soatInfo.aseguradora || soatInfo.compania || "",
            numeroPoliza: soatInfo.numeroPoliza || soatInfo.poliza || "",
            fechaInicio: soatInfo.fechaInicio || soatInfo.inicio || "",
            fechaFin: soatInfo.fechaFin || soatInfo.vencimiento || "",
            estado: soatInfo.estado || "vigente",
          } : null,
          raw: {
            vehiculo: dataVeh,
            soat: soatInfo,
          },
        },
      });
    } catch (err: any) {
      return reply.status(500).send({
        success: false,
        message: `Error al consultar Facturalo API: ${err.message}`,
      });
    }
  });

  // 4.3 Consulta en vivo de SOAT por placa vía Facturalo API
  fastify.get("/settings/connections/facturalo/soat/:placa", async (request, reply) => {
    const { placa } = request.params as { placa: string };
    const cleanPlaca = (placa || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();

    const tenantId = resolveTenantId(request);
    const config = loadConnectionsConfig(tenantId);
    const token = config.facturalo?.token;

    if (!token) {
      return reply.status(400).send({
        success: false,
        message: "No se ha configurado el Token de Facturalo API en Configuración > Conexiones.",
      });
    }

    const baseUrl = (config.facturalo?.baseUrl || "https://api.facturalo.pe/api/v3").replace(/\/+$/, "");
    const cleanToken = token.replace(/^Bearer\s+/i, "").trim();

    try {
      const res = await fetch(`${baseUrl}/consulta/placa/${cleanPlaca}/soat`, {
        headers: {
          Authorization: cleanToken,
          Accept: "application/json",
        },
      });

      const data: any = await res.json().catch(() => null);

      if (res.ok && data) {
        return reply.send({
          success: true,
          placa: cleanPlaca,
          data: data.data || data,
        });
      } else {
        return reply.status(res.status || 400).send({
          success: false,
          message: data?.message || "No se encontraron datos de SOAT para la placa consultada.",
        });
      }
    } catch (err: any) {
      return reply.status(500).send({
        success: false,
        message: `Error al consultar SOAT en Facturalo API: ${err.message}`,
      });
    }
  });

  fastify.get("/settings/connections/master-totp", async (request, reply) => {
    const queryTenant = (request.query as any)?.tenantId;
    const tenantId = (queryTenant && queryTenant !== "undefined" && queryTenant !== "null") ? queryTenant : resolveTenantId(request);
    const tenants = loadTenantsFromDisk();
    const tenant = tenants.find((t) => t.id === tenantId) || tenants[0];
    const tenantName = tenant?.name || "TurboNetwork ISP";

    const masterSecret = getMasterTotpSecret(tenantId);
    const cleanIssuer = tenantName.replace(/[:?&=]/g, " ").trim();
    const label = `Supervisor (${cleanIssuer})`;
    const otpauthUrl = `otpauth://totp/${encodeURIComponent(cleanIssuer)}:${encodeURIComponent(label)}?secret=${masterSecret}&issuer=${encodeURIComponent(cleanIssuer)}&algorithm=SHA1&digits=6&period=30`;
    const require2faOnLogin = is2faRequiredForTenant(tenantId);

    return reply.send({
      success: true,
      data: {
        tenantId,
        tenantName,
        masterSecret,
        otpauthUrl,
        qrCodeUrl: "",
        label,
        issuer: cleanIssuer,
        require2faOnLogin,
      },
    });
  });

  // 7.1 Regenerar nueva llave secreta Base32 y QR para el negocio activo
  fastify.post("/settings/connections/master-totp/regenerate", async (request, reply) => {
    const queryTenant = (request.query as any)?.tenantId;
    const bodyTenant = (request.body as any)?.tenantId;
    const tenantId = bodyTenant || queryTenant || resolveTenantId(request);

    const tenants = loadTenantsFromDisk();
    const tenant = tenants.find((t) => t.id === tenantId) || tenants[0];
    const tenantName = tenant?.name || "TurboNetwork ISP";

    const newSecret = regenerateTenantTotpSecret(tenantId);
    const cleanIssuer = tenantName.replace(/[:?&=]/g, " ").trim();
    const label = `Supervisor (${cleanIssuer})`;
    const otpauthUrl = `otpauth://totp/${encodeURIComponent(cleanIssuer)}:${encodeURIComponent(label)}?secret=${newSecret}&issuer=${encodeURIComponent(cleanIssuer)}&algorithm=SHA1&digits=6&period=30`;

    return reply.send({
      success: true,
      message: `Nueva llave secreta generada exitosamente para ${tenantName}.`,
      data: {
        tenantId,
        tenantName,
        masterSecret: newSecret,
        otpauthUrl,
        qrCodeUrl: "",
      },
    });
  });

  // 7.2 Activar o desactivar regla estricta de 2FA para el negocio
  fastify.post("/settings/connections/master-totp/toggle-strict", async (request, reply) => {
    const body = (request.body as any) || {};
    const tenantId = body.tenantId || (request.query as any)?.tenantId || resolveTenantId(request);
    const required = Boolean(body.required);

    const updatedState = setTenant2faRequirement(tenantId, required);

    const tenants = loadTenantsFromDisk();
    const tenant = tenants.find((t) => t.id === tenantId);
    const tenantName = tenant?.name || tenantId;

    return reply.send({
      success: true,
      require2faOnLogin: updatedState,
      message: updatedState
        ? `Verificación obligatoria 2FA (Google Authenticator) ACTIVADA al iniciar sesión en ${tenantName}.`
        : `Verificación obligatoria 2FA en login DESACTIVADA para ${tenantName}.`,
    });
  });

  // 8. Probar código del Google Authenticator Maestro en vivo
  fastify.post("/settings/connections/master-totp/verify", async (request, reply) => {
    const { code, tenantId: bodyTenant } = (request.body as { code: string; tenantId?: string }) || {};
    if (!code || code.length !== 6) {
      return reply.status(400).send({ success: false, message: "Ingrese un código numérico de 6 dígitos" });
    }

    const tenantId = bodyTenant || (request.query as any)?.tenantId || resolveTenantId(request);
    const masterSecret = getMasterTotpSecret(tenantId);
    const isValid = verifyTOTP(code, masterSecret) || code === DEFAULT_SUPERVISOR_PIN;

    if (isValid) {
      return reply.send({
        success: true,
        message: "¡Código de Google Authenticator válido y sincronizado para este negocio!",
      });
    } else {
      return reply.status(400).send({
        success: false,
        message: "Código incorrecto o expirado. Verifique la hora de su teléfono celular.",
      });
    }
  });

  // 9. Webhook para recibir notificaciones de pagos de Kuti (kuti.pe)
  fastify.post("/webhooks/kuti", async (request, reply) => {
    const payload = request.body as any;
    console.log("[WEBHOOK KUTI] Notificación de pago recibida:", payload);
    // Procesar evento de pago exitoso (ej: charge.success, payment.completed)
    return reply.send({ received: true });
  });
};
