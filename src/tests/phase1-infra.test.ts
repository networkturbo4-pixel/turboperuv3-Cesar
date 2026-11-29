import assert from "node:assert/strict";
import { SecurityService } from "../modules/security/security.service";
import { queueService } from "../modules/queues/queue.service";

async function run() {
  console.log("🧪 [Phase 1 Test] 1. Sesiones activas y gestión de dispositivos...");
  const s1 = SecurityService.createSession({
    userId: 999888,
    tenantId: "turbonetwork",
    ip: "190.232.10.15",
    countryCode: "PE",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0.0.0 Safari/537.36",
  });
  const s2 = SecurityService.createSession({
    userId: 999888,
    tenantId: "turbonetwork",
    ip: "190.232.10.20",
    countryCode: "PE",
    userAgent: "Mozilla/5.0 (Linux; Android 14; Pixel 8) Mobile Safari/537.36",
  });

  assert.equal(s1.deviceType, "desktop");
  assert.equal(s1.browser, "Chrome");
  assert.equal(s1.os, "Windows");
  assert.equal(s2.deviceType, "mobile");
  assert.equal(s2.os, "Android");

  const listed = SecurityService.listUserSessions(999888, s1.jti);
  assert.equal(listed.length, 2);
  assert.equal(listed[0].jti, s1.jti);
  assert.equal(listed[0].isCurrent, true);

  const revokedOthers = SecurityService.revokeOtherUserSessions(999888, s1.jti);
  assert.equal(revokedOthers, 1);
  assert.equal(SecurityService.validateSession(s2.jti).valid, false);
  assert.equal(SecurityService.validateSession(s1.jti).valid, true);
  SecurityService.revokeSession(s1.jti);
  console.log("   ✅ Sesiones y revocación de otros dispositivos OK");

  console.log("🧪 [Phase 1 Test] 2. Bloqueo por IP, CIDR y País...");
  const rIp = SecurityService.addIpAccessRule({
    tenantId: "turbonetwork",
    ruleType: "block",
    matchType: "ip",
    value: "203.0.113.45",
    reason: "Prueba IP bloqueada",
  });
  const rCidr = SecurityService.addIpAccessRule({
    tenantId: "turbonetwork",
    ruleType: "block",
    matchType: "cidr",
    value: "198.51.100.0/24",
    reason: "Prueba CIDR",
  });
  const rCountry = SecurityService.addIpAccessRule({
    tenantId: "*",
    ruleType: "block",
    matchType: "country",
    value: "KP",
    reason: "Prueba país",
  });
  const rAllow = SecurityService.addIpAccessRule({
    tenantId: "turbonetwork",
    ruleType: "allow",
    matchType: "ip",
    value: "198.51.100.77",
    reason: "Excepción VIP",
  });

  try {
    assert.equal(SecurityService.evaluateAccessPolicy({ ip: "203.0.113.45", tenantId: "turbonetwork" }).allowed, false);
    assert.equal(SecurityService.evaluateAccessPolicy({ ip: "198.51.100.12", tenantId: "turbonetwork" }).allowed, false);
    assert.equal(SecurityService.evaluateAccessPolicy({ ip: "198.51.100.77", tenantId: "turbonetwork" }).allowed, true);
    assert.equal(SecurityService.evaluateAccessPolicy({ ip: "8.8.8.8", countryCode: "KP", tenantId: "turbonetwork" }).allowed, false);
    assert.equal(SecurityService.evaluateAccessPolicy({ ip: "8.8.8.8", countryCode: "PE", tenantId: "turbonetwork" }).allowed, true);
    assert.equal(SecurityService.evaluateAccessPolicy({ ip: "127.0.0.1", countryCode: "KP", tenantId: "turbonetwork" }).allowed, true);
  } finally {
    SecurityService.deleteIpAccessRule(rIp.id);
    SecurityService.deleteIpAccessRule(rCidr.id);
    SecurityService.deleteIpAccessRule(rCountry.id);
    SecurityService.deleteIpAccessRule(rAllow.id);
  }
  console.log("   ✅ Reglas IP / CIDR / País y prioridad Allow OK");

  console.log("🧪 [Phase 1 Test] 3. Motor de Colas (BullMQ / Fallback Resiliente)...");
  const job = await queueService.enqueue("backups", {
    tenantId: "turbonetwork",
    jobName: "test-backup-job",
    data: { scope: "phase1-test" },
  });
  assert.ok(job.id);
  const status = await queueService.getStatus();
  assert.ok(status.queues["backups"]);
  assert.ok(status.queues["whatsapp-bulk"]);
  await new Promise((r) => setTimeout(r, 120));
  const jobs = await queueService.listJobs("backups", "turbonetwork", 10);
  assert.ok(jobs.some((j) => j.id === job.id));
  await queueService.shutdown();
  console.log("   ✅ Colas y workers OK (modo:", status.mode + ")");

  console.log("🎉 Todas las pruebas de Fase 1 pasaron correctamente.");
  process.exit(0);
}

run().catch((err) => {
  console.error("❌ Error en pruebas Fase 1:", err);
  process.exit(1);
});
