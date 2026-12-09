# AZBOT Design System v0.1
## Personality
Precise, trustworthy, high-contrast, professional trading technology; never imply guaranteed profit. Brand mnemonic: angular A / orbit / price bars. Prefer motion that communicates status, not gambling excitement.
## Colors
Surface midnight #080D17; elevated #111B2B; border #233149; primary text #F5F8FD; secondary text #96A6BD; neon mint #20E3B2; cyan #22C7F0; violet #9670FA; success #21C58B; caution #F6B84C; danger #F26670; disabled #5C708C. Profit/loss conveyed with plus/minus and labels, not color alone. High contrast for charts/tooltips.
## Typography
Inter or Geist Sans for body/UI (system fallback); JetBrains Mono for mint addresses, data and transaction identifiers. Desktop 14-16px body, compact 12px meta; headlines responsive, legible, no tiny critical disclosures.
## Layout and motion
12-col desktop grid with 24px gutters, max landing width 1280px; terminal density adjustable. Tablet collapses navigation; mobile charts stacked; minimum touch target 44x44. Motion durations 120-250ms, respect prefers-reduced-motion, no distracting infinite loops.
## Spacing and geometry
4px grid; spacing 4/8/12/16/24/32/48/64; radius 8 / 12 / 16px; subtle borders and one elevation level; chart crosshair and order states use consistent tokens.
## Core components
AppShell, Navigation, WalletBadge, CAInput, TokenIdentity, RiskFlag, RiskScoreEvidence, PoolLiquidityCard, QuotePanel, OrderPreview, OrderConfirmModal, PositionRow, StrategyEditor, PriceChart, EventTimeline, TransactionReceipt, ErrorState, KillSwitchControl, AdminAuditTable, EmptyState, Skeleton, Toast.
## State vocabulary
Draft, Validating, Scanning, Quoted, Blocked, Waiting Approval, Pending Signing, Submitted, Confirming, Reconciled, Filled, Partially Filled, Failed, Expired, Unknown. Unknown is never shown as successful.
## Interaction rules
Show network and paper/live mode at all times. Live mode visually unmistakable; irreversible action confirmation summarizes wallet, mint, amount, slippage, potential fees, and program target. Address display uses start/end truncation plus copy and full tooltip.
## Accessibility
WCAG 2.2 AA target, semantic forms, ARIA labels, keyboard navigation, focus indicators, screen-reader live updates without spam. Provide table view for charts and non-color performance indicators.
## Design QA
Review at desktop 1440, 1280, tablet 768, mobile 390 and 320 width, plus reduced-motion, dark-mode contrast, empty, loading, error, offline and stale-data states.
