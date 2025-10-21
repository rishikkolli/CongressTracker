Development Dashboard (simple static React)
=========================================

This is a tiny zero-build dashboard that displays recent bills from the Congress.gov API.

Files
- `index.html` — Single-page app using React/ReactDOM from CDN. Fetches the recent bills list and renders a table.
- `styles.css` — Minimal styling.
 - `member_profiles/` — Small demo showing member profiles, sponsored/cosponsored legislation, and house roll-call vote lookups. Open `member_profiles/index.html`.
 - `home.html` — Landing page with links to the demos.

How to use

1. This demo uses an embedded API key (present in `bills.html`) for quick development. **DO NOT** use this pattern in production.
2. Open `home.html` in a browser (double-click or serve it with any static file server). `home.html` is the entry point and links to the Bills dashboard and Member Profiles demo.

Advanced search

- Keyword: full-text search across bill fields (mapped to `q` query parameter).
- Date range: `From` and `To` map to `fromDateTime` and `toDateTime` (the UI sends YYYY-MM-DDT00:00:00Z and YYYY-MM-DDT23:59:59Z respectively).
- Status: filters by a `status` parameter when provided (example values shown: introduced, passed, enacted). Note: check the API docs for exact allowed values for the bill endpoint.

Security note
- The embedded API key in the dashboard is visible to anyone who can access the repo or the served files. For production use, keep keys on a server and proxy requests.

Notes and limitations
- This demo uses the API key as a query parameter (`?api_key=...`). In production prefer server-side proxying to keep keys secret.
- CORS: If the Congress.gov API blocks direct browser calls, you may need to run a small proxy (for example use `npx http-server` to serve this folder and configure a proxy) or run the dashboard from a server that can call the API.
- This is intentionally minimal (no build system) to make it easy to run. For a production-ready app, scaffold using Vite/CRA/Next and add environment variable handling plus unit tests.

Next steps (suggested)
- Add sorting and paging UI.
- Create a server-side proxy endpoint to keep API keys secret.
- Convert to a real React project (Vite) with proper components and tests.
