# Traceability matrix

Maps requirements to implementation modules, tests and documents.

| Requirement | Implementation | Tests | Design docs |
|---|---|---|---|
| FR-01 Ask for Help form | `index.html` module 1, `form`, `demoBtn` | TC-01, TC-02, TC-03, TC-23 | [UX](05-UX_FLOWS.md), [Architecture](02-ARCHITECTURE.md) |
| FR-02 Offline calculation | `ISSUES`, `URGENCY_MULT`, `priorityOf`, `etaOf` | TC-02, TC-23 | [Data model](03-DATA_MODEL.md) |
| FR-03 Nearby services | `CITIES`, `PREFERRED`, `renderServices` | TC-05 | [UX](05-UX_FLOWS.md) |
| FR-04 WhatsApp summary | `waNumber`, `waLink`, `summary` | TC-04, TC-21 | [UX](05-UX_FLOWS.md) |
| FR-05 Ride request | module 3, `addRequest`, linked `rideId` | TC-06, TC-25 | [Data model](03-DATA_MODEL.md) |
| FR-06 Estimates | module 4, `FARES`, `BASE`, `VEHICLES` | TC-11 | [Data model](03-DATA_MODEL.md) |
| FR-07 Requests CRUD | module 5, `getRequests`, `updateRequest` | TC-07, TC-08 | [UX](05-UX_FLOWS.md) |
| FR-08 Helplines CRUD | module 6, `roadsos_lines` | TC-10 | [UX](05-UX_FLOWS.md) |
| FR-09 Profile | module 7, `roadsos_profile` | TC-11 | [Data model](03-DATA_MODEL.md) |
| FR-10 Database view | module 8, `renderDatabase` | TC-08, TC-14 | [Data model](03-DATA_MODEL.md) |
| FR-11 Export/import | `exportAll`, `importAll` | TC-12, TC-13 | [Data model](03-DATA_MODEL.md) |
| FR-12 Gemini analysis | module 9, `GEMINI_SYSTEM`, `GEMINI_SCHEMA` | TC-15–TC-20 | [AI spec](04-AI_SPEC.md) |
| FR-13 Save Gemini result | `gemResult`, `addRequest` | TC-20 | [Data model](03-DATA_MODEL.md) |
| FR-14 Static deployment | `netlify.toml`, `vercel.json` | TC-25 | [Deployment](08-DEPLOYMENT.md) |
| NFR-01 Offline | no network dependency in core flow | TC-23 | [Architecture](02-ARCHITECTURE.md) |
| NFR-02 Persistence | IndexedDB + fallback | TC-07, TC-12–TC-14 | [Data model](03-DATA_MODEL.md) |
| NFR-05 Security | `esc`, `safeUrl`, headers | TC-21, TC-22, TC-25 | [Security](09-SECURITY.md) |
| NFR-07 Accessibility | native controls, labels, aria-hidden | manual review | [UX](05-UX_FLOWS.md) |
| NFR-09 Graceful degradation | Gemini error handling | TC-15, TC-17–TC-19 | [AI spec](04-AI_SPEC.md) |
| Planned AI-first | resource spec + backend proxy | AI golden set | [AI spec](04-AI_SPEC.md), [API](06-API_CONTRACT.md) |
| Planned business | segments, revenue, GTM | pilot KPIs | [Business model](11-BUSINESS_MODEL.md), [Roadmap](10-ROADMAP.md) |

## Change rule

When a requirement changes, update this matrix in the same commit as the code change.
