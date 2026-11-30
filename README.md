# RoadSOS PK 🚨🚗

**A simple roadside-help app for Pakistan — works offline, no signup, no AI required.**

**Live demo:** <https://stately-granita-571e31.netlify.app/> · **GitHub:** <https://github.com/gHOST0644/roadsos-pk>

A stranded driver picks what went wrong, how urgent it is, and where they are. The app instantly shows a repair estimate (time + PKR range), nearby helper services, a Drop/Pick ride option when needed, and a ready-to-send dispatch message.

> This is a **deterministic, single-page app**: a small lookup table drives all estimates, so it works offline and demos in seconds. An optional Gemini module adds AI reports only when you supply a key.

---

## The problem
A car breaks down on a road in Pakistan. The driver is late for work, a flight, or an emergency. They don't know:
- what the repair will cost or take,
- who can fix it nearby,
- how to get themselves to their destination while the car is repaired.

## The solution
One screen, three taps:
1. **Choose the issue** (flat tire, dead battery, overheating, no fuel, engine won't start, accident, other).
2. **Choose urgency** (Normal / Urgent / Emergency).
3. **Enter location + phone**, then tap **Find Help**.

The app returns:
- **Severity** (1–10) and a plain-language repair note,
- **Estimated repair time** and **PKR cost range**,
- **Nearby service cards** with tap-to-call and WhatsApp buttons (demo directory),
- **Drop/Pick ride** option with fare range when urgency demands it,
- **Dispatch summary** that can be copied or sent on WhatsApp.

## Modules in the app
Switch modules with the top navigation bar:

1. **Ask for Help** — issue, urgency, location → priority score, ETA, best-matched services, dispatch summary, WhatsApp share, `.txt` download and GPS/map link.
2. **Services** — filter mechanics, tow, tire and fuel by city; add/delete your own contacts (saved locally).
3. **Drop/Pick** — from/to, city and urgency → side-by-side bike/car/rickshaw fare comparison, chosen ride ticket and status steps.
4. **Estimates** — full PKR rate card plus a quick calculator.
5. **My Requests** — dashboard counts, every help/ride ticket, status steps, copy, map link and delete.
6. **Helplines** — one-tap Rescue 1122, Police, Motorway Police, demo desk, plus add/delete your own contacts.
7. **Profile** — name, phone and city prefilled into every request (saved in browser).
8. **Database** — inspect every stored record, export/import a JSON backup, clear data.
9. **Gemini AI (optional)** — paste a key (and optionally a photo) for an AI-written dispatch report; results are validated and saved to the same database. The offline rate card still works without a key.

**Productivity helpers:** `⚡ Fill demo scenario` sets up a complete emergency request in one tap; `📍 Use my location` captures GPS and adds a Google Maps link to the dispatch.

## How to run
1. Serve the folder over a local web server (for example `python -m http.server 8000`) and open `http://localhost:8000/index.html`. Opening the file directly works for basic estimates, but GPS and IndexedDB behave more reliably over http(s).
2. Pick an issue, urgency, city and location.
3. Tap **Find Help**.

## How it works (no AI required)
`index.html` contains a small `ISSUES` rate card and `CITIES` helper directory. Selecting an issue looks up severity/time/cost. Urgency decides whether a Drop/Pick ride is offered. Everything is instant and predictable — ideal for a live hackathon demo.

The optional **Gemini AI** module uses `gemini-2.5-flash` (with a legacy `gemini-1.5-flash` option) in JSON mode. It is strictly additive: no key means no AI call, and any API error shows a clear message while the rest of the app keeps working.

> 🔒 Do not put a private Gemini key in a publicly deployed frontend. Use it for local demos, or proxy calls through a backend before going live.

## Demo script (30 seconds)
> "My car has a flat tire on M-2 near Lahore and I'm late for a flight. I tap **Flat tire**, **Emergency**, type the location, and press **Find Help**. In one second the app shows severity 3, 30 minutes, 1,500–2,500 PKR, two nearby repair services, and a Drop/Pick ride so I can leave now. One tap copies a formal message for the mechanic. No AI, no waiting — just instant help."

## Deploy
See **`DEPLOY.md`** for Netlify / Vercel / GitHub Pages steps. It is a static site: upload `index.html` + `database.js`, no build or API key. `netlify.toml` and `vercel.json` are included.

## Files
- `index.html` — the entire app (HTML + CSS + JS, all 9 modules)
- `database.js` — persistent IndexedDB layer with backups and localStorage fallback
- `PRODUCT_SPEC.md` — full refined idea, issue rate card and rules
- `PITCH_SCRIPT.md` — 30-second judge pitch
- `DEPLOY.md` — deployment guide
- `netlify.toml`, `vercel.json` — zero-config static hosting
- `deepseek_*` — original research/idea drafts (kept for reference; superseded by the docs above)

## Honest limitations (demo MVP)
- Service names and phone numbers are **demo data** — replace with real partners before launch.
- Estimates are fixed lookup values, not live quotes.
- Records stay in each visitor's browser (IndexedDB), not synced across devices.
- No accounts, payments or real ride booking yet.

## Next steps
Real partner directory + live availability, WhatsApp deep links to real numbers, rider/mechanic acceptance flow, and payment/cash-on-delivery.
