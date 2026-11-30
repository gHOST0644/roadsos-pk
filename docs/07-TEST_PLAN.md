# Test plan

## 1. Strategy

Testing is manual-first for the static MVP, with small deterministic checks for pure helpers. AI responses are validated through schema and normalization tests plus a golden-set evaluation.

| Level | Scope | Method |
|---|---|---|
| Unit | Helpers and pure calculations | Browser console or small JS harness |
| Integration | UI → storage → database mirror | Manual browser flows |
| System | All nine modules together | Smoke script |
| AI | Prompt/schema/validation | Mock responses + live golden set |
| Security | Escaping, URL allowlist, key handling | Manual negative tests |
| Deployment | HTTPS, headers, live app | Browser/curl checks |
| Regression | Previously fixed bugs | Checklist below |

## 2. Test environment

- Browser: Chrome/Edge/Firefox desktop + one mobile browser.
- Server: `python -m http.server 8765` or deployed Netlify URL.
- Reset state: clear site data before each clean run.
- AI testing: mock `fetch` for deterministic cases; live key only for final verification.

## 3. Test cases

| ID | Case | Steps | Expected result |
|---|---|---|---|
| TC-01 | Demo fill | Click demo → Find Help | Accident scenario filled; emergency language and tow shown |
| TC-02 | Issue calculation | Select heat + Emergency → submit | Severity 7, priority 84, tow action, ride recommended |
| TC-03 | City fallback | Inject invalid city → submit | `Other city` used; no crash |
| TC-04 | WhatsApp link | Submit with phone `0300-1234567` | Link points to `wa.me/923001234567` with encoded summary |
| TC-05 | Service ranking | Request flat tire in Lahore | Tire service appears first |
| TC-06 | Ride ticket | Request ride from a repair | Ride id equals linked repair id |
| TC-07 | Status update | Change request status → reload | Status persists |
| TC-08 | Delete/clear | Delete one then clear all | Requests list empties and DB counts update |
| TC-09 | Custom service | Add service in Karachi → switch city → switch back | Service persists |
| TC-10 | Helpline | Add line → call → delete | Link safe; line removed |
| TC-11 | Profile propagation | Save city Peshawar → open Estimates/Gemini | Defaults show Peshawar |
| TC-12 | Backup export | Export JSON | Contains app, version, exportedAt and four collections |
| TC-13 | Backup import | Clear → import previous file | Counts and records restored |
| TC-14 | DB hydration | Seed IndexedDB → clear localStorage → reload tab | localStorage restored from DB |
| TC-15 | Gemini no key | Submit AI form without key | Clear fallback message; app still usable |
| TC-16 | Gemini mock success | Mock valid JSON | Report rendered with clamped values |
| TC-17 | Gemini bad JSON | Mock malformed text | Friendly error, no broken DOM |
| TC-18 | Gemini finishReason | Mock `MAX_TOKENS` | Error shown; retry allowed |
| TC-19 | Gemini photo size | Upload >10 MB | Size error before fetch |
| TC-20 | Gemini save | Save report | Request created with `source: 'Gemini <model>'` |
| TC-21 | XSS attempt | Enter `<img src=x onerror=...>` in name/detail | Rendered as text, no script execution |
| TC-22 | Unsafe URL | Inject `javascript:` into a link field | Link becomes `#` |
| TC-23 | Offline | Disable network → use Help/Estimates/DB | Modules work; Gemini shows network error |
| TC-24 | Reload persistence | Create records → hard reload | All records still present |
| TC-25 | Deployment headers | Check live URL | HTTPS and security headers present |

## 4. Regression suite for known fixes

These bugs were found and fixed during development; recheck them every release:

1. Ride ticket must use the id returned by `addRequest`, not `uid()` again.
2. Database hydration must not deadlock while serializing writes.
3. Gemini JSON fences, null, booleans and non-`STOP` finish reasons must be handled.
4. Profile city must propagate to Gemini defaults.
5. `geoLink` must reset when no map link is provided.
6. `safeUrl()` must allow only `http(s)` and `tel`.
7. Dynamic HTML must pass through `esc()`.

## 5. AI golden-set evaluation

Minimum 50 cases covering:

- all seven `ISSUES` categories,
- accident with smoke/broken glass/fluid leak,
- low-light and blurry photos,
- Urdu and English descriptions,
- motorway and city locations,
- ambiguous symptoms requiring a follow-up question.

Record classification accuracy, severity error, schema validity, resource precision/recall and latency. See [AI spec](04-AI_SPEC.md).

## 6. Definition of done

A feature is done when:

- requirements and traceability matrix are updated;
- test cases pass on desktop and mobile;
- no console errors appear;
- persistence survives reload;
- security negative tests pass;
- `CHANGELOG.md` records the change;
- deployment is verified if frontend files changed.
