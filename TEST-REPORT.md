# Test report — 2026-12-03 (Asia/Taipei)

## Presentation

PASS: 11 slides, six distinct hand-drawn SVG tools, three locally generated QR placements pointing to the same production vote URL, 16:9 scaled stage, slide numbering and progress.

PASS: offline initialization with Firebase config absent; all slides and art still work. Forward/backward reveal steps, Home, N notes, G overview and selecting a slide were tested. End-to-end navigation takes 24 forward actions. Browser inspection of all 11 slides at 1470×863 found no checked text, figure, team or QR blocks extending beyond the slide or footer. Selected layouts were visually reviewed, including cover, tools, both polls, deep bite, bite blocks, alignment and Reflection.

LIMIT: the browser used for testing denied the Fullscreen API. The F/button handler fell back to an on-screen message. Actual fullscreen entry needs verification in the classroom browser; browser-native fullscreen remains available. No physical projector was tested.

## Voting and administration

PASS: 30 official Firebase Realtime Database emulator security tests in `security.mjs`. These cover denied unauthenticated access; client admin escalation; state tampering; writes to another identity; wrong question/epoch; invalid values/extra fields; deleting own or all votes; closed-poll edits; legitimate admin switching/reset; atomic reset and rejection of stale writes. Same UID changes its single record rather than creating a second count.

PASS: Chrome browser end-to-end test against local Firebase Auth and Database emulators, using a fictitious test administrator. Admin sign-in verified; anonymous voter joined once; first choice saved; changing choice retained a total of one; reload retained nickname, UID and choice; projector showed nickname/one vote/100%; authorized follow mode switched phone automatically to Poll 2; second choice saved; closing disabled ballot; reset advanced round and cleared both result panels.

PASS: phone layout visually checked at 390×844. Nicknames rendered as text (HTML injection test), 67/33 percentage split, changes/removals and empty-state rendering verified in DOM tests.

UPDATE 2026-12-03: independent production Firebase braces-talk was created in the user-approved Singapore region. Anonymous and Email/Password authentication are enabled; the same tested rules were published through the Console. Poll 1 was initialized open. Website configuration deployment and Internet voting verification are in progress. Administrator provisioning remains pending until the user creates their own password. No Qantas database requests were made.

## Language and timing

English script and Traditional Chinese translation supplied for every slide. 520 spoken words. Requested slide durations sum to 295 seconds. A pace of approximately 111 words/minute plus 13 seconds of poll waiting fits 4:55; pauses/reveals must be rehearsed. Reflection is 93 words/45 seconds (124 words/minute), so it should be practiced. Actual user-paced five-minute delivery was not tested; no guarantee of exact speaking duration is claimed.

## Clinical diagrams

Deep bite is illustrated as increased vertical overlap of front teeth. Lower labial brackets are shown separately. A posterior bite block contacts the opposing tooth and leaves a gap away from that contact. Its location is explicitly an example because the presenter did not identify the actual placement. Alignment is a schematic, not a personal treatment record or prediction. Basic bite-turbo context checked against Supanich et al. 2025 (PMID 39760890). No clinician has reviewed the drawings.

## Deployment

Independent target: debby0625/braces-talk. Qantas repository was read for reference only. GitHub Pages publication and final live URL verification are recorded in DEPLOYMENT.md after deployment.
