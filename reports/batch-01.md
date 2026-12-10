# Batch 1 review

Six button studies and four switches in ten style families. Open **Component lab** from the Frameboard home page after running `npm start`. The review app supports category, family and tier filtering, sandboxed previews, viewport and theme toggles, and source copying.

| Shot ID | Style family | Signature idea | Est. cost | Frames over 25 ms / 94 | Capture |
| --- | --- | --- | --- | ---: | --- |
| proof-press | Risograph | Offset inks align on a numbered impression | Low | 1 | Poster and clip |
| fold-letter | Origami | Two folds seal a field letter | Low | 2 | Poster and clip |
| trace-route | Terminal | A tracer alternates between mirror routes | Low | 0 | Poster and clip |
| lens-mark | Prism glass | Split contours align around a pinned coordinate | Low | 1 | Poster and clip |
| pack-crate | Neo-brutalism | Three blocks stack before dispatch completes | Low | 0 | Poster and clip |
| orbit-log | Spatial depth | An orbital split action remembers the last entry type | Low | 0 | Poster and clip |
| reed-gate | Woodblock | Reeds part around the night-watch moon | Low | 1 | Poster and clip |
| pilot-latch | Hardware | A brass lever reveals the safety flag | Low | 2 | Poster and clip |
| seam-pass | Embroidery | A stitched perimeter closes into a check | Low | 0 | Poster only |
| afterimage | Dithered CRT | Two skewed rasters come into phase | Low | 2 | Poster and clip |

All ten passed schema and bundled-size validation, Playwright keyboard checks, and axe serious/critical checks at 375 and 1280 pixels with normal and reduced motion. Review UI checks covered category filtering, switch activation, dark theme, JavaScript source and Escape dismissal. Standalone sizes were 3,863–4,877 bytes including license, markup, style pack and behavior.

Frame timings are from a headless desktop Chromium scroll and interaction trace. The longest sampled interval was 191.63 ms on Pilot latch. Physical Android performance remains unverified. Cost is an implementation estimate. See [timing data](perf.json).

Automatic approval review interrupted the Windows capture process because an external Visual Studio telemetry endpoint could receive diagnostics. Seam pass has a live preview and screenshot. Its clip is outstanding. Batch 2 awaits design review.
