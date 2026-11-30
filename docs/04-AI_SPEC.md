# AI specification

## 1. Purpose

Define how AI is used today and how it becomes the core of the product in the next stage.

**Current state:** Gemini is optional. It generates a triage report; the app works without it.

**Target state:** AI understands the incident, builds a resource spec, ranks help, drafts dispatch communication and learns from outcomes.

## 2. Current Gemini integration

### Model

- Default: `gemini-2.5-flash`
- Legacy option: `gemini-1.5-flash`
- Endpoint: `https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`
- Header: `x-goog-api-key`
- Timeout: 30 seconds
- Generation config: `temperature: 0.2`, `responseMimeType: application/json`, `responseSchema`

### Input

- Issue hint from the selected `ISSUES` entry.
- Urgency (`Normal`, `Urgent`, `Emergency`).
- Location text and safe city.
- Optional inline image, max 10 MB.

### System prompt intent

1. Identify likely issue.
2. Rate severity 1–10.
3. Estimate repair time in minutes.
4. Estimate PKR cost.
5. Recommend Drop/Pick for emergencies.
6. Produce a dispatch summary under 50 words.
7. Return only the required JSON object.

### Output schema

```json
{
  "type": "OBJECT",
  "properties": {
    "issue_type": { "type": "STRING" },
    "severity": { "type": "INTEGER", "description": "1 to 10" },
    "repair_time_minutes": { "type": "INTEGER" },
    "estimated_cost_pkr": { "type": "STRING" },
    "drop_pick_recommended": { "type": "BOOLEAN" },
    "dispatch_summary": { "type": "STRING", "description": "Under 50 words" }
  },
  "required": [
    "issue_type", "severity", "repair_time_minutes",
    "estimated_cost_pkr", "drop_pick_recommended", "dispatch_summary"
  ]
}
```

## 3. Validation rules

Every field is normalized before rendering:

- `issue_type` falls back to the selected issue name.
- `severity` is clamped to 1–10 and defaults to 5.
- `repair_time_minutes` is non-negative and defaults to the issue time.
- `estimated_cost_pkr` falls back to the static cost string.
- `drop_pick_recommended` accepts booleans or string/numeric truthy values.
- `dispatch_summary` falls back to a safe generic message.

Response handling strips JSON fences, rejects arrays/null/non-objects and checks `finishReason`.

## 4. Guardrails

- Emergency rules come from static code, not AI: accident → emergency services, police, tow, hazard steps.
- AI never auto-dispatches; the driver confirms and sends.
- No key is committed to source. The current browser-side key is session-only but not secret from the client.
- Photo size is limited to 10 MB.
- Errors show plain-language fallback messages; other modules remain usable.

## 5. Planned AI-first extension

### 5.1 Resource Requirement Spec

Extend the output with:

```json
{
  "incident_type": "accident",
  "detected_signals": ["airbag deployed", "fluid leak"],
  "source": ["victim description", "photo"],
  "required_tools": [
    { "item": "fire extinguisher", "reason": "smoke detected", "confidence": 0.82 }
  ],
  "required_personnel": ["ambulance", "police", "tow operator"],
  "safety_steps": ["Do not move an injured person"],
  "evidence_to_collect": ["photos", "police report", "insurance form"],
  "estimated_on_site_time": 25
}
```

### 5.2 Provenance badges

Every suggestion should show its origin:

- 📝 victim described,
- 📷 extracted from photo,
- 🧭 standard safety rule.

### 5.3 AI core loop

```text
Text / voice / photo
→ multimodal understanding
→ incident + resource spec
→ confidence + follow-up question
→ provider ranking
→ dispatch draft
→ user confirmation
→ outcome capture
→ evaluation data
```

### 5.4 New capabilities

- Urdu/English voice intake.
- Photo diagnosis with confidence and follow-ups.
- AI-ranked providers with reasons.
- Dynamic cost/ETA learned from completed jobs.
- Price anomaly detection.
- Follow-up chat for delays and safety advice.
- Insurance/claims report generation.
- Aggregated provider insights.

## 6. Backend proxy requirement

Before public launch, move the key to a backend:

```text
Browser → Backend API → Gemini API
```

The backend should own key rotation, rate limits, user quotas, prompt templates, schema validation, logging and abuse detection. See [ADR-0004](adr/0004-backend-proxy-before-public-ai.md).

## 7. Evaluation plan

Maintain a golden set of at least 50 cases across issue types, lighting conditions, urban/motorway locations and Urdu/English descriptions.

Metrics:

- issue classification accuracy,
- severity mean absolute error,
- resource checklist precision/recall,
- schema validity rate,
- median latency,
- fallback rate,
- user edit rate (items added/removed),
- dispatch completion rate.

Any prompt/schema change must be evaluated against the golden set before release.
