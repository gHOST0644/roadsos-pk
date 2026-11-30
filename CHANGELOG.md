# Changelog

All notable changes to RoadSOS PK are documented here.

Format: `YYYY-MM-DD — change`.

## 2026-11-30

- Built the static RoadSOS PK app with nine modules: Help, Services, Rides, Estimates, Requests, Helplines, Profile, Database and Gemini AI.
- Added `database.js` with IndexedDB persistence, localStorage fallback, hydration/migration, export/import and clear operations.
- Added Netlify and Vercel deployment configs with security headers.
- Audited and fixed logic issues: ride ticket id linking, DB hydration serialization, Gemini JSON/finishReason handling, profile city propagation, `geoLink` reset and output escaping/URL safety.
- Verified live deployment at https://stately-granita-571e31.netlify.app/.
- Created public GitHub repository https://github.com/gHOST0644/roadsos-pk.
- Removed Markdown files from the repository at the user's request.
- Added an 11-slide presentation, then expanded it to 13 slides with Resource Requirement Spec and incident/resource map slides.
- Re-created the engineering documentation set as requested.
