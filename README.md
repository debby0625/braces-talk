# My Braces Journey

Independent 11-slide English classroom presentation for debby0625/braces-talk. Qantas source and Firebase data are not modified or reused.

- Presentation: `index.html` (16:9, arrows/Space, F, G, N, incremental reveals, timer)
- Phone ballot: `vote.html` (same QR for both questions)
- Authorized presenter: `admin.html`
- Script and Traditional Chinese translation: `script.html`
- One-time Firebase setup: `setup.html`

Serve this directory with a static HTTP server, or deploy the repository root with GitHub Pages from `main`. No build is required. Core presentation assets and QR generator are local. Firebase SDK is local, but live voting requires Firebase network services.

## Firebase

`config.js` now connects to the independent braces-talk Firebase project in Singapore (asia-southeast1). Anonymous and Email/Password providers are enabled, and the tested rules are published. Initial Poll 1 is open; administrator account creation and provisioning remain pending. Never reuse qantas-talk. Set the public Firebase web config including databaseURL, enable Anonymous and Email/Password authentication, publish `database.rules.json`, and provision `/admins/<presenter UID>: true` through the Firebase Console. Keep the admin password private. See setup.html for detailed Chinese instructions.

Rules deny access by default, require authentication to read the room, and allow voters to write only their own UID at the currently open question and epoch. Records validate names, option ranges, timestamp and exact fields. Admin membership is never client-writable. Admins may switch polls and remove test votes. Reset increments epoch and deletes prior rounds atomically. Changes are subject to server rules; UI visibility is not authorization.

The admin page uses a separate named Firebase app and session sign-in, isolating presenter credentials from anonymous voting. “Follow presentation” uses BroadcastChannel between same-origin tabs after authorized sign-in. It is a convenience, not an authorization mechanism.

One UID per question prevents duplicate counts for that voting identity, not multiple identities belonging to one human. No names, email addresses or photos are required from classmates. Only nicknames and choices are displayed. Delete class votes after use.

## Timing and illustrations

The requested slide allocations sum to 295 seconds (4:55). Script length and rehearsal evidence are in TEST-REPORT.md. The timer never forces navigation. Actual performance needs a timed rehearsal. All SVGs are original diagram assets; bite-block location is illustrated as an example because the exact clinical placement was not supplied. Sources are linked at the end of script.html.

## Tests

`security.mjs` uses the official Firebase Realtime Database emulator and rules testing library. `dom.cjs` verifies offline deck initialization, keyboard navigation, safe nickname rendering, and script data. Test dependencies are installed outside the website directory. See TEST-REPORT.md for exact results and remaining production checks.

## Third-party assets

QR Code generator: qrcode-generator 2.0.4 by Kazuhiko Arase (MIT). Firebase JavaScript SDK 12.19.0 (Apache-2.0). Distribution files and notices are in the repository root. No reference images, photos, Qantas settings, credentials or test user data are shipped.
