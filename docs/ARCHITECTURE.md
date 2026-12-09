# System Architecture
## Design principles
Event-driven where warranted, modular boundaries from day one, separate trust zones, no synchronous distributed transaction assumptions, source-of-truth on-chain for balances and settlement. Avoid premature microservices.
## C4 overview
Browser -> Web Next.js -> API NestJS/Fastify -> PostgreSQL. API publishes intent to durable queue -> Strategy Worker -> Risk Engine -> Execution Worker -> Solana RPC/Jupiter -> Settlement/Reconciliation Worker -> PostgreSQL -> WebSocket events -> Browser.
Market Data Worker -> RPC subscriptions/stream provider -> normalized market stream -> strategies and monitoring.
Admin UI -> private RBAC API -> operational configuration/audit, no raw key access.
Signing process -> isolated key service/KMS with bounded policy; unavailable during paper mode.
## Workspace
apps/web, apps/admin, apps/api, apps/telegram (future)
services/market-data, token-intelligence, strategy-engine, risk-engine, trade-executor, reconciler, notifications
packages/shared, config, db, solana, dex-jupiter, dex-raydium, dex-pump, dex-pumpswap, ui, observability
infra/docker, infra/kubernetes (later), scripts, docs, tests.
## Bounded contexts
Token Intelligence: mint facts, authorities, verified pools, risk evidence.
Market Data: observed quotes, slots, source and freshness, price estimates.
Strategy: rule versions, entry/exit intents, throttles.
Risk: deny by default, budgets, limits, sign-off states, kill switch.
Execution: idempotent intent -> quote -> build -> policy verification -> sign -> submit; never assumes submission means success.
Settlement: signature tracking, fills, fees, token balance deltas, compensation/alert on uncertainty.
Accounting: FIFO or weighted-average selection ADR, realized/unrealized PnL, fee currency normalization.
Identity: least-privileged sessions, role grants, action/audit chain.
## Order state model
CREATED -> PRECHECK -> QUOTED -> AUTHORIZED -> BUILT -> SIGNED -> SUBMITTED -> CONFIRMED -> RECONCILED -> FILLED.
Alternative terminal states REJECTED, FAILED, EXPIRED, CANCELLED. SUBMITTED may become UNKNOWN until reconciliation; never resend blindly.
## Data and infrastructure
PostgreSQL authoritative storage; Redis for cache/lock only (not financial source of truth), durable outbox/inbox for reliable events. Strongly consider a proper queue before scaling to multiple executor nodes. Every message includes correlationId, intentId, idempotencyKey, policyVersion and event schema version.
## Security boundaries
Web cannot access server signer; API cannot bypass risk gateway; executor cannot move unrestricted funds; signer revalidates instructions, destinations, token/program IDs, SOL budget, expiration, and policy signature. Treat third-party SDK, RPC and API responses as untrusted.
## Reliability
Provider timeouts -> circuit break and data-stale flags; reconnection with slot checkpoints and replay; transaction retries by signature/status and safe rebuild rules. Reconcile positions after process restart. Hard stop on contradictory provider data.
## ADR policy
Architecture changes require new docs/adrs/ADR-NNNN-title.md: context, options, decision, consequences, safety and rollback.
