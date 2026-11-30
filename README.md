# RoadSOS PK

A simple, deployable roadside-help app for Pakistan. It gives offline estimates, nearby service suggestions, ride fare estimates, request history, helplines, a local browser database, and optional Gemini-assisted analysis.

- **Live app:** https://stately-granita-571e31.netlify.app/
- **Source:** https://github.com/gHOST0644/roadsos-pk
- **Presentation:** [`RoadSOS_PK_Presentation.pptx`](RoadSOS_PK_Presentation.pptx)

> Current product status: **working static MVP**. AI is optional and additive; the offline rate card and request flow work without it.

## Quick start

```bash
git clone https://github.com/gHOST0644/roadsos-pk.git
cd roadsos-pk
python -m http.server 8765
```

Open `http://localhost:8765/index.html`.

No build step, package manager or backend is required. To try AI, paste a Gemini API key into the **Gemini AI** tab. The key is used only in that browser session in the current implementation.

## Repository structure

```text
roadsos-pk/
├── index.html                     # Single-page app: UI, logic, rate card, Gemini integration
├── database.js                    # IndexedDB wrapper with localStorage fallback
├── netlify.toml                   # Netlify publish + security headers
├── vercel.json                    # Vercel static + security headers
├── RoadSOS_PK_Presentation.pptx   # 13-slide explanation deck
├── docs/
│   ├── 00-DOCUMENT_INDEX.md
│   ├── 01-REQUIREMENTS.md
│   ├── 02-ARCHITECTURE.md
│   ├── 03-DATA_MODEL.md
│   ├── 04-AI_SPEC.md
│   ├── 05-UX_FLOWS.md
│   ├── 06-API_CONTRACT.md
│   ├── 07-TEST_PLAN.md
│   ├── 08-DEPLOYMENT.md
│   ├── 09-SECURITY.md
│   ├── 10-ROADMAP.md
│   ├── 11-BUSINESS_MODEL.md
│   ├── 12-TRACEABILITY_MATRIX.md
│   └── adr/
│       ├── 0001-static-local-first.md
│       ├── 0002-indexeddb-persistence.md
│       ├── 0003-optional-gemini.md
│       └── 0004-backend-proxy-before-public-ai.md
├── CHANGELOG.md
├── CONTRIBUTING.md
└── .gitignore
```

## Engineering documentation

Start with [`docs/00-DOCUMENT_INDEX.md`](docs/00-DOCUMENT_INDEX.md). The set follows a standard software-engineering structure: requirements → architecture → data/AI/UX design → contracts → testing → deployment → security → roadmap → traceability.

## Safety and data notice

- Helpline numbers and provider contacts are **demo placeholders**; replace them before real use.
- Estimates are fixed lookup values, not live quotes.
- Records stay in the user's own browser. There is no shared backend, account, payment or real dispatch.
- In an emergency, call local emergency services first.

## License

Add a license before commercial distribution. The presentation and docs are project material.
