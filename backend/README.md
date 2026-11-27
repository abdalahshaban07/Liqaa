# Liqaa calling preparation, not activated

November 23, 2026. Private application development source. This package is separate from the visual studio review and is not wired into it yet.

## Implemented

`token.mjs` is a server-side room/token policy core with injected provider, serial transaction store, expiry scheduler and host-identity verifier. `call-controller.mjs` is a LiveKit browser adapter for publishing an existing preview stream, receiving remote tracks, reconnection state, mic/camera mute and disconnect. It is tested with a mocked Room implementation, not a real media network.

Run `npm ci` and `npm test`. Thirty unit/security tests and four local edge-runtime tests pass using real LiveKit JWT signing and verification, synthetic identities, mocked provider operations and mocked browser Room events. No real service account, token request, recording or media transmission is included. Runtime dependency audit: zero known findings at preparation time.

## Policy defaults for private development

Two participants; opaque room and seat identities; camera and microphone publication only; no participant admin, room enumeration, recording, data channel or ingress permission; initial tokens last120seconds. Room duration default15minutes, four creations/day and20/month. These limits are test defaults, not a user-approved permanent product decision. Creation requires the injected host verifier. Guests can only join a room using its unguessable invitation.

The service requires a serial durable transaction store to avoid race conditions and a durable expiry scheduler that forcibly deletes the provider room. A scheduler failure blocks room activation. Failed deletion marks the room closing, refuses new tokens and schedules another deletion attempt. Token expiry alone does not end an active call. LiveKit DeleteRoom forcibly disconnects participants.

## Not ready for production

A Durable Object transaction/alarm adapter is implemented and unit-tested with fake storage, and has passed local workerd/SQLite Durable Object runtime tests through Miniflare, including actual alarm dispatch and persistent closed-room state. It has not been deployed. A configurable RS256 host-identity verifier rejects foreign subjects, anonymous sign-in and unverified/expired tokens. No real identity provider or owner account has been provisioned. The in-memory test implementations are not suitable substitutes. No account or host has been activated. LiveKit provider wiring, real owner identity-provider setup, independent rate limiting against request floods, invitation revocation, secure host authentication, shutdown failure monitoring, live SDK compatibility and physical two-device/network verification remain. The15minute browser disconnect is a usability fallback, not authoritative enforcement.

Do not ship a browser-side API secret, a shared hard-coded host credential or an open public room-creation endpoint. Room and participant IDs must remain opaque because provider logs retain them. Display names need separate explicit privacy treatment before live integration. Camera/audio are local-only in the visual studio today; that wording must change once calling is activated.

## Current free-only candidate

LiveKit Build currently lists$0/month, no card,5,000 WebRTC participant-minutes and50GB downstream/month, shared across a user's free projects. The free allowance is a hard cap rather than paid overage. Bandwidth may run out before the minutes, so no fixed count of free calls is promised. Remain on free Build, with no card or paid upgrade. Live activation needs separate applicable account/deployment permission.

Sources checked November23:
- https://livekit.com/pricing
- https://docs.livekit.io/deploy/admin/quotas-and-limits/
- https://docs.livekit.io/reference/other/roomservice-api/
- https://docs.livekit.io/frontends/reference/tokens-grants/
- https://developers.cloudflare.com/workers/platform/pricing/
- https://developers.cloudflare.com/durable-objects/platform/pricing/

Cloudflare Worker Free is a possible token host, but its10ms CPU allowance has not been benchmarked for this token code. SQLite Durable Objects are available on Workers Free and can supply serial state/alarms, subject to a tested adapter. Their production fit and account access are not established by this source package. Cloudflare documents that alarms may be delayed up to a minute during maintenance/failover. Therefore the15minute room timer is a target, not an exact guaranteed cutoff, and provider outages can delay deletion longer. The vendor free-plan hard cap remains the outer no-overage protection. Source: https://developers.cloudflare.com/durable-objects/api/storage-api/

The real React CallingPanel is prepared in the Liqaa review source. It has remote-media attachment, join/create/leave and state handlers but receives no endpoint, so it is inactive. Connected-only controls and the media-transmission notice are gated behind service configuration. The SDK is dynamically split, keeping the current initial build near157KB instead of loading calling code before activation.

Allowed-origin preflight and JSON error CORS are implemented and tested. Browser inspection additionally verifies that the inactive endpoint neither loads the calling SDK chunk nor makes an external service request. Current client/server SDK versions are pinned consistently. The optional calling SDK chunk triggers Vite's500KB warning, while the inactive initial chunk remains about157KB; this is a performance warning, not a failed build.
