Congress Tracker development dashboard
======================================

Static, no-build demo pages to explore the Congress.gov API. Open `home.html` in a browser to access the dashboards, visualizations, and community UI.

What is included
- Home landing page with quick links and auth CTAs.
- Bills dashboard with keyword/date/status filters.
- Member profiles explorer (current members, sponsored bills, roll call lookup).
- Visualizations page (party mix, bill type mix, status distribution, and bill activity timeline).
- Community page for lightweight bill discussions (backed by Firestore when configured).
- Auth stubs: `login.html` and `signup.html` forms for basic authentication UX.

Quick start
1) Open `home.html` directly in your browser (or serve this folder with any static file server).  
2) Use the navigation to jump into Bills, Member Profiles, Visualizations, or Community.  
3) Enter your own API key where applicable if you do not want to rely on the embedded development key.

Data sources
- The pages call the Congress.gov API directly from the browser for convenience using the embedded dev key in `bills.html`, `memberprofiles.html`, and `visualizations.html`.
- API responses are read client-side; no build tools or bundlers are required.

Security note
- Keys in source are for development only. For production, proxy API calls through a server and keep secrets off the client.

Community feature
- Comments are stored in `localStorage` only and are meant for demo purposes. Clearing browser storage removes them.

Firebase (Firestore) integration
- Add your config before loading pages (e.g. in the console or a small inline script):\
  `window.CONGRESS_FIREBASE_CONFIG = { apiKey:'', authDomain:'', projectId:'', storageBucket:'', messagingSenderId:'', appId:'' };`
- Pages that use Firestore: `community.html` (live comments), `bills.html` (saves your filters), `memberprofiles.html` (profile name/note), `visualizations.html` (feedback submissions).
- Data is keyed by a local pseudo-user id stored in `localStorage`. Replace with real auth for production.

Suggested next steps
- Replace the embedded key with environment-driven config and a server proxy.
- Convert to a real React/Vite project with routing, state management, and tests.
- Connect the Community page to a backend for real accounts, moderation, and persistence.
