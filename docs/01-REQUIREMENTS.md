# Software requirements specification

## 1. Purpose

Define the scope and acceptance criteria for RoadSOS PK, a static-first roadside assistance app for Pakistan. This document follows an SRS-style structure: scope, stakeholders, functional requirements, non-functional requirements, constraints and acceptance criteria.

## 2. Scope

### In scope

- Roadside issue selection and emergency-first guidance.
- Location, driver identity and urgency capture.
- Offline fixed-rate estimates and service suggestions.
- Drop/Pick ride fare estimate and ride request generation.
- Persistent local request, service, helpline and profile records.
- Helpline directory with add/delete/edit capability.
- Database view with refresh, backup export, import and clear.
- Optional Gemini text/photo analysis with strict JSON output.
- Static deployment to Netlify or Vercel.

### Out of scope

- Real dispatch, provider apps, payments, accounts and live GPS tracking.
- Shared multi-user backend and real-time availability.
- Verified provider identities and live pricing.
- Automated emergency calling.

## 3. Stakeholders

| Stakeholder | Need |
|---|---|
| Stranded driver | Fast, clear help without signup |
| Driver in accident | Safety steps, emergency contacts, tow guidance |
| Service provider | Clear request summary via WhatsApp |
| Product owner | Deployable demo, explainable product story |
| Reviewer | Verifiable requirements, tests and architecture |

## 4. Functional requirements

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-01 | User can select an issue, urgency, city, place, name and phone. | Submitting the form produces a prioritized request with summary and nearest services. |
| FR-02 | System shows severity, ETA, priority and estimated cost from a fixed rate card. | Values match `ISSUES`, `URGENCY_MULT`, `priorityOf()` and `etaOf()`. |
| FR-03 | System recommends nearby services. | Results are ranked with the preferred service type first; emergency cases include tow. |
| FR-04 | User can open WhatsApp with a prefilled request summary. | Link uses `wa.me`, normalized PK number and encoded text. |
| FR-05 | User can request a Drop/Pick ride with vehicle type and fare estimate. | Ride request is saved with a linked ticket id. |
| FR-06 | Estimates tab shows repair cost and ride fare by city. | Values match `ISSUES`, `FARES`, `BASE` and vehicle multipliers. |
| FR-07 | Requests tab lists, filters, updates, deletes and clears requests. | Status changes persist after reload. |
| FR-08 | Helplines tab lists, adds and deletes contacts. | Custom lines persist and can be called/opened safely. |
| FR-09 | Profile tab saves name, phone and city. | City propagates to Help, Estimates, Rides and Gemini defaults. |
| FR-10 | Database tab shows counts and all stored records. | Refresh reflects the latest writes; backend type is shown. |
| FR-11 | User can export and import a JSON backup. | Import restores collections and export includes app/version/exportedAt. |
| FR-12 | Gemini tab can analyze text and optional photo. | Response is validated JSON; errors show clear fallback messages. |
| FR-13 | Gemini result can be copied or saved as a request. | Saved record is tagged with `source: 'Gemini <model>'`. |
| FR-14 | App can deploy as a static site. | `index.html` and `database.js` load with security headers configured. |

## 5. Non-functional requirements

| ID | Requirement | Target |
|---|---|---|
| NFR-01 | Offline usability | Core modules work with no network and no API key. |
| NFR-02 | Persistence | Records survive reload via IndexedDB; localStorage fallback if unavailable. |
| NFR-03 | Performance | Initial render under 1 second on a normal desktop connection; no framework dependency. |
| NFR-04 | Compatibility | Modern Chrome, Edge, Firefox and mobile browsers with ES2017+ support. |
| NFR-05 | Security | Escaped dynamic HTML, URL allowlist, no API key committed to source. |
| NFR-06 | Privacy | All records remain on the user's device; no analytics or telemetry. |
| NFR-07 | Accessibility | Semantic buttons/forms, labels, aria-hidden decorative icons and keyboard navigation. |
| NFR-08 | Maintainability | Separated concerns: UI/logic in `index.html`, persistence in `database.js`. |
| NFR-09 | Graceful degradation | Gemini timeout/error never blocks offline modules. |
| NFR-10 | Deployability | Zero build step; Netlify and Vercel configs included. |

## 6. Constraints

- Static frontend only; no server runtime in the current release.
- Gemini key entered in-browser is not secret from the browser or network client.
- Provider phone numbers and helplines are sample data.
- Estimates are deterministic lookups, not market prices.
- Browser storage is per-device and can be cleared by the user.

## 7. Assumptions

- User has a modern browser and can allow local storage.
- User understands that AI output is advisory and must be confirmed.
- Deployment host serves files over HTTPS.
- Photos uploaded to Gemini are chosen knowingly by the user.

## 8. Acceptance criteria for release

A release is accepted when:

1. all FR-01 to FR-14 pass manual smoke testing;
2. persistence passes across reload and backup/import;
3. Gemini success and failure paths behave correctly;
4. no console errors appear in supported browsers;
5. security headers are present on the deployed site;
6. `CHANGELOG.md` and the traceability matrix are updated.
