import fs from "node:fs";
import assert from "node:assert/strict";

const read = (name) => fs.readFileSync(`../${name}`, "utf8");
const admin = read("admin.html");
const prototype = read("admin-prototype.js");
const preferences = read("admin-preferences.js");
const contact = read("contact.html");
const siteScript = read("script.js");

let passed = 0;
const test = (name, fn) => { fn(); passed++; console.log(`ok   ${name}`); };

test("reports section exists with a clear heading and date range", () => {
  assert.match(admin, /<section id="reportsSection"[^>]*>/);
  assert.match(admin, /id="reportsTitle">التقارير والإحصائيات/);
  assert.match(admin, /id="reportFrom"/);
  assert.match(admin, /id="reportTo"/);
  assert.match(admin, /id="loadReportsBtn"/);
  assert.match(admin, /id="exportReportsCsvBtn"/);
});

test("reports is present in the generated sidebar and page switcher", () => {
  assert.match(prototype, /\['reportsSection','▤','التقارير'/);
  assert.match(prototype, /\['appointmentsSection','reportsSection','setupSection'\]/);
  assert.match(prototype, /b\.addEventListener\('click', \(\) => showPage\(id\)\)/);
  assert.match(prototype, /aria-current/);
});

test("reports show booking-request summaries and daily chart", () => {
  assert.match(admin, /function buildReportData\(from,to\)/);
  assert.match(admin, /function renderReports\(\)/);
  assert.match(admin, /function appendDailyReportChart\(/);
  assert.match(admin, /الطلبات حسب الحالة/);
  assert.match(admin, /الطلبات حسب الخدمة/);
  assert.match(admin, /مصادر الطلبات/);
  assert.match(admin, /الطلبات حسب اليوم/);
});

test("report CSV contains only aggregate fields and no customer details", () => {
  const start = admin.indexOf("function exportReportsCsv(){");
  const end = admin.indexOf('$("loadReportsBtn")', start);
  assert.ok(start >= 0 && end > start, "report CSV function found");
  const csvCode = admin.slice(start, end);
  assert.doesNotMatch(csvCode, /patient_name|phone|notes|email|customer/i);
  assert.match(csvCode, /byStatus/);
  assert.match(csvCode, /byService/);
  assert.match(csvCode, /bySource/);
  assert.match(csvCode, /byDay/);
});

test("report labels are translated to English and French", () => {
  assert.match(preferences, /"التقارير":"Reports"/);
  assert.match(preferences, /"التقارير":"Rapports"/);
  assert.match(preferences, /"مخطط يومي لطلبات الحجز":"Daily booking request chart"/);
  assert.match(preferences, /"مخطط يومي لطلبات الحجز":"Graphique quotidien des demandes de réservation"/);
  assert.match(preferences, /Website booking-request reports for the selected period/);
  assert.match(preferences, /Rapports des demandes de rendez-vous du site/);
});

test("admin JavaScript URLs use a new cache-busting release tag", () => {
  assert.ok(admin.includes("admin-prototype.js?v=20261201-nova-final-reports-1"));
  assert.ok(admin.includes("admin-preferences.js?v=20261201-nova-final-reports-1"));
  assert.ok(admin.includes("admin-setup.js?v=20261201-nova-final-reports-1"));
});

test("the removed appointment disclaimer is absent from public form and translations", () => {
  const all = contact + "\n" + siteScript;
  assert.doesNotMatch(all, /هذا الطلب لا يؤكد الحجز/);
  assert.doesNotMatch(all, /This request does not confirm an appointment/);
  assert.doesNotMatch(all, /Cette demande ne confirme pas un rendez-vous/);
  assert.doesNotMatch(all, /formNote/);
});

console.log(`\n${passed} admin reporting checks passed.`);
