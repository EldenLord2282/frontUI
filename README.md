# Frameboard

A web-first UI discovery workbench. This is the Phase 1 performance prototype from the Frameboard product plan. The feed groups 2,100 variants into 84 studies. Each detail offers 25 colorways with stable share links. Curated JavaScript powers the live controls and travels with the copied source. Variations are benchmark data, not independently curated submissions.

## Run

With Node 18 or newer, run `npm start` and open http://localhost:4173. Run `npm test` for catalog and layout invariants. The app also works on a static host. Hash routes allow direct links to each shot.

## Developer workflow

Discover a shot, search by title, category, color or technology, open its preview, resize it, inspect and copy the standalone HTML, or save it to this browser. Keyboard shortcuts include Ctrl/Cmd+K for search, J/K for adjacent shots, S to save, C to copy, and Escape to close. The feed uses known heights, shortest-column packing, viewport windowing and native scrolling. Only the detail dialog mounts a opaque-origin sandboxed iframe with scripts enabled for bundled studies. The sample code is CC0; each detail includes its attribution.

## Performance gate

Open `benchmark.html` on the same origin to measure a scripted native scroll through the 2,100-variant stress fixture using the same feed renderer. Record device, browser, refresh rate and throttling with the output. Target a mid-range Android phone on 4G and a 2019-class laptop. Target 60 fps, below 1% janky frames, LCP below 2 s, INP below 100 ms and near-zero CLS. The harness measures scroll frame intervals and mounted cards only. Run real-device tests and 5–8 developer sessions before treating Phase 1 as accepted.

## Production milestones

Replace fixtures with curated, permissioned assets and cursor-based API delivery. Add responsive CDN media, capped hover clips, server-rendered shot routes, CI browser performance checks and field Web Vitals. The style atlas contributes 41 original studies across six material and motion families. Circular swatches support touch scrolling, arrow keys, and previous/next controls. Colors are sent into the active sandbox so interaction state survives a palette change.

The MVP adds accounts, synced collections, submissions, a separate preview origin, capture workers, moderation and reports. Publish source only with creator permission or a recorded compatible license. External inspiration gets attribution and a link. Accept no third-party executable submissions in this prototype. Private beta adds semantic discovery, ranking and analytics. The launch catalog target is 2,000+ approved shots.

## Illustrated and material studies

The two illustrated plates reinterpret the royal card and tiger references using original vector artwork. Sixteen animal studies explore movement, pattern and light. Thirteen texture packs let you toggle between a butterfly specimen and a journal layout. Copy a pack’s HTML and replace the contents of `.page-face` to apply the material to your own content.
