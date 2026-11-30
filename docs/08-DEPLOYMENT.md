# Deployment

## 1. Deployment model

RoadSOS PK is a static site with no build step. The published artifact is the repository root: `index.html`, `database.js`, configs, docs and presentation.

## 2. Netlify

`netlify.toml`:

```toml
[build]
  publish = "."

[[headers]]
  for = "/*"
  [headers.values]
    X-Content-Type-Options = "nosniff"
    X-Frame-Options = "DENY"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "camera=(), microphone=(), geolocation=(self)"
```

Steps:

1. Connect GitHub repo `gHOST0644/roadsos-pk` in Netlify.
2. Build command: leave empty.
3. Publish directory: `.` or root.
4. Deploy.
5. Verify the live URL and headers.

Current live site: https://stately-granita-571e31.netlify.app/

## 3. Vercel

`vercel.json` provides the same static behavior and headers. Import the repo and deploy with zero build configuration.

## 4. Local preview

```bash
python -m http.server 8765
```

Open `http://localhost:8765/index.html`.

Avoid opening via `file://` for AI testing because browser security policies can affect fetch and media handling.

## 5. Release procedure

1. Confirm working tree is clean except intentional changes.
2. Run the smoke checklist in [test plan](07-TEST_PLAN.md).
3. Update `CHANGELOG.md`.
4. Commit with a clear message.
5. Push to `main`.
6. Wait for host deployment.
7. Verify live URL, module tabs and headers.
8. Tag release if it is a milestone.

## 6. Verification checklist

- [ ] Live app loads over HTTPS.
- [ ] All nine tabs render.
- [ ] Demo scenario works.
- [ ] Requests persist after reload.
- [ ] Gemini fallback works without a key.
- [ ] No console errors.
- [ ] `X-Content-Type-Options: nosniff` present.
- [ ] `X-Frame-Options: DENY` present.
- [ ] GitHub repo contains the same commit as the deployment source.

## 7. Rollback

On Netlify, use **Deploys → Previous deploy → Publish deploy**. On Vercel, promote the previous deployment. For a hard rollback, revert the commit on `main` and push.

## 8. Configuration notes

- No environment variable is required for the current static build.
- The Gemini key is entered on-page and cleared after use when not hardcoded.
- Before public AI launch, add a backend proxy and move the key server-side.
- Replace all demo phone numbers with verified contacts before real use.

## 9. Current known state

- GitHub repository is the source of truth.
- Netlify was deployed and verified with the fixed nine-module app.
- Later changes were documentation and presentation updates only; the frontend logic was unchanged.
