# API contract (planned)

## 1. Status

This contract is **planned** for the production/backend stage. The current MVP makes no backend calls.

## 2. General

- Base URL: `https://api.roadsos.pk/v1`
- Transport: HTTPS only
- Auth: `Authorization: Bearer <driver_or_fleet_token>`
- Content type: `application/json`
- Idempotency: `Idempotency-Key` required for POST that creates requests
- Versioning: URI prefix `/v1`

## 3. Error model

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "City is required.",
    "field": "city",
    "requestId": "req_123",
    "retryable": false
  }
}
```

| HTTP | Code | Meaning |
|---|---|---|
| 400 | VALIDATION_ERROR | Invalid or missing field |
| 401 | UNAUTHENTICATED | Missing/invalid token |
| 403 | FORBIDDEN | Not allowed for this account |
| 404 | NOT_FOUND | Resource missing |
| 409 | CONFLICT | Duplicate or stale state |
| 429 | RATE_LIMITED | Quota exceeded |
| 500 | INTERNAL_ERROR | Server failure |
| 503 | PROVIDER_UNAVAILABLE | AI/provider dependency down |

## 4. Endpoints

### POST /triage

Analyze text/photo and return structured incident spec.

```json
{
  "issueHint": "accident",
  "urgency": "Emergency",
  "city": "Lahore",
  "place": "M-2 near Lahore",
  "language": "ur",
  "photo": { "mimeType": "image/jpeg", "base64": "..." }
}
```

Response:

```json
{
  "incidentType": "accident",
  "severity": 9,
  "confidence": 0.87,
  "detectedSignals": ["fluid leak", "deformed bumper"],
  "requiredTools": [
    { "item": "fire extinguisher", "reason": "smoke detected", "confidence": 0.82 }
  ],
  "requiredPersonnel": ["ambulance", "police", "tow operator"],
  "safetySteps": ["Do not move an injured person"],
  "followUpQuestion": null,
  "dispatchSummary": "Collision on M-2 near Lahore..."
}
```

### POST /providers/search

Rank providers for the confirmed resource spec.

```json
{
  "city": "Lahore",
  "lat": 31.5204,
  "lng": 74.3587,
  "requiredTools": ["flatbed tow", "fire extinguisher"],
  "urgency": "Emergency"
}
```

Response:

```json
{
  "matches": [
    {
      "providerId": "prv_42",
      "name": "Model Town Tow & Tire",
      "distanceKm": 4.2,
      "etaMinutes": 18,
      "rating": 4.7,
      "reason": "Only nearby provider with flatbed tow",
      "priceRangePkr": "3000 - 5000"
    }
  ]
}
```

### POST /requests

Create a dispatch request.

```json
{
  "triageId": "tri_123",
  "providerId": "prv_42",
  "driver": { "name": "Ahmed", "phone": "03001234567" },
  "location": { "city": "Lahore", "place": "M-2 near Lahore", "lat": 31.5204, "lng": 74.3587 },
  "confirmedTools": ["flatbed tow", "fire extinguisher"]
}
```

Response: `201` with `requestId`, `status: "Requested"` and `whatsappUrl`.

### GET /requests/{id}

Return request, status timeline and provider details.

### PATCH /requests/{id}/status

Body: `{ "status": "Accepted" }`. Allowed values follow the `STATUS` lifecycle.

### POST /requests/{id}/chat

AI follow-up assistant.

```json
{ "message": "The mechanic is 20 minutes late. What should I do?" }
```

Response includes safety guidance and optional escalation.

### POST /reports/insurance

Generate a claim-ready incident report from the request and photos.

### POST /feedback

Capture outcome and rating for evaluation.

```json
{
  "requestId": "req_123",
  "actualCostPkr": 4200,
  "actualMinutes": 35,
  "rating": 5,
  "resolved": true,
  "notes": "Tow arrived in 25 minutes."
}
```

## 5. Rate limits

| Client | Limit |
|---|---|
| Anonymous demo | 5 triage requests/hour |
| Driver account | 30 triage requests/day |
| Fleet account | Configurable per seat |
| Provider account | 200 status updates/hour |

## 6. Security requirements

- Key never exposed to browser.
- Uploaded photos scanned for size/type and stored with short retention.
- PII encrypted at rest and access-logged.
- All AI output validated against the schema before use.
- Provider ranking decisions logged for audit.
