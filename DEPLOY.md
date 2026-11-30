# Deploying RoadSOS PK

**Current live deployment:** <https://stately-granita-571e31.netlify.app/> — source at <https://github.com/gHOST0644/roadsos-pk>.

The app is **100% static**: no build step, no server, no environment variables, and no API key required (the Gemini module is optional).

## Files that must be uploaded
- `index.html` — the whole app (all 9 modules)
- `database.js` — IndexedDB persistence layer

Markdown docs and host config files are optional but useful.

## Option A — Netlify (fastest)
1. Go to <https://app.netlify.com/drop>.
2. Drag the **`car_service` folder** onto the page.
3. Done. Netlify reads `netlify.toml` and publishes the folder root.
4. Optional: set a custom domain in **Site settings → Domain management**.

## Option B — Vercel
1. Push the folder to a GitHub repo.
2. Import the repo at <https://vercel.com/new>.
3. Framework: **Other / Static**. Build command: **empty**. Output: `.`.
4. Deploy. `vercel.json` is included for clean URLs and headers.

## Option C — GitHub Pages
1. Push the folder to a repo.
2. **Settings → Pages → Source: Deploy from a branch → main / root**.
3. Open `https://<username>.github.io/<repo>/`.

## Local testing before deploy
```bash
cd car_service
python -m http.server 8765
```
Open `http://localhost:8765`. Use localhost (not `file://`) when testing the GPS button: browsers only allow geolocation on secure origins (`https` or `localhost`).

## Optional Gemini API
The **✨ Gemini AI** tab works after deployment too: paste a key in the browser (or set `GEMINI_API_KEY` in `index.html` for a private demo). It calls `generativelanguage.googleapis.com` directly with JSON mode and falls back to a clear error if the key is missing or invalid. No key is required for the other eight modules.

⚠️ A key typed into a public frontend is visible to anyone using that page. For a real public launch, move Gemini calls behind a small backend proxy with the key stored as a server environment variable.

## Data after deployment
- Records are stored in the visitor's browser using **IndexedDB** (database name `roadsos_pk_db`).
- They survive reloads and browser restarts on that device.
- They are **not shared between devices/users** — each visitor has their own private store.
- The **Database** module can export a `.json` backup and import it later.
- Clearing site data removes records; export first if needed.

## Smoke test after deploy
1. Open the site over `https`.
2. Tap **⚡ Fill demo scenario**, then **Find Help** — a priority score, ETA and best-match service should appear.
3. Open **Drop/Pick** and request a ride — three vehicle options should compare.
4. Open **Database** — counts should show at least 1 request (a profile record is written only after submitting the Profile form).
5. Reload the page and reopen **Database** — records must still be there.

## If you later need shared records across users
Add a small backend (e.g. Node/Express + SQLite or Supabase) and change `database.js` to sync to an API. The current static build intentionally keeps everything local and private.
