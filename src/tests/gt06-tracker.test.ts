import assert from "assert";
import {
  buildGt06CommandPacket,
  crc16Itu,
  findMatchingSentCommandIndex,
  Gt06CommandRecord,
  inferRelayActionFromReply,
  parseGt06AlarmPayload,
  parseGt06CommandReply,
  parseGt06InfoTransmission,
  resolveGt06PresetCommand,
} from "../modules/mobile/gt06-tracker.service";

// 1. Test 0x80 command packet & CRC-16/ITU
const pkt = buildGt06CommandPacket("RELAY,1#", 0x12345678, 0x0007);
assert.strictEqual(pkt[0], 0x78);
assert.strictEqual(pkt[1], 0x78);
assert.strictEqual(pkt[3], 0x80);
assert.strictEqual(pkt[pkt.length - 2], 0x0d);
assert.strictEqual(pkt[pkt.length - 1], 0x0a);
const crcExpected = pkt.readUInt16BE(pkt.length - 4);
const crcActual = crc16Itu(pkt.subarray(2, pkt.length - 4));
assert.strictEqual(crcExpected, crcActual, "CRC-16 mismatch on 0x80 command");

// 2. Test 0x21 command reply parsing
const replyInfo = Buffer.concat([
  Buffer.from([0x12, 0x34, 0x56, 0x78, 0x01]),
  Buffer.from("Cut oil success!", "ascii"),
]);
const reply = parseGt06CommandReply(0x21, replyInfo);
assert.strictEqual(reply?.serverFlag, 0x12345678);
assert.strictEqual(reply?.text, "Cut oil success!");

// 3. Test 0x26 SOS alarm packet parsing
const alarmBuf = Buffer.alloc(32, 0);
alarmBuf[0] = 26;
alarmBuf[1] = 11;
alarmBuf[2] = 28;
alarmBuf[3] = 12;
alarmBuf[4] = 30;
alarmBuf[5] = 0;
alarmBuf[6] = 0xca; // 10 sats
alarmBuf.writeUInt32BE(Math.round(12.0464 * 1800000), 7);
alarmBuf.writeUInt32BE(Math.round(77.0428 * 1800000), 11);
alarmBuf[15] = 45; // 45 km/h
alarmBuf.writeUInt16BE(0x1800, 16); // valid + West + South
alarmBuf[18] = 9; // LBS len
alarmBuf[27] = 0x06; // ACC ON + Charging
alarmBuf[28] = 5; // battery
alarmBuf[29] = 4; // GSM
alarmBuf[30] = 0x01; // SOS
const alarm = parseGt06AlarmPayload(0x26, alarmBuf);
assert.strictEqual(alarm?.alarmType, "sos");
assert.strictEqual(alarm?.severity, "critical");
assert.strictEqual(alarm?.ignition, true);
assert.ok(alarm?.location?.gpsValid);

// 4. Test 0x94 external voltage parsing (12.65V)
const ext = parseGt06InfoTransmission(Buffer.from([0x00, 0x04, 0xf1]));
assert.strictEqual(ext?.externalVoltageV, 12.65);

// 5. Test presets
assert.strictEqual(resolveGt06PresetCommand({ action: "relay_cut" }).command, "RELAY,1#");
assert.strictEqual(resolveGt06PresetCommand({ action: "relay_restore" }).command, "RELAY,0#");
assert.strictEqual(resolveGt06PresetCommand({ action: "listen_in" }).command, "MONITOR#");
assert.strictEqual(
  resolveGt06PresetCommand({ action: "record_start", recordDurationSec: 60 }).command,
  "RECORD,ON,60#"
);
assert.strictEqual(resolveGt06PresetCommand({ action: "find_vehicle" }).command, "FIND#");
assert.strictEqual(
  resolveGt06PresetCommand({ action: "set_sos", phoneNumbers: ["+51999111222"] }).command,
  "SOS,A,+51999111222#"
);

// 6. Test command-reply matching (exact serverFlag, semantic relay match, and FIFO fallback)
assert.strictEqual(
  inferRelayActionFromReply("Cut off the fuel supply: Success! Speed: 0.35km/h."),
  "relay_cut"
);
assert.strictEqual(
  inferRelayActionFromReply("Restore fuel supply: Success!"),
  "relay_restore"
);
assert.strictEqual(
  inferRelayActionFromReply("cancelled the command of cutting-off fuel supply; fuel supply is on."),
  "relay_restore"
);

// logs are stored newest-first (index 0 = newest)
const sampleLogs: Gt06CommandRecord[] = [
  {
    id: "cmd-new-restore",
    serverFlag: 200,
    imei: "869066064856454",
    action: "relay_restore",
    label: "Restablecer Motor / Combustible",
    command: "RELAY,0#",
    sentBy: "Operador",
    sentAt: "2026-12-01T06:57:24.000Z",
    status: "sent",
  },
  {
    id: "cmd-old-cut",
    serverFlag: 100,
    imei: "869066064856454",
    action: "relay_cut",
    label: "Corte de Motor / Combustible",
    command: "RELAY,1#",
    sentBy: "Operador",
    sentAt: "2026-12-01T06:56:43.000Z",
    status: "sent",
  },
];

// Even when serverFlag doesn't match (e.g. 0), a "Cut off" reply must match cmd-old-cut (index 1), not cmd-new-restore (index 0)
assert.strictEqual(
  findMatchingSentCommandIndex(
    sampleLogs,
    "869066064856454",
    0,
    "Cut off the fuel supply: Success! Speed: 0.35km/h."
  ),
  1
);
// A "Restore" reply must match cmd-new-restore (index 0)
assert.strictEqual(
  findMatchingSentCommandIndex(
    sampleLogs,
    "869066064856454",
    0,
    "Restore fuel supply: Success!"
  ),
  0
);
// A generic reply with no serverFlag falls back to FIFO (oldest pending = index 1)
assert.strictEqual(
  findMatchingSentCommandIndex(sampleLogs, "869066064856454", 0, "OK"),
  1
);
// Exact serverFlag match still wins
assert.strictEqual(
  findMatchingSentCommandIndex(sampleLogs, "869066064856454", 200, "OK"),
  0
);

console.log("✅ ALL GT06 PROTOCOL TESTS PASSED");
