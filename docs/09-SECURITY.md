# Security and privacy

## 1. Threat model summary

| Threat | Current control | Planned control |
|---|---|---|
| XSS from user input | `esc()` on dynamic HTML | Framework-level auto-escaping / CSP hardening |
| Malicious links | `safeUrl()` allows only `http(s)` and `tel` | URL allowlist + server validation |
| API key exposure | No committed key; entered per session | Backend proxy, secret manager, rotation |
| Photo oversize/abuse | 10 MB client check, MIME passed to API | Server scan, virus check, retention policy |
| Local data theft | Device-local storage only | Account auth, encryption at rest |
| Provider impersonation | Demo data, clearly marked | CNIC/business verification, admin approval |
| Price manipulation | Fixed client rate card | Server-side pricing and quote signatures |
| AI manipulation | Schema, prompt, validation | Server prompt templates, abuse detection, audit logs |
| Data loss | Export/import backup | Server backup and disaster recovery |

## 2. Input handling

- User strings are escaped before insertion into HTML.
- City values must exist in `CITIES`; otherwise `Other city`.
- Phone numbers are normalized to digits for WhatsApp links.
- `geoLink` is reset when no location link exists.
- Gemini output is parsed, type-checked and clamped before rendering.

## 3. API key handling

Current:

```javascript
const GEMINI_API_KEY = '';
```

- Empty by default.
- Users may paste a key into the Gemini tab.
- Non-hardcoded keys are cleared from the input after submission.
- The key still travels from browser to Google, so it is **not secret from the client**.

Required before public launch:

- backend proxy endpoint,
- secret stored in environment/secret manager,
- per-user rate limits,
- key rotation,
- server-side logging without keys.

See [ADR-0004](adr/0004-backend-proxy-before-public-ai.md).

## 4. Content security

Configured headers:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` limiting camera/microphone/geolocation

A strict CSP can be added after removing inline scripts or replacing them with hashed/nonce-based scripts.

## 5. Privacy

- No account, no server database, no analytics.
- Records stay in browser storage.
- Users can export or clear all data.
- Photos are sent only when the user submits the Gemini form with an image.
- Avoid collecting CNIC, payment card or precise home address fields in the MVP.

## 6. Incident response

If a security issue is found:

1. Remove or disable the affected path.
2. Rotate any exposed API key.
3. Add a regression test case.
4. Update this document and `CHANGELOG.md`.
5. Redeploy and verify.
6. Notify affected users if real data was exposed.

## 7. Production prerequisites

- Verified provider identities.
- Backend key proxy and auth.
- Rate limiting and abuse monitoring.
- Server-side validation of all AI outputs.
- Terms of service and privacy policy.
- Replacement of all demo contacts.
