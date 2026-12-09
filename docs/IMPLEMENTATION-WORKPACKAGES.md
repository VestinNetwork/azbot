# AZBOT Autonomous Implementation Work Packages
This document organizes implementation into reviewable, testable increments. **All tasks below remain NOT_STARTED** until AZ-003 planning approval.

## Definition of a work package
One coherent change set including documented interface, typed code, deterministic tests, telemetry, security impact, changelog, checkpoint entry and PR. Never mark a package done merely because scaffolding exists.

## WP-101 Workspace + local infrastructure
Dependency: planning_approved=true with signoff reference.
Deliver: pnpm workspace, strict TypeScript, shared config, apps/web, admin, api skeleton, services/worker skeleton, local PostgreSQL/Redis Compose, lint/build/test CI.
Acceptance: clean install with lockfile, reproducible boots, no secrets, health/readiness tests; no on-chain trading paths.
Scope excluded: signer, live RPC broadcasts.
## WP-102 Identity, RBAC and audit
Dependency WP-101.
Deliver: session login, watch-only wallet identity, protected /admin route, audit log schema, role grants.
Acceptance: cross-tenant access denied; no seed phrase input; admin cannot access raw key material.
## WP-103 Persistence and event delivery
Dependency WP-101.
Deliver: migrations, trade_intents, quote snapshots, orders, fills, positions, risk events, outbox/inbox and idempotency constraints.
Acceptance: migrations reversible, concurrent duplicate intent test passes, event replay deterministic.
## WP-201 Solana mint inspection
Dependency WP-101.
Deliver: RPC client abstraction, SPL/Token-2022 mint decoder, authority and extension rules, token identity.
Acceptance: invalid/malicious mint fixtures blocked; unit precision exact.
## WP-202 Risk intelligence
Dependency WP-201, WP-103.
Deliver: pool discovery interface, liquidity evidence and risk report with hard block/REVIEW/ALLOW.
Acceptance: no score overrides hard deny; source and expiry visible; unsupported extension denied.
## WP-301 Quote and market feed
Dependency WP-201.
Deliver: Jupiter V2 versioned adapter, WebSocket polling fallback, typed quote, freshness tracking.
Acceptance: quote expiration, failure, 429 and source divergence fixtures pass; no signing.
## WP-302 Paper order engine
Dependency WP-301, WP-103, WP-202.
Deliver: paper fills, fee/slippage model, positions, journal, quote/market replay.
Acceptance: deterministic replay with no duplicates; paper label in all receipts.
## WP-401 Rule engine and exits
Dependency WP-302.
Deliver: fixed-CA entry, take profit, stop loss, trailing high-water mark, partial close, cooldown and kill switch.
Acceptance: gap/stale feed, no-route exits and restart tests; all triggers auditable.
## WP-501 Frontend and admin
Dependency WP-102, WP-202, WP-302.
Deliver: component library, landing, scanner, terminal, positions, strategies, risk, admin audit/ops.
Acceptance: UX-ACCEPTANCE-MATRIX requirements, 320/390/768/1280/1440 widths, WCAG 2.2 AA target.
## WP-601 Signing isolation (disabled)
Dependency WP-302, WP-401, independent security review.
Deliver: signer interface + sandbox policy tests without mainnet private keys, instruction inspection, explicit live-off flag.
Acceptance: malicious instruction rejected; no live tx possible in default config.
## WP-602 Live transaction pipeline (feature disabled)
Dependency WP-601, WP-301.
Deliver: build, simulate, sign only on approved isolated test env, submit, confirm, reconcile, timeout handling.
Acceptance: on-chain state authoritative; no duplicate intent; live enable path still requires new human approval.
## WP-701 Optional adapters
Dependency WP-602.
Deliver: Raydium/Pump.fun/PumpSwap version-pinned adapters and discovery mode, with contract test parity.
Acceptance: compatibility evidence and protocol upgrade/fallback runbooks.
## WP-801 Release hardening
Dependency core packages.
Deliver: incident drills, SLO baselines, cost controls, load/chaos/security review, backup/restore, release checklist.
Acceptance: evidence matrix complete; independent critical risk review.
## WP-901 Controlled mainnet canary (separate human gate)
Dependency WP-801 and distinct owner authorization.
Deliver: supervised bounded rollout plan and on-chain reconciliation.
Acceptance: permission names network, account, limits, duration, programs, operator and rollback; **never launched by LANJUT alone**.

## Work package selection
Choose earliest unblocked package by dependency graph, not lowest ID blindly. A blocking CI runner failure cannot be ignored for release, but docs work and local validation can progress. Every completed package updates docs/autonomy/STATE.json with exact checks executed.
