# Documentation index

This index defines the engineering documentation set for RoadSOS PK and the intended reading order.

## Reading order

| # | Document | Purpose | Primary audience | Status |
|---|---|---|---|---|
| 01 | [Requirements](01-REQUIREMENTS.md) | Scope, personas, functional/non-functional requirements and acceptance criteria | Product, engineering, reviewers | Current |
| 02 | [Architecture](02-ARCHITECTURE.md) | Context, containers, components, runtime flows and quality attributes | Engineers, architects | Current |
| 03 | [Data model](03-DATA_MODEL.md) | Storage keys, IndexedDB schema, entities, lifecycle, migration and backup | Engineers | Current |
| 04 | [AI specification](04-AI_SPEC.md) | Current Gemini contract, guardrails and planned AI-first extension | Engineers, product | Current + planned |
| 05 | [UX flows](05-UX_FLOWS.md) | Screen-by-screen flows, states, empty states and accessibility notes | Design, engineering | Current |
| 06 | [API contract](06-API_CONTRACT.md) | Forward-looking backend endpoints for a production AI marketplace | Backend engineers | Planned |
| 07 | [Test plan](07-TEST_PLAN.md) | Strategy, cases, regression suite and definition of done | QA, engineering | Current |
| 08 | [Deployment](08-DEPLOYMENT.md) | Static hosting, headers, release and rollback process | DevOps, engineering | Current |
| 09 | [Security](09-SECURITY.md) | Threat model, controls, privacy and incident response | Engineering, reviewers | Current |
| 10 | [Roadmap](10-ROADMAP.md) | Phased delivery plan, milestones and success metrics | Product, management | Planned |
| 11 | [Business model](11-BUSINESS_MODEL.md) | Segments, revenue, go-to-market and unit economics | Founders, product | Planned |
| 12 | [Traceability matrix](12-TRACEABILITY_MATRIX.md) | Requirement → module → test → document mapping | Reviewers, QA | Current |
| ADR | [Decision records](adr/) | Architectural decisions and their consequences | Engineers, reviewers | Current |

## Documentation conventions

- **Current** describes what exists in `index.html` and `database.js` today.
- **Planned** describes the next product stage and is not yet implemented.
- Requirement IDs use `FR-xx` for functional and `NFR-xx` for non-functional requirements.
- Test case IDs use `TC-xx`.
- Architecture decision records use `ADR-xxxx`.

## Change control

Any change to app behavior should update:

1. the relevant requirement,
2. the affected design/data/AI document,
3. the traceability matrix,
4. the test plan,
5. `CHANGELOG.md`.

This keeps the documentation synchronized with the code.
