import assert from "node:assert/strict";
import fs from "fs";
import {
  assignSharedMailThread,
  acquireMailReplyLock,
  releaseMailReplyLock,
  createMailOpenTracker,
  recordMailOpenHit,
  listAttachableSystemDocuments,
  runMailAiAssistant,
  createCalendarEvent,
  parseIcsInvitation,
  exportCalendarToIcs,
  updateCalendarRsvp,
} from "../modules/mail/mail-advanced.service";
import { getTenantFilePath } from "../modules/tenants/tenants.service";

async function run() {
  const tenantId = "turbonetwork";
  const files = [
    "mail_shared_assignments.json",
    "mail_open_trackers.json",
    "mail_calendar_events.json",
  ];
  const backups = new Map<string, string | null>();
  for (const f of files) {
    const p = getTenantFilePath(tenantId, f);
    backups.set(p, fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : null);
  }

  try {
    console.log("🧪 [Phase 6 Test] 1. Bandejas compartidas y bloqueo anti-duplicado...");
    const assigned = assignSharedMailThread(tenantId, {
      threadId: "thr-100",
      department: "soporte",
      assignedUserId: 10,
      assignedUserName: "Ana Soporte",
      updatedBy: "Admin",
    });
    assert.equal(assigned.department, "soporte");
    const lock1 = acquireMailReplyLock(tenantId, "thr-100", 10, "Ana Soporte");
    const lock2 = acquireMailReplyLock(tenantId, "thr-100", 20, "Luis Ventas");
    assert.equal(lock1.acquired, true);
    assert.equal(lock2.acquired, false);
    assert.equal(lock2.lockedBy, "Ana Soporte");
    releaseMailReplyLock(tenantId, "thr-100", 10);
    assert.equal(acquireMailReplyLock(tenantId, "thr-100", 20, "Luis Ventas").acquired, true);
    console.log("   ✅ Bandejas compartidas y lock anti-colisión OK");

    console.log("🧪 [Phase 6 Test] 2. Rastreo de apertura de correos (pixel 1x1)...");
    const tr = createMailOpenTracker(tenantId, { subject: "Cotización Fibra Dedicada", recipient: "gerencia@cliente.pe", category: "quote" });
    const hit1 = recordMailOpenHit(tr.token, "Mozilla/5.0");
    const hit2 = recordMailOpenHit(tr.token, "Mozilla/5.0");
    assert.equal(hit1?.openCount, 1);
    assert.equal(hit2?.openCount, 2);
    console.log("   ✅ Tracking de apertura OK (openCount:", hit2?.openCount + ")");

    console.log("🧪 [Phase 6 Test] 3. Documentos adjuntables del sistema y Asistente IA...");
    const docs = listAttachableSystemDocuments(tenantId);
    assert.ok(Array.isArray(docs));
    const ai = await runMailAiAssistant({
      mode: "summarize",
      promptOrThread: "Cliente solicita ampliación de enlace simétrico de 100Mbps a 300Mbps para sede Miraflores.",
    });
    assert.ok(ai.output.length > 20);
    console.log("   ✅ Documentos del sistema (", docs.length, ") y Asistente IA (", ai.provider + ") OK");

    console.log("🧪 [Phase 6 Test] 4. Calendario CalDAV / .ICS...");
    const ev = createCalendarEvent(tenantId, {
      title: "Reunión Noc & Gerencia",
      startIso: "2026-12-01T15:00:00Z",
      endIso: "2026-12-01T16:00:00Z",
      attendees: ["noc@turboperu.com"],
      source: "local",
    });
    const ics = exportCalendarToIcs([ev]);
    assert.ok(ics.includes("BEGIN:VCALENDAR") && ics.includes("Reunión Noc & Gerencia"));
    const parsedIcs = parseIcsInvitation(ics);
    assert.equal(parsedIcs.title, "Reunión Noc & Gerencia");
    const rsvp = updateCalendarRsvp(tenantId, ev.uid, "accepted");
    assert.equal(rsvp?.rsvpStatus, "accepted");
    console.log("   ✅ Calendario ICS/CalDAV y RSVP OK");

    console.log("🎉 Todas las pruebas de Fase 6 pasaron correctamente.");
  } finally {
    for (const [p, content] of backups.entries()) {
      if (content !== null) fs.writeFileSync(p, content, "utf-8");
      else if (fs.existsSync(p)) fs.unlinkSync(p);
    }
  }
  process.exit(0);
}

run().catch((err) => {
  console.error("❌ Error en pruebas Fase 6:", err);
  process.exit(1);
});
