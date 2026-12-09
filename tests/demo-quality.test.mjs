import fs from "node:fs";
import assert from "node:assert/strict";
const read = (file) => fs.readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const pages = ["index.html", "services.html", "team.html", "studio.html", "contact.html"];
for (const page of pages) {
  const html = read(page);
  assert.match(html, /name="robots" content="noindex,nofollow"/, `${page} should be noindex during demo`);
  assert.match(html, /class="demo-chip"/, `${page} should identify the demo state`);
  assert.match(html, /property="og:image"/, `${page} should include a social preview image`);
}
const contact = read("contact.html");
assert.match(contact, /location-preview/, "contact page should use a non-misleading location placeholder");
assert.doesNotMatch(contact, /36\.7456417|Martyrs|مقام الشهيد/, "demo should not imply a false clinic address");
assert.match(contact, /formPrivacyNote/, "form should warn against entering sensitive medical details");
const services = read("services.html");
assert.match(services, /services-faq/, "treatments page should include the patient FAQ");
const script = read("script.js");
for (const key of ["faq1Q", "faq4A", "mapPreviewAlt", "serviceConsultLink", "chooseLanguage", "openMenu"]) assert.match(script, new RegExp(`\\b${key}\\s*:`), `translation key ${key} should exist`);
const translationKeys = new Set();
for (const page of pages) {
  const html = read(page);
  for (const match of html.matchAll(/data-i18n(?:-placeholder|-aria-label)?="([^"]+)"/g)) translationKeys.add(match[1]);
  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    assert.match(match[0], /\balt="/ , `${page} images should have alt text`);
    assert.match(match[0], /\bwidth="[0-9]+"/ , `${page} images should reserve width`);
    assert.match(match[0], /\bheight="[0-9]+"/ , `${page} images should reserve height`);
  }
}
for (const key of translationKeys) {
  const count = (script.match(new RegExp(`\\b${key}\\s*:`, "g")) || []).length;
  assert.ok(count >= 3, `translation key ${key} should exist in Arabic, French, and English`);
}
console.log(`ok   demo preview cues, location integrity, form guidance, FAQ, image geometry, and ${translationKeys.size} localized UI keys`);
