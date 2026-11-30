# ADR-0004: Backend proxy before public AI launch

- **Status:** Accepted for next phase
- **Date:** 2026-11-30

## Context

The current Gemini integration sends requests directly from the browser using a key entered on-page. This is acceptable for a local demo but unsafe for public traffic: the key is visible to the client, quotas cannot be enforced reliably and abuse is hard to detect.

## Decision

Before public AI launch, insert a backend proxy between the browser and Gemini. The backend owns the API key, prompt templates, response schema, rate limits, audit logging and user quotas.

## Consequences

### Positive

- API key remains server-side.
- Per-user and per-fleet quotas are enforceable.
- AI prompts and schemas can be versioned centrally.
- Provider ranking and outcome data can be logged for evaluation.
- Abuse detection and key rotation become possible.

### Negative

- Requires hosting and operational responsibility.
- Adds latency and deployment complexity.
- Requires authentication and monitoring.

## Alternatives considered

- Keep browser-side key: rejected for public use.
- Use a free shared key: rejected due to abuse and quota risk.
- No AI in public app: rejected because AI is the product differentiator.

## Implementation notes

Define endpoints in [API contract](../06-API_CONTRACT.md). Start with `/triage`, `/providers/search`, `/requests` and `/feedback`.
