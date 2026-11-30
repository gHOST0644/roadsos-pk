# ADR-0001: Static, local-first single-page app

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

The product needed to be built and deployed quickly, explained easily and usable without infrastructure.

## Decision

Build a static single-page app using plain HTML, CSS and JavaScript. Keep deterministic domain logic in the client and persist records locally.

## Consequences

### Positive

- Zero build step and instant deployment.
- Works offline for core modules.
- Easy to explain in a presentation.
- No server cost or backend dependency.

### Negative

- No shared records, accounts or real dispatch.
- Key cannot be hidden in the current Gemini flow.
- Provider data and pricing are not authoritative.

## Alternatives considered

- React/Vite SPA: rejected for speed and simplicity.
- Full-stack marketplace: rejected for the MVP; documented as a future phase.
