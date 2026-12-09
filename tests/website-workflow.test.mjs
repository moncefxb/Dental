import { makeDB } from "./d1shim.mjs";
import worker from "../src/index.js";
import assert from "node:assert/strict";
import fs from "node:fs";
import { hashPassword } from "../functions/api/auth.js";

const d = makeDB("../migrations");
const env = {
  DB: d,
  RATE_LIMIT_SECRET: "r".repeat(40),
  ADMIN_USERNAME: "owner",
  ADMIN_PASSWORD: "Bootstrap-Pass-123",
  ASSETS: { fetch: async () => new Response("asset") }
};
const ctx = { waitUntil() {} };
let passed = 0;
const test = async (name, fn) => {
  await fn();
  passed++;
  console.log(`ok   ${name}`);
};
const call = async (path, { method = "GET", body, cookie, origin = "https://nova.test", ip = "10.0.0.10" } = {}) => {
  const headers = { "CF-Connecting-IP": ip };
  if (origin) headers.Origin = origin;
  if (cookie) headers.Cookie = cookie;
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const response = await worker.fetch(new Request(`https://nova.test${path}`, {
    method, headers, body: body === undefined ? undefined : JSON.stringify(body)
  }), env, ctx);
  const raw = await response.text();
  let data = null;
  try { data = JSON.parse(raw); } catch {}
  return { response, data, cookie: (response.headers.get("Set-Cookie") || "").split(";")[0] };
};

let sessionCookie = "";
await test("public visitor can submit a request without date/time or account", async () => {
  const result = await call("/api/appointments", {
    method: "POST",
    body: {
      name: "Test Visitor",
      phone: "0550123456",
      service: "general",
      notes: "Please contact me after 5pm",
      language: "ar",
      consent: true
    }
  });
  assert.equal(result.response.status, 201);
  const saved = d.db.prepare("SELECT patient_name,phone,service_type,notes,status,preferred_date,scheduled_at FROM appointments").get();
  assert.equal(saved.patient_name, "Test Visitor");
  assert.equal(saved.notes, "Please contact me after 5pm");
  assert.equal(saved.status, "pending");
  assert.equal(saved.preferred_date, "");
  assert.equal(saved.scheduled_at, null);
});

await test("admin request list is protected before login", async () => {
  assert.equal((await call("/api/admin/appointments")).response.status, 401);
});

await test("single manager bootstrap login creates a secure session", async () => {
  const result = await call("/api/admin/login", {
    method: "POST",
    body: { username: "owner", password: "Bootstrap-Pass-123" }
  });
  assert.equal(result.response.status, 200);
  assert.match(result.response.headers.get("Set-Cookie") || "", /HttpOnly/);
  assert.match(result.response.headers.get("Set-Cookie") || "", /Secure/);
  sessionCookie = result.cookie;
  assert.ok(sessionCookie);
});

await test("only the primary manager account is accepted", async () => {
  const hash = await hashPassword("Secondary-Pass-123");
  await d.db.prepare("INSERT INTO admin_users (username,password_hash,role) VALUES (?,?,?)").run("second", hash, "admin");
  const result = await call("/api/admin/login", {
    method: "POST", body: { username: "second", password: "Secondary-Pass-123" }
  });
  assert.equal(result.response.status, 401);
});

await test("manager sees saved request details, including optional message", async () => {
  const result = await call("/api/admin/appointments", { cookie: sessionCookie });
  assert.equal(result.response.status, 200);
  assert.equal(result.data.appointments.length, 1);
  assert.equal(result.data.appointments[0].notes, "Please contact me after 5pm");
  assert.equal("source" in result.data.appointments[0], false);
});

await test("manager can confirm then complete a request", async () => {
  const id = d.db.prepare("SELECT id FROM appointments").get().id;
  for (const status of ["confirmed", "completed"]) {
    const result = await call("/api/admin/appointments/status", {
      method: "POST", cookie: sessionCookie, body: { id, status }
    });
    assert.equal(result.response.status, 200);
    assert.equal(result.data.appointment.status, status);
  }
});

await test("manager can manually delete a request", async () => {
  const id = d.db.prepare("SELECT id FROM appointments").get().id;
  const result = await call("/api/admin/appointments/delete", {
    method: "POST", cookie: sessionCookie, body: { id }
  });
  assert.equal(result.response.status, 200);
  assert.equal(d.db.prepare("SELECT count(*) AS total FROM appointments").get().total, 0);
});

await test("booking cooldown progresses from 60 to 120 seconds without exposing the duration", async () => {
  const originalNow = Date.now;
  let clock = 1_800_000_000_000;
  Date.now = () => clock;
  const requestBody = {
    name: "Cooldown Visitor",
    phone: "0550123456",
    service: "general",
    notes: "",
    language: "ar",
    consent: true
  };
  try {
    const first = await call("/api/appointments", { method: "POST", body: requestBody, ip: "10.0.0.11" });
    assert.equal(first.response.status, 201);

    const tooSoonForSecond = await call("/api/appointments", { method: "POST", body: requestBody, ip: "10.0.0.11" });
    assert.equal(tooSoonForSecond.response.status, 429);

    clock += 60_000;
    const second = await call("/api/appointments", { method: "POST", body: requestBody, ip: "10.0.0.11" });
    assert.equal(second.response.status, 201);

    clock += 119_000;
    const tooSoonForThird = await call("/api/appointments", { method: "POST", body: requestBody, ip: "10.0.0.11" });
    assert.equal(tooSoonForThird.response.status, 429);

    clock += 1_000;
    const third = await call("/api/appointments", { method: "POST", body: requestBody, ip: "10.0.0.11" });
    assert.equal(third.response.status, 201);
  } finally {
    Date.now = originalNow;
  }

  const script = fs.readFileSync("../script.js", "utf8");
  const widget = fs.readFileSync("../booking.js", "utf8");
  assert.ok(script.includes('formRateLimited:"لقد أرسلت طلباً مؤخراً. يرجى الانتظار قبل المحاولة مجدداً."'));
  assert.ok(script.includes('formRateLimited:"Vous avez envoyé une demande récemment. Veuillez patienter avant de réessayer."'));
  assert.ok(script.includes('formRateLimited:"You recently submitted a request. Please wait before trying again."'));
  assert.ok(widget.includes('errRate: "محاولات كثيرة. يرجى الانتظار قبل إعادة المحاولة."'));
  assert.ok(widget.includes('errRate: "Trop de tentatives. Veuillez patienter avant de réessayer."'));
  assert.ok(widget.includes('errRate: "Too many attempts. Please wait before trying again."'));
  assert.doesNotMatch(script + widget, /(?:formRateLimited|errRate):[^,}]*?(?:60\s*(?:seconds|secondes|ثانية)|(?:one|une) minute|دقيقة)/i);
  const contact = fs.readFileSync("../contact.html", "utf8");
  assert.match(contact, /script\.js\?v=20261209-nova-demo-polish-1/);
});

await test("old live-slot and medical-record routes are not exposed", async () => {
  for (const path of ["/api/booking/options", "/api/availability", "/api/book", "/api/admin/patients", "/api/admin/visits", "/api/admin/reports", "/manage.html"]) {
    assert.equal((await call(path, { cookie: sessionCookie })).response.status, 404, path);
  }
});

await test("public form has no date/time controls and admin includes WhatsApp follow-up", async () => {
  const contact = fs.readFileSync("../contact.html", "utf8");
  const admin = fs.readFileSync("../admin.html", "utf8");
  assert.doesNotMatch(contact, /type=["']date["']|type=["']time["']/i);
  assert.match(contact, /name="notes"/);
  assert.match(admin, /wa\.me/);
  assert.match(admin, /newRequestBadge/);
  assert.match(admin, /function startAdminPolling\(\)/);
  assert.match(admin, /setInterval\(/);
  assert.match(admin, /30000/);
});

console.log(`\n${passed} workflow checks passed.`);
