# Liqaa, ultraviolet private review

Isolated visual redesign prepared November 23, 2026 following the request for a bolder, more modern and more detailed interface. Original project and original private beige review remain unchanged.

## Run

Node.js 22.12+ and npm10+. Run `npm ci`, `npm run build`, then `npm run preview`. Use the printed localhost URL or HTTPS to access media devices.

## Current working scope

Real camera and microphone permission handling, local camera preview, device selectors after permission, input level meter, microphone mute, camera on/off, mirror preference, preferred720p/1080p resolution, speaker tone, stop/release lifecycle, display name and language persistence, Arabic/English layout. The device-check tab displays actual local readiness. No media starts automatically.

The design adds midnight/ultraviolet lighting, dimensional orbit artwork, lime actions, structured studio/device-check navigation, capture settings detail and a clearly marked room-development section. That section is informational, not a simulated working call control.

## Honest limits

This build is still a pre-call studio. No connected calls, room creation, participant invitations, recording or uploads. Real two-person calling is separately in development and not activated here. Do not present this as a completed calling product. Camera/microphone are local to the device in this version; that statement will need revision when a real calling service is connected.

## Fresh verification

Production build passed. Ten Chrome flow/resilience checks passed on November23 around20:04 Cairo, with positive media paths using synthetic camera/microphone streams. Checks cover active streams, track toggles, release, readiness state, speaker tone, persisted name, permission denial, errors, and1440/390/320px overflow. Desktop plus Arabic390px/320px pixels were inspected. Axe A/AA scans reported zero violations at those widths, not a full accessibility certification. Physical camera/audio quality, two-device calls, Safari and Firefox are not verified.

Original project: https://github.com/abdalahshaban07/video-call-mern-stack

## Calling preparation status

The Device check tab now includes a concise inactive room-service panel. Its source has join/create/leave and remote-media handlers, but the app passes a null endpoint and no host identity provider. No calling request can be sent by this review. Connected-call controls remain gated behind real service configuration. Provider credentials must never enter this frontend. The media-local privacy wording applies only to the current inactive studio. Calling SDK code is split out and not loaded for the inactive endpoint.
