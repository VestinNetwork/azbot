# AZBOT Visual Asset QA — 2026-12-09
## Provenance
All canonical source vectors are on `planning/azbot-product-blueprint`. Export code introduced in `scripts/export_brand_assets.py`, with CI `.github/workflows/brand-assets.yml`.
## Existing committed source
Brand: logo-primary, logo-primary-light, logo-horizontal-compact, logo-mark, logo-mark-square, logo-monochrome, wordmark and favicon.
Visuals: landing-terminal.svg, token-risk.svg, og-cover.svg, trading-flow.svg.
Icons: ca-scan.svg, risk-shield.svg, route-swap.svg, position-chart.svg, exit-target.svg.
Motion: scan-pulse.svg, quote-route.svg.
## Automated export checklist
- [x] Exact SVG source -> PNG/WebP export implementation defined
- [x] Expected six raster deliverable names, sizes and formats encoded
- [x] Reject executable/external SVG references, enforce accessible SVG name and viewBox
- [x] Post-export image format and pixel-dimension assertions added
- [x] GitHub Actions QA artifact upload configuration added
- [ ] GitHub Actions successful run verified
- [ ] Binary assets uploaded or committed to branch after review
## Manual review outstanding
- [ ] Image rendering inspected at mobile/app icons and hero/social sizes
- [ ] Contrast/cropping and font consistency checked
- [ ] SVG sanitizer verification and browser compatibility
- [ ] Reduced motion fallback checked
- [ ] Trademark and ownership review
- [ ] Explicit product-owner approval of logo/design
## Decision
AZ-002 source work and export automation are implemented. AZ-002 remains IN_REVIEW, not DONE. Coding remains prohibited until separate AZ-003 approval.

## 2026-12-09 CI diagnosis update
- Runs 48329190684, 48329793341, 48330441854 and 48330509664 all failed.
- Job 148397395951 from run 48330509664 had zero allocated runner (runner_id=0), blank runner_name and steps=[]. These failures occurred before any script step started and cannot establish whether SVG validation or image rendering works.
- One check annotation exists but cannot be retrieved by current GitHub connector. Account billing, Actions policy and platform incident remain possible; exact account root cause NOT VERIFIED.
- Infrastructure blocker: https://github.com/VestinNetwork/azbot/issues/2
- Do not report image exports as generated or tested until successful local render or CI artifact is observed.
