# Liqaa: setup and reconstruction notes

Live app: https://liqaa-calls.web.app  (Firebase Hosting, project `liqaa-calls`)
Room service: https://liqaa-calls.abdalahshaban129.workers.dev (Cloudflare Worker + SQLite Durable Object)

## What this package is
A reconstruction made on 25 Nov 2026 by replaying the recorded file writes and edits of the original build onto the Nov 23 review base. It is not the original zip.

- frontend/: React 17 + Vite 6. `npm ci && npm run build` produced `dist/index.html`, `assets/index-Ca21mv9T.js`, `assets/call-controller-D09DO0n4.js` and `assets/index-DCc2ukkW.css`. All four are byte-identical (cmp) to what https://liqaa-calls.web.app serves.
- backend/: LiveKit token/room service (worker.mjs, token.mjs, durable-adapter.mjs, host-auth.mjs, call-controller.mjs) with tests. `npm install && npm test` passes 31 of 31. The deployed Worker code itself cannot be downloaded, so backend equivalence rests on the replayed edits and the tests, not on a byte comparison.
- The Firebase web config in frontend/src/firebase-config.json is public client configuration (it is also in the live bundle). No LiveKit key, Cloudflare token or Firebase admin credential is included.
- backend/wrangler.jsonc uses placeholders. The live deployment uses: OWNER_EMAIL abdalahshaban129@gmail.com, LIVEKIT_URL wss://liqaa-okekghjc.livekit.cloud, ALLOWED_ORIGIN https://liqaa-calls.web.app, plus the Firebase owner UID of that Google account (not recorded here).

## Rebuild from scratch
1. Firebase: project `liqaa-calls` (Spark). Enable Google sign-in. Frontend: `cd frontend && npm ci && npm run build`, then `firebase deploy --only hosting`.
2. LiveKit Cloud (free Build plan): create a project, note its wss URL, create an API key and secret.
3. Cloudflare: `cd backend && npm install`. Edit wrangler.jsonc (owner email, owner Firebase UID, LiveKit URL). Set secrets with `wrangler secret put LIVEKIT_API_KEY` and `wrangler secret put LIVEKIT_API_SECRET`. Then `wrangler deploy`.
4. Point `endpoint` in frontend/src/main.jsx at your Worker URL and rebuild the frontend.

Secrets (LiveKit key and secret, Cloudflare token) are not stored in Drive or here. If lost, create new ones in the provider dashboards.
