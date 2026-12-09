# AZBOT Asset Manifest and Production Guidelines
## Identity
All assets are original AZBOT deliverables; logo mark is A+orbital target+ascending candles, not Solana official mark. Ensure no trademark confusion with DEX partners.
## Required files
| Asset ID | Target path | Format | Sizes | Where used |
|---|---|---|---|---|
| B01 | assets/brand/logo-primary.svg | SVG | scalable | landing header/footer |
| B02 | assets/brand/logo-mark.svg | SVG | scalable | nav/favicon |
| B03 | assets/brand/logo-monochrome.svg | SVG | scalable | print/accessibility |
| B04 | assets/brand/wordmark.svg | SVG | scalable | hero and docs |
| B05 | assets/brand/favicon.svg | SVG | scalable | browser |
| B06 | assets/brand/apple-touch-icon.png | PNG | 180x180 | mobile icon |
| B07 | assets/brand/icon-192.png | PNG | 192x192 | PWA |
| B08 | assets/brand/icon-512.png | PNG | 512x512 | PWA |
| S01 | assets/social/og-cover.png | PNG | 1200x630 | social preview |
| H01 | assets/hero/landing-terminal.webp | WebP | 1600x1000 | marketing hero |
| I01 | assets/illustrations/token-risk.webp | WebP | 1200x900 | scanner explanation |
| I02 | assets/illustrations/trading-flow.svg | SVG | scalable | how-it-works |
| A01 | assets/animation/scan-pulse.json | Lottie | optimized | loading / optional |
| A02 | assets/animation/quote-route.json | Lottie | optimized | landing / optional |
| C01 | assets/icons/ICON-CATALOG.md | Markdown | n/a | mapping UI icons |
## Icon set (Lucide compatible)
Navigation: layout-dashboard, scan-search, arrow-left-right, bot, wallet, chart-no-axes-combined, shield-check, settings.
Trading: search-check, badge-alert, droplets, chart-candlestick, timer, circle-check, circle-x, receipt, refresh-ccw.
Ops: activity, server, key-round, lock-keyhole, shield-alert, file-clock, logs, siren, flag.
Standard size 16/20/24, stroke 1.75-2, accessible labels, no different icon used for same action.
## Illustration directions
Hero: believable dashboard panels in midnight theme, realistic dimensions, no fake token profits, abstract network waves; dark negative space for text.
Risk: icon-coded authority, liquidity and concentration with evidence callouts.
Trading flow: six nodes, mint -> scan -> risk -> quote -> sign -> settle; annotate signing controlled.
## Production acceptance
Prefer SVG vector source with editable paths, responsive icon and light/dark variants, contrast tested, source licensing recorded, optimize images and remove metadata. Avoid copyrighted third-party marks unless license and attribution confirmed. Asset not created yet must remain marked PENDING, never claim it exists.
## Current status
SVG identity primitives are provided in assets/brand. PNG/social/hero illustration and animation renders remain PENDING until deliberately produced and QA-reviewed. A concept image was generated in conversation separately; do not claim it is committed to the repository.
