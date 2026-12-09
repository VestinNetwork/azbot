# Trading dApp — Full Page and State Specification
## App shell
Desktop left navigation: Overview, Token Scanner, Trading Terminal, Strategies, Positions, Orders, Wallets, Risk Center, Analytics, Settings, Help. Top bar: network, connection health, mode PAPER / LIVE (live initially disabled), notifications, wallet, profile. Small-screen uses drawer with preserved accessibility.
## Overview
Portfolio snapshot (paper vs live clearly separated), active positions, exposure, risk budget, alerts, recent activity, feed freshness and system status. No ambiguous fiat valuation: show price source and timestamp.
## Token Scanner /tokens
Mint input with paste, validation, source chain indicator, token program, symbol/name metadata with untrusted warning, authorities, Token-2022 extensions, holder concentration, liquidity/route availability, deployer signals, red flags and evidence links. Hard-block reasons primary.
States: empty, loading, partial data, scanned, blocked, stale data, provider unavailable.
## Trading Terminal /trade
Search/paste mint; chart and pool selector; order panel Buy/Sell, input SOL/token, quote currency, amount, slippage cap, estimated output, fees, price impact, quote timestamp, simulation, approval; strategy preset. Live buy button disabled until gate approved. Explicit confirm modal with trust boundaries.
## Strategies /strategies
List, create, duplicate, pause and archive. Rule editor: entry gate, min liquidity, age, max price impact, position sizing, take profit, stop loss, trailing, timeout, max daily loss, cooldown and paper/live eligibility. Show a rule conflict checker and deterministic preview.
## Positions /positions
Active and closed tabs, mint, size, cost basis, oracle/quote valuation, liquidity/exit availability, realized/unrealized PnL, fee, stop levels, action menu with explicit close approval. Detail page has complete event timeline and fill receipts.
## Orders /orders
Intent ID, state, signature, provider, route, quoted vs actual amounts, blockhash, expiry, slippage, fee and error reason. Dedicated UNKNOWN status for ambiguous confirmation.
## Wallets /wallets
Connect wallet, read-only watchlist, account balances, authorized signer mode, funding/withdrawal policy info. No seed phrase collection. Network badges and account owner checks.
## Risk Center /risk
Global kill switch, wallet exposure, strategy exposure, loss thresholds, stale data incidents, token denylist, signer policy status, actionable alerts and audit links.
## Analytics /analytics
Trade journal, drawdown, slippage, fill ratio, win rate, fee decomposition, strategy comparisons and export. Paper vs live separated.
## Settings
Locale, timezone, fiat display, alert channels, quote validity, UI density, API credential management with redacted values, sessions.
## User journeys to test
First scan, blocked scan, paper entry, TP exit, failed exit, restart recovery, stale feed stop, revoke session, denied admin access.
## Design requirements
All numeric amounts specify units and decimals; date/time show timezone; statuses not color-only; mobile tables horizontally accessible; keyboard chart alternatives; no unsafe defaults.
