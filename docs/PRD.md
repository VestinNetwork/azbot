# Product Requirements Document — AZBOT
Version 0.1 | 2026-12-09 | Status: proposed | Product: Solana address-based automated trading terminal.
## Problem
Solana users need one secure workflow to paste a token mint address, inspect contract and market risks, obtain a verifiable swap quote, optionally execute buy and manage automated exits, without managing multiple DEX integrations. Failure modes include misleading token metadata, liquidity withdrawal, duplicate orders, misleading PnL and key exposure.
## Product vision
A transparent, safety-first trading platform with traceable decisions, deterministic trading state, paper-first development, permissioned live execution, and clear execution receipts. Not a guaranteed-profit product.
## Personas
- Operator: owns wallet and defines strategy and risk limits.
- Analyst: scans tokens and reviews research without signing permission.
- Administrator: controls platform settings, incident management, tenant permissions; cannot extract signing secrets.
- Auditor: read-only access to immutable operational evidence.
## Goals / KPIs
G1: Analyze a Solana mint with provenance, freshness and risk reasons.
G2: Paper trading end-to-end with stateful entry/exit execution and actual-fee assumptions.
G3: Live small-size execution only after gated approval, with confirmed/reconciled fills.
G4: Auditable decision trail, safe retry semantics and kill switch.
Track quote-to-execution success, accidental duplicate orders (=0), reconciliation discrepancy, staleness, actual slippage, time-to-detection, failed-exit reasons, uptime, and paper/live tracking error. Do not promise return or win rate.
## Product modules — mandatory MVP
P0-01 Auth and RBAC; single-operator first with future multi-tenant boundaries.
P0-02 Wallet connect / watch-only and isolated server signing adapter (no plaintext secrets in browser).
P0-03 Token mint validation; Token Program and Token-2022 parsing.
P0-04 Authority, extensions, holder concentration, pool discovery and liquidity analysis with evidence.
P0-05 Jupiter quote, fee estimates, price impact, slippage ceiling and stale quote rejection.
P0-06 Strategy config: fixed amount / sizing caps; allowlisted assets; cooldown and time windows.
P0-07 Simulated paper buy/sell including fees, observed quote freshness, price impact and failures.
P0-08 Automated exit: stop loss, take profit, trailing stop, partial close, stale-data and no-route safety.
P0-09 Position/order/transaction state machine and on-chain reconciliation.
P0-10 Trading terminal dashboard, transaction receipts, risk center, operator activity logs and alerts.
P0-11 Kill switch, global/strategy/wallet exposure limits, daily loss cutoff, emergency halt.
P0-12 Admin health, config, permissions and audit; no unrestricted wallet transfers.
## Post-MVP modules
P1 Raydium adapter, Pump.fun bonding curve adapter, PumpSwap pools, new pool detection.
P2 Copy-trading watchlists, DCA, conditional orders, momentum signals, Telegram notifications, benchmarking.
P3 Multi-wallet/tenant support only after custody and compliance review.
## Primary journeys
J1 User pastes mint -> account ownership check -> pool routes -> risk evidence -> quote -> approve paper entry.
J2 Strategy triggers -> preflight hard blocks -> risk authorization -> quote verify -> prepare unsigned tx -> signing gate -> submit -> confirm -> reconcile -> position.
J3 Price change -> feed freshness -> exit trigger -> quote check -> risk-controlled sell -> confirm -> inventory reconcile -> realized PnL.
J4 RPC interruption -> mark data stale -> block new entries -> recover streaming gap -> reconcile -> resume only after gates pass.
J5 Emergency -> global kill switch blocks entries; exits require explicit configured policy and safe signing.
## Functional acceptance
Every user action provides a comprehensible status; invalid addresses rejected; quotes disclose age and min receive; no signature counts as a filled trade; every strategy decision has rule version and evidence; every outgoing transaction validated against allowlist and budget; max limits enforced server-side; PnL based on matched fills and actual fees; failed exits visible and alerted, never labeled successful.
## Nonfunctional acceptance
Strong authorization and input validation; at-least-once event delivery with idempotency; graceful provider failover; deterministic test fixtures; production observability; reproducible builds, pinned dependencies, rollback and disaster recovery. Latency and uptime targets must be empirically baselined in load testing, not invented.
## Explicit non-goals (initial release)
No arbitrage guarantees, no sandwich/MEV exploitation, no leverage/perps, no exchange custody for unreviewed end users, no token launch, no user funds pooling, no automatic mainnet authorization.
## Constraints
Mainnet transaction signing, deployment, paid service procurement, regulated/legal commitments and custody-policy changes require direct human approval. For US/EU/Indonesia market exposure determine legal requirements before public launch.
## Open product decisions
Business model (private tool vs SaaS), domains, custody model, brand final signoff, multi-user launch region, data provider budget, desired telemetry retention, notification channels. Defaults preserve safe single-operator paper mode.
## Release gates
R0 Docs + brand approval. R1 Offline simulation passes. R2 Devnet/local tests pass. R3 Mainnet shadow-paper evaluation passes. R4 security and operational review. R5 explicit authorization for constrained live canary.
