# NOVA Dental Studio — Project Notes (Demo Build)

## Current project scope
- Public Arabic/French/English website: home, treatments, team approach, studio, and contact.
- Appointment-request form sends an initial request to the Cloudflare Worker API and stores it in D1 when the deployment is configured. A request is not an appointment confirmation.
- Single-manager admin experience for reviewing appointment requests, updating their status, and following up manually.
- Responsive layouts, language switching, keyboard-visible focus styles, reduced-motion handling, and public-page SEO metadata.

## Demo-specific presentation decisions
- Public pages carry `noindex,nofollow` during the demo. Remove this directive before an approved production launch and review the sitemap/robots behavior.
- Generic clinic photographs are clearly marked as reference visuals, not verified NOVA clinic photography.
- No real staff names, professional credentials, address, phone number, or opening hours are invented. Those fields remain explicitly pending approval.
- The map is a visual placeholder only; no false coordinates or third-party map pin are shown.
- The service FAQ explains the request flow and reinforces that treatment suitability requires clinical assessment.

## Still required before a real clinic launch
1. Approved clinic name, legal/business details, address, phone/WhatsApp, email, and opening hours.
2. Real team profiles, specialties, credentials, and approved portraits.
3. Original clinic photography and exact map coordinates.
4. Reviewed privacy notice and data-retention policy for appointment requests.
5. Live verification of Cloudflare Worker, D1 binding, secrets, admin sign-in, and request follow-up.
6. Accessibility, performance, and cross-browser checks on a real preview deployment.

## Validation
- `npm test` covers public request flow, admin authorization and statuses, report exports, translations, and SEO routes.
- Unit/workflow tests do not replace browser testing or a live Cloudflare/D1 check.
