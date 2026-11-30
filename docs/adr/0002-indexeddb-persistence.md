# ADR-0002: IndexedDB with localStorage fallback

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

Records must survive reload without a backend. Browser localStorage is simple but limited and fragile; IndexedDB is more robust but can be blocked by some browser modes.

## Decision

Use IndexedDB as the primary durable store and localStorage as both the working state and fallback. `database.js` encapsulates all database operations.

## Consequences

### Positive

- Persistent request/service/helpline/profile history.
- Export/import backup support.
- Graceful behavior in restricted browsers.
- Clear separation from UI logic.

### Negative

- Data is per-device and can be cleared by the user.
- No cross-device sync or shared dispatch state.
- Migration logic must be tested carefully.

## Alternatives considered

- localStorage only: rejected due to limited robustness.
- Remote database: rejected for the current static MVP.
