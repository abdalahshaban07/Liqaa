# Liqaa: live two-person calling

Live app: https://liqaa-calls.web.app

## Use
1. Open Private call and start the device preview. Allow camera and microphone.
2. The owner signs in with the approved Google account, then creates a room.
3. Copy the private invitation to one guest. The guest opens it, starts device preview, and joins. Guests do not need accounts.
4. Use microphone/camera controls and Leave call. Stop preview releases devices.

Only the bound owner identity can create rooms. Two participants maximum. No recording service or recording grants are enabled. An invitation is sensitive: share it only with the intended guest. Browser and provider connectivity affect call quality.

## Free service boundaries
The separate Firebase project is Spark, LiveKit is Build, and Cloudflare Workers is Free. No card or paid upgrade was added. LiveKit's current 5,000 participant-minutes and 50 GB downstream allowance are shared monthly limits, not guaranteed call hours. Other providers have their own free limits. Requests can fail when free limits are exhausted. There are no additional production room-per-day, room-per-month, or call-duration limits. Short-lived join tokens and request-rate protection remain.

Official terms checked November 23, 2026:
- https://livekit.com/pricing
- https://docs.livekit.io/deploy/admin/quotas-and-limits/
- https://developers.cloudflare.com/workers/platform/pricing/
- https://developers.cloudflare.com/durable-objects/platform/pricing/
- https://firebase.google.com/pricing

## Source folders
- frontend/: React/Vite application. npm ci, then npm run build.
- backend/: LiveKit token/room service on a SQLite Durable Object. npm ci, npm test, then deploy with Wrangler using a newly authorized deployment credential.
- evidence/: inspected test screenshots, using synthetic media only, and accessibility checks.

Only Firebase App and Auth modules are imported. The browser contains Firebase's non-secret public configuration, never LiveKit server secrets. LiveKit keys are encrypted Worker secrets. The temporary Cloudflare deployment token was deleted after deployment. Its removal does not stop calls.

Backend production configuration binds the exact Firebase owner UID and verified Google email. Worker secrets LIVEKIT_API_KEY and LIVEKIT_API_SECRET must be set through the provider's secret mechanism. Never commit them or put them in frontend code. If lost, create a replacement server key in the owner's LiveKit dashboard and update the Worker secrets.

## Validation
- 31 backend/controller/auth tests pass.
- Production runtime dependency audit: zero findings at check time.
- Full live owner-create and guest-invite UI workflow passed in two separate browser contexts without mocked network requests.
- Both sides received remote video and audio tracks through LiveKit. Synthetic test media was used; this was not a physical two-device/human listening test.
- Camera/microphone toggles and leaving passed.
- Unauthorized creation returned 403 and invalid invitation returned 404.
- Accessibility checks at 1440, 390 and 320 pixels reported no violations under WCAG 2 A/AA and 2.1 AA rules, and no horizontal overflow. Automated checks do not guarantee complete accessibility.
- There are no active LiveKit test rooms after cleanup.

## Isolation and caveats
The original Firebase projects and Wamda repositories were not modified. The existing unrelated Cloudflare worker was not modified. The site is independent of those applications.

The frontend build warns that the separate LiveKit client chunk exceeds 500 KB before compression. Firebase App/Auth package metadata requests Node 24.12+ for supported local tooling; the deployed static browser build was built and tested successfully, but future development should use that supported Node version. These are not unlimited-use or guaranteed-availability services.

## Source note

This source was reconstructed on 2026-11-25 from the recorded edits of the build sessions and audited; its build was verified to match the live site. Details in SETUP-AND-RECONSTRUCTION.md. The original 2022 "Video Chat" code remains in the git history.
