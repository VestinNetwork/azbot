# AZBOT Design Acceptance Matrix
Status: draft for owner review. Every route includes empty/loading/success/degraded/error states and a responsive/keyboard pass.

| Route/area | Must show | Disallowed behavior | Proof expected |
|---|---|---|---|
| / landing | Hero, feature overview, workflow, safety, roadmap, FAQ, footer, clear paper CTA | Fake partnerships, audited status, profit promises | Desktop+mobile screenshot and copy review |
| /app/overview | Paper mode, wallet/network, positions, exposure, event freshness | Mixing simulated and live balances | Snapshot state fixtures |
| /app/tokens | Mint parser, token program, authorities, liquidity source, risk evidence, freshness | Treating metadata as authority or safe score as guarantee | SPL and 2022 scenarios |
| /app/trade | Route quote, amount units, slippage, fees, min received, expiry, confirm | Pre-approving live signing | Order preview test |
| /app/strategies | Rule versions, limits, pause/resume, conflict disclosure | Strategy bypassing hard risk gates | Rule priority tests |
| /app/positions | On-chain vs paper ledger, exits, cost basis, unrealized PnL, source | Marking submitted trade as fill | Reconciliation UI scenario |
| /app/orders | Intent lifecycle, unknown/expired/failed states, signature links | Blind duplicate retry | Restart/timeout scenario |
| /app/risk | Kill switch, exposure, alerts, stale feeds, disabled live | Concealed trading hazards | Kill switch test |
| /app/analytics | Separate paper/live, slippage, fees, drawdown, export | Misleading profit curves | Accounting reconciliation |
| /admin | MFA+RBAC, infra health, queue lag, incidents, audit, risk policy versions | Raw key exposure or unrestricted fund transfer | Denied privilege tests |
| /app/settings | Locales, wallet connection, session controls, alerts | Seed phrase upload | Session/credential tests |

## Layout validation
- Target 1440, 1280, 768, 390, 320 viewport widths.
- No hidden controls behind nav/drawers; 44px targets; visible focus; charts accessible by summaries/table.
- Financial numbers always show units, rounding policy and timestamp. Status labels not conveyed by color alone.
- Network, PAPER/LIVE, and source freshness always visible in critical trade views.
- Disabled-live experience should explain why live execution is unavailable, without offering unauthorized bypasses.

## Asset wiring
Logo: assets/brand/logo-primary.svg and logo-primary-light.svg.
Icon: assets/brand/favicon.svg; optional raster derivatives after verified export.
Hero: assets/hero/landing-terminal.svg.
Risk: assets/illustrations/token-risk.svg.
Social: assets/social/og-cover.svg.
Trading flow: assets/illustrations/trading-flow.svg.
Semantic icons: assets/icons/*.svg.
No promised raster path should be marked existing before checked in or CI artifact reviewed.
