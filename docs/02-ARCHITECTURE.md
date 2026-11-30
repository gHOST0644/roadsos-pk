# Architecture

## 1. Architectural style

RoadSOS PK uses a **static, local-first, component-in-one-page architecture**. The browser owns the UI and business rules, the browser database owns persistence, and Gemini is an optional external reasoning service.

## 2. Context view

```text
                  ┌──────────────────────┐
                  │      Driver          │
                  │  phone / browser     │
                  └──────────┬───────────┘
                             │ uses
                             v
┌───────────────────────────────────────────────────────────┐
│ RoadSOS PK static app (index.html + database.js)          │
│ Offline rate card · request flow · rides · DB · AI tab     │
└───────┬───────────────────────────────┬───────────────────┘
        │ persists                      │ optional analysis
        v                               v
┌───────────────────┐          ┌──────────────────────────┐
│ Browser storage   │          │ Gemini API               │
│ IndexedDB / LS    │          │ text + image, JSON mode  │
└───────────────────┘          └──────────────────────────┘
        │ deployed                      │ hosted by
        v                               v
┌───────────────────┐          ┌──────────────────────────┐
│ Netlify / Vercel  │          │ GitHub repository         │
│ HTTPS + headers   │          │ source + docs + deck      │
└───────────────────┘          └──────────────────────────┘
```

## 3. Container view

| Container | Technology | Responsibility |
|---|---|---|
| Static app | HTML, CSS, vanilla JavaScript | All nine modules, validation, rendering, rate card, Gemini client |
| Persistence wrapper | `database.js` | IndexedDB access, localStorage fallback, migration, export/import |
| Browser storage | IndexedDB `roadsos_pk_db` + localStorage keys | Durable user records |
| Gemini API | `gemini-2.5-flash` / `gemini-1.5-flash` | Optional multi-modal triage report |
| Static host | Netlify/Vercel | HTTPS delivery and security headers |

## 4. Component view inside `index.html`

| Component | Examples | Responsibility |
|---|---|---|
| Data constants | `ISSUES`, `CITIES`, `FARES`, `BASE`, `VEHICLES`, `PREFERRED` | Deterministic domain data |
| Utilities | `esc`, `safeUrl`, `waNumber`, `safeCity`, `uid`, `fmtTime` | Sanitization, formatting, IDs |
| Store helpers | `read`, `write`, `getRequests`, `addRequest`, `updateRequest` | localStorage writes mirrored to DB |
| Navigation | tab buttons | Render module, sync defaults from Help to Gemini |
| Help module | `form`, `demoBtn` | Build summary, rank services, create request |
| Rides module | ride form | Estimate fare, save linked ride ticket |
| Records modules | requests, services, lines, profile, database | CRUD and backup |
| Gemini module | `gemForm`, schema, parser | Call API, validate output, save result |

## 5. Runtime flows

### 5.1 Offline help request

```text
Select issue/urgency → enter location → submit
→ sanitize city → calculate priority/ETA/cost
→ rank services by preferred type
→ render WhatsApp links → save request to localStorage
→ enqueue IndexedDB mirror via database.js
```

### 5.2 Persistence write

```text
write(key, value)
→ localStorage.setItem(key, JSON.stringify(value))
→ RoadSOSDB.replaceCollection(key, value)
→ delete old rows for collection → put new rows
→ refresh Database tab if active
```

### 5.3 Gemini analysis

```text
User enters key (optional) → submits text/photo
→ validate key and photo size → build parts
→ POST generateContent with x-goog-api-key
→ enforce 30s timeout → parse JSON
→ validate/clamp every field → render report
→ optional save into requests with Gemini source tag
```

## 6. Deployment view

- Files published from repository root.
- No build command.
- `netlify.toml` and `vercel.json` define security headers.
- HTTPS is enforced by the host.
- GitHub is the source of truth; Netlify publishes static artifacts.

## 7. Quality attributes

| Attribute | Approach |
|---|---|
| Reliability | Core flow has no network dependency; Gemini failures are isolated. |
| Maintainability | Two files, named constants, small helper functions, documented contracts. |
| Portability | Plain static files run from file system or any static server. |
| Security | Output escaping, URL allowlist, no committed key, HTTPS headers. |
| Testability | Deterministic rate card and pure helper functions enable scripted checks. |
| Extensibility | API contract and ADRs define a clean path to backend/AI marketplace. |

## 8. Future architecture direction

For production AI dispatch, insert a backend between browser and Gemini:

```text
Browser → Backend API → Gemini / provider search / payments → Browser
```

Reasons: protect the API key, verify providers, enforce quotas, store shared state, evaluate AI quality and prevent client-side tampering. See [ADR-0004](adr/0004-backend-proxy-before-public-ai.md) and [API contract](06-API_CONTRACT.md).
