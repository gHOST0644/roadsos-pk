# Roadmap

## 1. Vision

Turn a static roadside-help demo into a trusted AI-assisted dispatch product for Pakistani drivers, fleets and insurers.

## 2. Phase 0 — shipped MVP

Delivered:

- nine modules,
- offline rate card,
- request/ride records,
- IndexedDB + localStorage fallback,
- export/import,
- optional Gemini analysis,
- Netlify/Vercel configs,
- GitHub repository,
- 13-slide presentation,
- engineering documentation.

Success: the app is explainable, deployable and usable without AI.

## 3. Phase 1 — one-corridor pilot (0–3 months)

Goals:

- onboard 20–30 verified providers in one city or motorway corridor,
- replace demo contacts with real verified numbers,
- run manual dispatch with WhatsApp,
- collect structured outcomes.

Milestones:

- provider verification template,
- WhatsApp-first dispatch flow,
- daily operations sheet,
- baseline metrics.

KPIs:

- match rate,
- time to first call,
- completion rate,
- repeat usage,
- provider no-show rate.

## 4. Phase 2 — AI core (3–6 months)

Goals:

- move Gemini key behind backend,
- add voice/photo intake,
- add Resource Requirement Spec,
- add provider ranking with reasons,
- add follow-up chat.

Milestones:

- backend API v1,
- golden-set evaluation,
- admin verification panel,
- provider status dashboard,
- payments via Easypaisa/JazzCash/card.

KPIs:

- schema validity rate,
- resource checklist precision,
- median triage latency,
- dispatch completion rate,
- user edit rate.

## 5. Phase 3 — city launch (6–12 months)

Goals:

- one full city with live availability,
- fleet subscriptions,
- ratings and SLA,
- insurer/bank pilot.

Milestones:

- provider mobile dashboard,
- driver subscription,
- fleet dashboard,
- claim report export,
- support playbook.

KPIs:

- monthly active drivers,
- provider utilization,
- revenue per resolved job,
- CAC and LTV,
- NPS.

## 6. Phase 4 — scale (12+ months)

Goals:

- multiple cities,
- motorway corridor partnerships,
- white-label products,
- predictive pricing and demand forecasting,
- aggregate provider analytics.

## 7. Dependencies

- Verified provider supply is the main constraint, not code.
- AI quality depends on outcome data from completed jobs.
- Payments and trust require backend and compliance work.
- Public AI traffic requires secret management and rate limits.

## 8. Risk register

| Risk | Impact | Mitigation |
|---|---|---|
| Demo numbers used in real emergency | High | Replace and verify before launch |
| AI gives unsafe advice | High | Static emergency rules above AI; user confirmation |
| API key abuse | High | Backend proxy and quotas |
| Provider no-shows | High | Ratings, SLA, blacklist, backup providers |
| Fixed estimates become outdated | Medium | Server-side pricing and periodic review |
| Low repeat usage | Medium | Fleet/insurer distribution and follow-up quality |
