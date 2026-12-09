import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import {
  OctuviaClient,
  verifyOctuviaWebhookSignature,
} from "../modules/messages/octuvia.client";
import { OctuviaApiError } from "../modules/messages/octuvia.types";
import {
  extractOctuviaMessageFields,
  processOctuviaWebhookEvent,
} from "../modules/messages/octuvia.service";
import {
  buildSignedVpsMediaUrl,
  getVpsMediaStorageStats,
  OMNICHANNEL_MEDIA_DIR,
  verifySignedVpsMediaToken,
} from "../modules/messages/vps-media.service";
import { normalizeChannelHandle } from "../modules/messages/handle-utils";
import { omnichannelDb as db } from "../modules/messages/omnichannel-db";
import { buildApp } from "../server";

function signPayload(rawBody: string, secret: string, ts?: number): Record<string, string> {
  const timestamp = String(ts ?? Math.floor(Date.now() / 1000));
  const sig =
    "v1=" +
    crypto.createHmac("sha256", secret).update(`${timestamp}.${rawBody}`).digest("hex");
  return {
    "x-octuvia-timestamp": timestamp,
    "x-octuvia-signature": sig,
  };
}

async function runOctuviaTests() {
  console.log("🚀 Ejecutando suite de pruebas Octuvia API Omnicanal...");

  // 1. Verificación de firma HMAC-SHA256 de Webhooks (incluyendo rotación y replay protection)
  const secret = "whsec_test_secret_123456";
  const oldSecret = "whsec_old_secret_999999";
  const sampleBody = JSON.stringify({ object: "event", id: "evt_1", type: "webhook.test", data: { object: {} } });
  const validHeaders = signPayload(sampleBody, secret);
  assert.equal(verifyOctuviaWebhookSignature(sampleBody, validHeaders, secret), true);
  assert.equal(verifyOctuviaWebhookSignature(sampleBody + " ", validHeaders, secret), false);
  assert.equal(verifyOctuviaWebhookSignature(sampleBody, validHeaders, "wrong_secret"), false);

  // Rotación: v1=nuevo,v1=anterior
  const tsNow = Math.floor(Date.now() / 1000);
  const sigNew = "v1=" + crypto.createHmac("sha256", secret).update(`${tsNow}.${sampleBody}`).digest("hex");
  const sigOld = "v1=" + crypto.createHmac("sha256", oldSecret).update(`${tsNow}.${sampleBody}`).digest("hex");
  assert.equal(
    verifyOctuviaWebhookSignature(
      sampleBody,
      { "x-octuvia-timestamp": String(tsNow), "x-octuvia-signature": `${sigNew},${sigOld}` },
      oldSecret
    ),
    true
  );

  // Timestamp expirado (> 300 s)
  const expiredHeaders = signPayload(sampleBody, secret, Math.floor(Date.now() / 1000) - 600);
  assert.equal(verifyOctuviaWebhookSignature(sampleBody, expiredHeaders, secret), false);
  console.log("  ✅ [1/5] Verificación de firma HMAC-SHA256, rotación de secretos y anti-replay OK");

  // 2. OctuviaClient: cobertura de todos los grupos de endpoints + Idempotency-Key + Error estructurado
  const calls: Array<{ url: string; method: string; headers: Record<string, string>; body: any }> = [];
  const mockFetch: typeof fetch = (async (input: any, init?: RequestInit) => {
    const url = String(input);
    const method = init?.method || "GET";
    const headers = (init?.headers || {}) as Record<string, string>;
    calls.push({ url, method, headers, body: init?.body });

    if (url.includes("/force-error")) {
      return new Response(
        JSON.stringify({
          error: {
            type: "validation_error",
            code: "MESSAGING_WINDOW_CLOSED",
            message: "Ventana de 24h cerrada",
            request_id: "req_test_1",
          },
        }),
        { status: 422, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ object: "list", id: "res_1", data: [], has_more: false }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  }) as typeof fetch;

  const client = new OctuviaClient({
    apiKey: "octuvia_test_key_abc",
    baseUrl: "https://api.octuvia.com/v1",
    fetchImpl: mockFetch,
  });

  await client.listPlatforms();
  await client.getPlatform("whatsapp");
  await client.createConnectLink({ platform: "instagram" }, "idem_link_1");
  await client.getConnectLink("cl_1");
  await client.listAccounts({ platform: "whatsapp", limit: 20 });
  await client.getAccount("acc_1");
  await client.connectWhatsAppCredentials({
    waba_id: "123",
    phone_number_id: "456",
    access_token: "tok",
    app_secret: "sec",
  });
  await client.reconnectAccount("acc_1");
  await client.getWhatsAppSettings("acc_1");
  await client.updateWhatsAppProfile("acc_1", { about: "ISP Fibra" });
  await client.updateWhatsAppProfilePicture("acc_1", Buffer.from("img"), "avatar.jpg", "image/jpeg");
  await client.updateWhatsAppTimezone("acc_1", "America/Lima");
  await client.listTemplates("acc_1");
  await client.getTemplate("acc_1", "tpl_1");
  await client.createTemplate("acc_1", { name: "hola", language: "es", category: "UTILITY", components: [] });
  await client.deleteTemplate("acc_1", "tpl_1");
  await client.listFlows("acc_1");
  await client.listConversations({ account_id: "acc_1", status: "open" });
  await client.getConversation("conv_1");
  await client.updateConversation("conv_1", { status: "closed" });
  await client.listConversationMessages("conv_1");
  await client.sendConversationMessage("conv_1", { type: "text", text: { body: "Hola" } }, "idem_msg_1");
  await client.markConversationRead("conv_1", "msg_1");
  await client.sendConversationTyping("conv_1", "typing_on");
  await client.getConversationAttributions("conv_1");
  await client.sendMessage({ account_id: "acc_1", to: "+51987654321", type: "text", text: { body: "Directo" } });
  await client.reactToMessage("msg_1", "👍");
  await client.removeMessageReaction("msg_1");
  await client.uploadMedia(Buffer.from("pdf"), "recibo.pdf", "application/pdf");
  await client.getMedia("med_1");
  await client.listWebhookEndpoints();
  await client.createWebhookEndpoint({ url: "https://example.com/webhooks/octuvia", events: ["*"] });
  await client.getWebhookEndpoint("whe_1");
  await client.updateWebhookEndpoint("whe_1", { status: "active" });
  await client.rotateWebhookSecret("whe_1", 3600);
  await client.testWebhookEndpoint("whe_1", "message.received");
  await client.deleteWebhookEndpoint("whe_1");
  await client.listEvents();
  await client.getEvent("evt_1");
  await client.listEventDeliveries("evt_1");
  await client.getWebhookDelivery("whd_1");
  await client.retryWebhookDelivery("whd_1");
  await client.sendConversion({ event_name: "Purchase", event_id: "ev_1", value: 99 });
  await client.listConversions();
  await client.getConversion("cnv_1");
  await client.listComments({ account_id: "acc_fb" });
  await client.getComment("cmt_1");
  await client.listCommentPosts();
  await client.getCommentPost("post_1");
  await client.listPostComments("post_1");
  await client.listCommentReplies("cmt_1");
  await client.replyToComment("cmt_1", "Gracias!");
  await client.privateReplyToComment("cmt_1", "Te escribo al DM");
  await client.hideComment("cmt_1");
  await client.unhideComment("cmt_1");
  await client.likeComment("cmt_1");
  await client.unlikeComment("cmt_1");
  await client.deleteComment("cmt_1");
  await client.listMentions();
  await client.getMention("mnt_1");
  await client.replyToMention("mnt_1", "Gracias por mencionarnos!");
  await client.listLeads();
  await client.getLead("ld_1");
  await client.listLeadForms();
  await client.getLeadForm("frm_1");
  await client.listLeadFormLeads("frm_1");
  await client.listDiagnosticRequests();
  await client.getDiagnosticRequest("req_1");
  await client.getMessageTrace("msg_1");

  assert.equal(calls.length, 69);
  assert.equal(calls[0].headers["Authorization"], "Bearer octuvia_test_key_abc");
  assert.equal(calls[2].headers["Idempotency-Key"], "idem_link_1");

  // Error estructurado OctuviaApiError
  await assert.rejects(
    () => client.request("/force-error"),
    (err: any) =>
      err instanceof OctuviaApiError &&
      err.statusCode === 422 &&
      err.code === "MESSAGING_WINDOW_CLOSED" &&
      err.requestId === "req_test_1"
  );
  console.log("  ✅ [2/5] OctuviaClient: 69 operaciones de API + Idempotency-Key + OctuviaApiError OK");

  // 3. Extracción de mensajes multicanal (texto, media, ubicación, contactos, interactivo, historia IG)
  const locExt = extractOctuviaMessageFields({
    id: "m1",
    type: "location",
    content: { location: { latitude: -12.046, longitude: -77.042, name: "Oficina" } },
  });
  assert.ok(locExt.body.includes("Oficina"));

  const storyExt = extractOctuviaMessageFields({
    id: "m2",
    type: "story_mention",
    content: { story_mention: { url: "https://cdn.ig.com/story.jpg" } },
  });
  assert.equal(storyExt.mediaType, "image");
  assert.equal(storyExt.mediaUrl, "https://cdn.ig.com/story.jpg");

  const intReplyExt = extractOctuviaMessageFields({
    id: "m3",
    type: "interactive_reply",
    content: { interactive_reply: { id: "CONFIRMAR_123", title: "Confirmar" } },
  });
  assert.equal(intReplyExt.body, "Confirmar");
  assert.equal(normalizeChannelHandle("whatsapp", "PE.13491208655302741918"), "PE.13491208655302741918");
  assert.equal(normalizeChannelHandle("whatsapp", "@usuario_wa"), "@usuario_wa");
  console.log("  ✅ [3/5] Extracción de todos los tipos de mensaje + WhatsApp BSUID/username OK");

  // 4. Procesamiento de eventos webhook en BD (received -> delivered -> read -> edited -> reaction -> revoked + deduplicación)
  const uniqueSuffix = Date.now().toString(36);
  const octConvId = `conv_test_${uniqueSuffix}`;
  const octMsgId = `msg_test_${uniqueSuffix}`;
  const evtRecvId = `evt_recv_${uniqueSuffix}`;

  const r1 = await processOctuviaWebhookEvent("turbonetwork", {
    object: "event",
    id: evtRecvId,
    type: "message.received",
    platform: "instagram",
    account_id: "acc_ig_test",
    data: {
      object: {
        id: octMsgId,
        conversation_id: octConvId,
        account_id: "acc_ig_test",
        platform: "instagram",
        direction: "inbound",
        from: `ig_user_${uniqueSuffix}`,
        contact: { id: `ig_user_${uniqueSuffix}`, name: "Cliente Instagram Test" },
        type: "text",
        content: { text: { body: "Hola desde Instagram Octuvia" } },
      },
    },
  });
  assert.equal(r1.duplicate, false);
  assert.equal(r1.handled, true);
  assert.ok(r1.conversationId);
  assert.ok(r1.messageId);

  // Deduplicación del mismo event_id
  const rDup = await processOctuviaWebhookEvent("turbonetwork", {
    object: "event",
    id: evtRecvId,
    type: "message.received",
    platform: "instagram",
    data: { object: { id: octMsgId } },
  });
  assert.equal(rDup.duplicate, true);

  // Reacción + edición + revocación
  await processOctuviaWebhookEvent("turbonetwork", {
    object: "event",
    id: `evt_react_${uniqueSuffix}`,
    type: "message.reaction",
    platform: "instagram",
    data: { object: { message_id: octMsgId, action: "added", emoji: "❤️" } },
  });
  await processOctuviaWebhookEvent("turbonetwork", {
    object: "event",
    id: `evt_edit_${uniqueSuffix}`,
    type: "message.edited",
    platform: "instagram",
    data: { object: { id: octMsgId, content: { text: { body: "Texto editado" } } } },
  });
  const afterEdit = await db.query(
    "SELECT body, is_edited, reactions_json FROM omnichannel_messages WHERE id = $1",
    [r1.messageId]
  );
  assert.equal(afterEdit.rows[0].body, "Texto editado");
  assert.equal(afterEdit.rows[0].is_edited, true);
  assert.ok(JSON.stringify(afterEdit.rows[0].reactions_json).includes("❤️"));

  await processOctuviaWebhookEvent("turbonetwork", {
    object: "event",
    id: `evt_rev_${uniqueSuffix}`,
    type: "message.revoked",
    platform: "instagram",
    data: { object: { id: octMsgId } },
  });
  const afterRev = await db.query("SELECT is_deleted FROM omnichannel_messages WHERE id = $1", [r1.messageId]);
  assert.equal(afterRev.rows[0].is_deleted, true);

  // Limpiar conversación de prueba
  await db.query("DELETE FROM omnichannel_conversations WHERE id = $1", [r1.conversationId]);
  await db.query("DELETE FROM octuvia_webhook_events WHERE event_id LIKE $1", [`%${uniqueSuffix}`]);
  console.log("  ✅ [4/5] Ciclo de vida de webhooks Octuvia + deduplicación + BD OK");

  // 5. Endpoint HTTP público /webhooks/octuvia en Fastify con verificación de firma sobre rawBody
  const app = await buildApp();
  await db.getOrCreateChannelConnection("turbonetwork");
  const prevSecretRes = await db.query(
    "SELECT octuvia_webhook_secret FROM channel_connections WHERE tenant_id = 'turbonetwork'"
  );
  const prevSecret = prevSecretRes.rows[0]?.octuvia_webhook_secret || "";

  await db.query(
    "UPDATE channel_connections SET octuvia_webhook_secret = $1 WHERE tenant_id = 'turbonetwork'",
    [secret]
  );

  try {
    const testEvtPayload = JSON.stringify({
      object: "event",
      id: `evt_http_${uniqueSuffix}`,
      type: "webhook.test",
      platform: "whatsapp",
      data: { object: { ok: true } },
    });

    // Firma inválida -> 400
    const badRes = await app.inject({
      method: "POST",
      url: "/webhooks/octuvia",
      headers: {
        "content-type": "application/json",
        "x-octuvia-timestamp": String(Math.floor(Date.now() / 1000)),
        "x-octuvia-signature": "v1=deadbeef",
      },
      payload: testEvtPayload,
    });
    assert.equal(badRes.statusCode, 400);

    // Firma válida -> 200
    const okRes = await app.inject({
      method: "POST",
      url: "/webhooks/octuvia",
      headers: {
        "content-type": "application/json",
        ...signPayload(testEvtPayload, secret),
      },
      payload: testEvtPayload,
    });
    assert.equal(okRes.statusCode, 200);
    const okBody = okRes.json();
    assert.equal(okBody.success, true);
    assert.equal(okBody.eventType, "webhook.test");

    await db.query("DELETE FROM octuvia_webhook_events WHERE event_id = $1", [`evt_http_${uniqueSuffix}`]);

    // 6. Almacenamiento VPS + URL pública firmada HMAC (/media/signed/:filename) + estadísticas
    if (!fs.existsSync(OMNICHANNEL_MEDIA_DIR)) fs.mkdirSync(OMNICHANNEL_MEDIA_DIR, { recursive: true });
    const tmpMediaName = `oct_document_test_${uniqueSuffix}.txt`;
    const tmpMediaPath = path.join(OMNICHANNEL_MEDIA_DIR, tmpMediaName);
    fs.writeFileSync(tmpMediaPath, "Contenido VPS de prueba TurboNetwork");
    try {
      const signedUrl = buildSignedVpsMediaUrl("https://sistemaloa.cloud", tmpMediaName, 300);
      const parsed = new URL(signedUrl);
      const exp = parsed.searchParams.get("exp") || undefined;
      const sig = parsed.searchParams.get("sig") || undefined;

      assert.equal(verifySignedVpsMediaToken(tmpMediaName, exp, sig), true);
      assert.equal(verifySignedVpsMediaToken(tmpMediaName, exp, "0000bad"), false);
      assert.equal(verifySignedVpsMediaToken(tmpMediaName, "1000", sig), false);

      // Endpoint HTTP público /media/signed/:filename sin cookie JWT
      const badSignedRes = await app.inject({
        method: "GET",
        url: `/media/signed/${encodeURIComponent(tmpMediaName)}?exp=${exp}&sig=invalid`,
      });
      assert.equal(badSignedRes.statusCode, 403);

      const okSignedRes = await app.inject({
        method: "GET",
        url: `${parsed.pathname}${parsed.search}`,
      });
      assert.equal(okSignedRes.statusCode, 200);
      assert.equal(okSignedRes.body, "Contenido VPS de prueba TurboNetwork");

      const stats = getVpsMediaStorageStats();
      assert.ok(stats.totalFiles >= 1);
      assert.ok(stats.byType.document.count >= 1);
    } finally {
      if (fs.existsSync(tmpMediaPath)) fs.unlinkSync(tmpMediaPath);
    }
  } finally {
    await db.query(
      "UPDATE channel_connections SET octuvia_webhook_secret = $1 WHERE tenant_id = 'turbonetwork'",
      [prevSecret]
    );
    await app.close();
  }
  console.log("  ✅ [5/6] Endpoint HTTP /webhooks/octuvia (rawBody HMAC-SHA256) verificado OK");
  console.log("  ✅ [6/6] Almacenamiento VPS, /media/signed/:filename y estadísticas verificados OK");

  console.log("\n🎉 Suite Octuvia API Omnicanal completada exitosamente.");
  process.exit(0);
}

runOctuviaTests().catch((err) => {
  console.error("❌ Falló la suite de Octuvia:", err);
  process.exit(1);
});
