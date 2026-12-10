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

## Component seed library

Open **Component lab** in the gallery to review Batch 1. Its ten MIT-licensed button and switch studies have a separate manifest from the original CC0 atlas. The checked-in review build also runs on a static host.

From the repository root, use Node 22, run `npm ci`, then `npx playwright install chromium ffmpeg`. Run `npm run dev` for the Vite, React and TypeScript review app. Run `npm start` to open the gallery with the built review app. If testing with an installed Chrome binary, set CHROME_PATH to its executable.

### Add a shot

1. Add index.html, style.css, script.js and meta.json under shots/category/slug. Import a family token sheet from packs/ in style.css. Give each shot keyboard controls, an explicit reduced-motion state, and a demo loop enabled by ?demo=1.
2. Run `npm run validate`, `npm test`, `npm run capture`, then `npm run perf`. The checks cover offline bundles, the 30 KiB limit, schema, originality fields, keyboard access, reduced motion and serious/critical axe findings. Capture produces a static PNG and a roughly four-second WebM per shot. Performance records frame intervals and Playwright traces during a scripted interaction and scroll.
3. Run `npm run build` to regenerate manifest.json, portable standalone.html files and the review app. Ingest reads the manifest for metadata, screenshot and clip paths, dimensions, and sampled colors. Each standalone file embeds its pack, behavior and MIT notice. Recheck on representative hardware before accepting the production frame-rate budget.