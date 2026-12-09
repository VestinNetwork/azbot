# AZBOT Visual Asset QA — 2026-12-09
## Scope
Repository asset pack in planning branch consists of scalable authored SVG vectors for brand, marketing graphics, risk illustration, semantic icons and optional motion. These are draft sources for review, not approved trademark or final production-optimized assets.
## Inventory crosswalk
- Brand: logo-primary.svg, logo-primary-light.svg, logo-horizontal-compact.svg, logo-mark.svg, logo-mark-square.svg, logo-monochrome.svg, wordmark.svg, favicon.svg.
- Illustrations: trading-flow.svg, token-risk.svg.
- Hero: landing-terminal.svg.
- Social: og-cover.svg.
- Icons: ca-scan.svg, risk-shield.svg, route-swap.svg, position-chart.svg, exit-target.svg.
- Animations: scan-pulse.svg, quote-route.svg.
## Semantic checks (source inspection)
- Every newly authored SVG includes a viewBox, accessible role/aria-label, semantic color values and no remote fonts/images/scripts.
- All mock market values and screens in hero/risk illustration are explicitly labeled illustrative or hypothetical.
- Light-background logo variant added. Favicon simplified for tiny scale.
- Animated assets are optional and should be replaced with static counterpart when reduced motion is requested.
## QA not yet performed
No browser render/screenshot comparison, optical 16px legibility test, contrast analyzer, SVG sanitizer pass, raster export QA, motion timing usability, actual trademark search or owner approval performed in GitHub connector environment.
## Production outstanding
Generate/rasterize PNG: apple-touch-icon 180, PWA icons 192 and 512, social og-cover 1200x630; export hero and risk illustrations to WebP as needed; generate optional Lottie JSON only if engineering decides it is necessary; validate motion reduced-motion fallback.
## Decision
Brand assets sources are READY_FOR_REVIEW; not fully signed off. AZ-002 implementation subtask done, acceptance blocked on owner visual review and production asset exports.
