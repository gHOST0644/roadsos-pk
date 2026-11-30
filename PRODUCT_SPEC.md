# RoadSOS PK — Refined Product Spec

## 1. One-line idea
A zero-friction web app for a driver whose car has broken down in Pakistan: tell us **what** broke, **how urgent** you are, and **where** you are — get an instant repair estimate, nearby help, and a ride if you're in a hurry.

## 2. Who is it for
- Commuters stranded on city roads (Lahore, Karachi, Islamabad/Rawalpindi, Peshawar).
- Travellers on motorways (M-1, M-2, M-4) with a flight, wedding, shift or medical emergency.
- Anyone who doesn't know a reliable mechanic or what a repair should cost.

## 3. Core promise
**Help in one screen.** No login, no photo upload, no AI latency, no API key. A fixed rate card makes answers instant and consistent.

## 4. User flow
1. **Select issue** from 7 common cards.
2. **Select urgency**: Normal / Urgent / Emergency.
3. **Enter city, landmark/location, name and phone/WhatsApp**.
4. **Find Help** → result screen with:
   - diagnosis note + severity badge,
   - repair time + PKR cost range,
   - two nearby service options (call / WhatsApp),
   - Drop/Pick ride card when applicable,
   - copyable dispatch summary.

## 5. Issue rate card (the "brain" — simple lookup, no AI)

| Issue | Severity | Repair time | Cost (PKR) | Note |
|---|---:|---:|---:|---|
| Flat / punctured tire | 3 | 30 min | 1,500 – 2,500 | Mobile tire repair or spare fitting |
| Dead battery / jump start | 4 | 20 min | 1,200 – 2,500 | Jump-start or battery replacement |
| Engine overheating | 7 | 90 min | 6,000 – 15,000 | Don't drive; tow recommended |
| Out of fuel | 2 | 25 min | 500 – 1,500 | Fuel delivery to your location |
| Engine won't start | 6 | 60 min | 4,000 – 10,000 | Mobile diagnostics, tow if needed |
| Accident / collision | 10 | Tow | Call for quote | Tow truck + emergency services |
| Other / unsure | 5 | 45 min | 2,000 – 6,000 | Mechanic calls back to assess |

## 6. Urgency + ride rules
- **Normal:** repair services only.
- **Urgent:** repair services + Drop/Pick suggestion if severity ≥ 6.
- **Emergency:** Drop/Pick always offered; high-severity cases show a tow-first warning.
- Ride fare is a city-based range (PKR 700–3,000), shown as an estimate.

## 7. City coverage (demo)
Lahore, Karachi, Islamabad/Rawalpindi, Peshawar, Multan, Motorway, Other. Each city maps to two sample service providers with tap-to-call and WhatsApp actions. Numbers in the demo are placeholders.

## 8. Dispatch summary template
> Roadside assistance request — [Name], [Phone]. Issue: [issue] at [location], [city]. Urgency: [urgency]. Estimated repair: [time], PKR [cost]. Requesting [mechanic/tow + Drop/Pick ride]. Please call on arrival.

## 9. Screens
- **Single page, two panels:** left = request form, right = result report.
- Result states: empty → loading (brief) → report, plus friendly validation errors.
- Mobile: panels stack; buttons are large enough for one-thumb use.

## 10. Success criteria for hackathon demo
- Works offline from a local file in < 10 seconds.
- A judge can complete the flow without instructions.
- Clear local value: PKR prices, Pakistani cities, ride + repair in one place.

## 11. Modules shipped in `index.html`
| # | Module | What it does |
|---:|---|---|
| 1 | Ask for Help | Issue + urgency + location → severity, time, PKR range, services, ride flag, dispatch summary |
| 2 | Services | City/type filters over a demo provider directory; add custom contacts to localStorage |
| 3 | Drop/Pick Ride | From/to + city + urgency → fare range, ride ticket, status steps (Requested → Completed) |
| 4 | Estimates | Full rate-card table and quick calculator |
| 5 | My Requests | Local history of repair + ride requests, status advance, copy summary, clear all |
| 6 | Helplines | Quick-dial Rescue 1122, Police 15, Motorway Police 130, demo desk |
| 7 | Profile | Driver name/phone/city saved locally and prefilled into requests |
| 8 | Database | IndexedDB record browser, export/import JSON backup, clear data |
| 9 | Gemini AI (optional) | Key + optional photo → structured JSON dispatch report, validated and saved; offline rate card remains the default |

### Productivity upgrades
- **GPS:** browser geolocation prefills coordinates and attaches a Google Maps link to the dispatch summary.
- **Priority score:** `severity × 7 + urgency bonus` (0–100) plus an estimated help-arrival time, so the driver can triage instantly.
- **Best-match sorting:** service type is matched to the issue (tire → flat, tow → heat/accident, fuel → empty tank) before listing contacts.
- **Ride comparison:** bike / car / rickshaw fares and ETAs shown side by side before booking.
- **One-tap demo:** pre-fills a complete emergency scenario for a 10-second judge demo.
- **Export/share:** full plan copied, sent to WhatsApp or downloaded as a text file.
- **Request dashboard:** total / active / completed / ride counts, per-request actions and delete.

All modules are client-side only; `localStorage` is the database for this demo.

## 12. Out of scope for MVP
AI/vision, accounts, payments, GPS tracking, real driver matching, live inventory, backend. These are future phases once real partners are onboarded.
