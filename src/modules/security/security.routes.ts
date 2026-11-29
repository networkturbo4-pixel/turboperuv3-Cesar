import { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { SecurityService } from "./security.service";
import { resolveTenantId } from "../tenants/tenants.service";

const createIpRuleSchema = z.object({
  ruleType: z.enum(["block", "allow"]).default("block"),
  matchType: z.enum(["ip", "cidr", "country"]),
  value: z.string().min(2).max(64),
  reason: z.string().max(240).optional().default(""),
  scope: z.enum(["tenant", "global"]).optional().default("tenant"),
  expiresAt: z.string().datetime().nullable().optional(),
});

export const securityRoutes: FastifyPluginAsync = async (fastify) => {
  // 1. Listar sesiones activas / dispositivos del usuario (o de todo el tenant para admins)
  fastify.get("/security/sessions", async (request, reply) => {
    const authUser = request.authUser;
    if (!authUser) {
      return reply.status(401).send({ success: false, message: "No autenticado." });
    }
    const q = (request.query || {}) as { scope?: string };
    const isAdmin =
      authUser.isSuperAdmin ||
      authUser.roleId === 1 ||
      (authUser.permissions || []).includes("system:config") ||
      (authUser.permissions || []).includes("users:manage");

    if (q.scope === "all" && isAdmin) {
      const tenantFilter = authUser.isSuperAdmin ? "*" : resolveTenantId(request);
      const sessions = SecurityService.listAllActiveSessions(tenantFilter, authUser.jti);
      return reply.send({ success: true, scope: "all", data: sessions });
    }

    const sessions = SecurityService.listUserSessions(authUser.sub, authUser.jti);
    return reply.send({ success: true, scope: "self", data: sessions });
  });

  // 2. Cerrar sesión en TODOS los demás dispositivos del usuario actual
  fastify.post("/security/sessions/revoke-others", async (request, reply) => {
    const authUser = request.authUser;
    if (!authUser) {
      return reply.status(401).send({ success: false, message: "No autenticado." });
    }
    const revokedCount = SecurityService.revokeOtherUserSessions(authUser.sub, authUser.jti);
    return reply.send({
      success: true,
      revokedCount,
      message:
        revokedCount > 0
          ? `Se cerraron ${revokedCount} sesión(es) en otros dispositivos.`
          : "No había otras sesiones activas en otros dispositivos.",
    });
  });

  // 3. Revocar un dispositivo / sesión específica
  fastify.delete("/security/sessions/:jti", async (request, reply) => {
    const authUser = request.authUser;
    if (!authUser) {
      return reply.status(401).send({ success: false, message: "No autenticado." });
    }
    const { jti } = request.params as { jti: string };
    const isAdmin =
      authUser.isSuperAdmin ||
      authUser.roleId === 1 ||
      (authUser.permissions || []).includes("system:config") ||
      (authUser.permissions || []).includes("users:manage");

    const ok = SecurityService.revokeSessionByOwnership(jti, authUser.sub, isAdmin);
    if (!ok) {
      return reply.status(404).send({
        success: false,
        message: "Sesión no encontrada o sin permisos para revocarla.",
      });
    }
    return reply.send({ success: true, message: "Sesión revocada exitosamente." });
  });

  // 4. Listar reglas de bloqueo / acceso por IP, CIDR o país
  fastify.get("/security/ip-rules", async (request, reply) => {
    const authUser = request.authUser;
    const tenantId = authUser?.isSuperAdmin ? "*" : resolveTenantId(request);
    const rules = SecurityService.listIpAccessRules(tenantId);
    return reply.send({ success: true, data: rules });
  });

  // 5. Crear regla de bloqueo o lista blanca (IP, CIDR o país)
  fastify.post("/security/ip-rules", async (request, reply) => {
    const authUser = request.authUser;
    const parsed = createIpRuleSchema.safeParse(request.body || {});
    if (!parsed.success) {
      return reply.status(400).send({
        success: false,
        message: "Datos de regla IP/país inválidos.",
        errors: parsed.error.flatten(),
      });
    }

    const { ruleType, matchType, value, reason, scope, expiresAt } = parsed.data;
    if (matchType === "country" && !/^[A-Za-z]{2}$/.test(value.trim())) {
      return reply.status(400).send({
        success: false,
        message: "El código de país debe ser ISO-3166 alfa-2 (ej. PE, US, CN, RU).",
      });
    }

    const tenantId = scope === "global" && authUser?.isSuperAdmin ? "*" : resolveTenantId(request);
    const rule = SecurityService.addIpAccessRule({
      tenantId,
      ruleType,
      matchType,
      value,
      reason,
      createdBy: authUser?.name || authUser?.email || "Admin",
      expiresAt: expiresAt || null,
    });

    return reply.status(201).send({ success: true, data: rule });
  });

  // 6. Eliminar regla de IP / país
  fastify.delete("/security/ip-rules/:id", async (request, reply) => {
    const { id } = request.params as { id: string };
    const deleted = SecurityService.deleteIpAccessRule(id);
    if (!deleted) {
      return reply.status(404).send({ success: false, message: "Regla no encontrada." });
    }
    return reply.send({ success: true, message: "Regla eliminada." });
  });
};
