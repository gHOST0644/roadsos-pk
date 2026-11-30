# ADR-0003: Gemini as optional additive intelligence

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

AI was requested, but the product must still work for users without an API key or network connection.

## Decision

Implement Gemini as an optional module. The offline rate card, request flow and database remain the reliable core. AI output is validated and can be saved with a source tag.

## Consequences

### Positive

- Users without keys are not blocked.
- AI failures do not break the app.
- The app remains explainable as a simple app with optional AI.

### Negative

- AI is not yet central to the product loop.
- Browser-side key entry is not secure for public launch.
- AI behavior depends on external model availability.

## Alternatives considered

- AI-first app requiring a key: rejected due to reliability and onboarding friction.
- Fake/local AI: rejected because it would be misleading.
