# UX flows

## 1. Global navigation

Nine tabs: Help, Services, Rides, Estimates, Requests, Helplines, Profile, Database, Gemini AI.

Switching tabs:

```text
click tab → remove active classes → show target section
→ render module-specific data
→ if Gemini: copy issue/city/place/urgency from Help as defaults
```

## 2. Module 1 — Ask for Help

```text
Choose issue → choose urgency → city/place/name/phone
→ optional location link → Find Help
→ result: severity + priority + ETA + cost
→ ranked services with WhatsApp buttons
→ save request → Requests tab
```

Key states:

- **Empty:** form defaults to flat tire, Normal urgency, Lahore.
- **Demo:** fills a motorway accident scenario.
- **Emergency:** adds ride recommendation and emergency language.
- **No phone:** summary still generated with generic driver label.

## 3. Module 2 — Services

```text
View city services → switch city → add custom service
→ delete custom service → call/WhatsApp provider
```

Starter services are seeded by city. Custom services persist and are appended to city results.

## 4. Module 3 — Drop/Pick

```text
Choose vehicle → estimate fare → request ride
→ save ride ticket → copy WhatsApp message
```

Ride ticket id is taken from the repair request id so the two records are linked.

## 5. Module 4 — Estimates

```text
Select issue/city/vehicle → view repair range + ride range
```

Estimates are deterministic and available offline.

## 6. Module 5 — My Requests

```text
List newest first → change status → view summary
→ copy summary → open map → delete single → clear all
```

Status values: Requested, Accepted, On the way, Arrived, Completed.

## 7. Module 6 — Helplines

```text
View emergency/roadside lines → add custom line → call
→ delete custom line
```

Emergency contacts are shown prominently and must be verified before real use.

## 8. Module 7 — Profile

```text
Enter name/phone/city → save → defaults propagate
```

City propagates into Help, Estimates, Rides and Gemini tab defaults.

## 9. Module 8 — Database

```text
Open tab → show backend + collection counts + records
→ refresh → export JSON → import JSON → clear database
```

Clear asks for confirmation. Import replaces all collections.

## 10. Module 9 — Gemini AI

```text
Defaults copied from Help → optional issue/place/city/urgency
→ optional photo → optional key → Ask Gemini
→ loading → validated report → copy or save
```

Failure states:

- no key → clear message,
- timeout → retry message,
- 403 → API/key guidance,
- bad JSON → friendly retry message,
- photo too large → size guidance.

## 11. Accessibility notes

- Decorative icons use `aria-hidden="true"`.
- Buttons and form controls are native and keyboard accessible.
- Dynamic text uses `esc()` to prevent markup injection.
- Color is supported by text labels, not used alone.
- Long summaries use `<pre>` blocks for readability.

## 12. Planned checklist interaction

For the AI-first version, after analysis:

```text
What you'll need
[x] Hazard lights on                 🧭 standard safety
[x] Police report                    📝 described by victim
[ ] Fire extinguisher — 82%          📷 from photo
[+ Add item] [Confirm and find help]
```

User edits the checklist before dispatch; only confirmed items are sent to providers.
