# Frameboard

A web-first UI discovery workbench. This is the Phase 1 performance prototype from the Frameboard product plan. Its 300 fixtures combine 12 original HTML/CSS studies with 25 palette variations. Variations are benchmark data, not independently curated submissions.

## Run

With Node 18 or newer, run `npm start` and open http://localhost:4173. Run `npm test` for catalog and layout invariants. The app also works on a static host. Hash routes allow direct links to each shot.

## Developer workflow

Discover a shot, search by title, category, color or technology, open its preview, resize it, inspect and copy the standalone HTML, or save it to this browser. Keyboard shortcuts include Ctrl/Cmd+K for search, J/K for adjacent shots, S to save, C to copy, and Escape to close. The feed uses known heights, shortest-column packing, viewport windowing and native scrolling. Only the detail dialog mounts a sandboxed iframe. The sample code is CC0; each detail includes its attribution.

## Performance gate

Open `benchmark.html` on the same origin to measure a scripted native scroll through the live feed. Record device, browser, refresh rate and throttling with the output. Target a mid-range Android phone on 4G and a 2019-class laptop. Target 60 fps, below 1% janky frames, LCP below 2 s, INP below 100 ms and near-zero CLS. The harness measures scroll frame intervals and mounted cards only. Run real-device tests and 5–8 developer sessions before treating Phase 1 as accepted.

## Production milestones

Replace fixtures with curated, permissioned assets and cursor-based API delivery. Add responsive CDN media, capped hover clips, server-rendered shot routes, CI browser performance checks and field Web Vitals. The MVP adds accounts, synced collections, submissions, a separate preview origin, capture workers, moderation and reports. Publish source only with creator permission or a recorded compatible license. External inspiration gets attribution and a link. Accept no third-party executable submissions in this prototype. Private beta adds semantic discovery, ranking and analytics. The launch catalog target is 2,000+ approved shots.
