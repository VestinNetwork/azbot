# REST and Streaming API Draft v0.1
Prefix /api/v1. Authenticated operations require sessions/token and RBAC; CSRF protection for cookie auth; rate limits; idempotency-key on mutations; chain/wallet scoping.
## Common response
Success: {data,meta:{requestId,serverTime,source,slot?,freshnessMs?}}. Error: {error:{code,message,details?,retryable},requestId}; no internal secret exposure.
## Routes
GET /health/live and /health/ready (internal access policy).
POST /tokens/analyze {mint,network:"solana"} -> token identity, flags, sources, risk.
GET /tokens/:mint/markets -> pools and route freshness.
POST /quotes {inputMint,outputMint,amountBaseUnits,slippageBps,mode} -> quoteId, route, minOutput, fee model, expiry.
POST /trade-intents {quoteId,walletId,side,strategyId?,mode} with Idempotency-Key -> intent, status; paper allowed by default.
GET /trade-intents/:id -> status, signature, events.
POST /trade-intents/:id/cancel -> cancellation only if not already final on chain.
GET /positions?mode=paper|live -> balance, cost basis, PnL, source freshness.
POST /positions/:id/exit-preview -> validated sell quote and fees.
POST /positions/:id/close -> new idempotent exit intent, not instantaneous fill.
GET/POST/PATCH /strategies; POST /strategies/:id/pause /resume.
GET /risk/status; POST /risk/pause-entries; POST /risk/request-unpause.
GET /wallets; POST /wallets/watch; POST /wallets/connect (challenge-based); no endpoint accepts seed phrase.
GET /audit/events (admin/read-only, pagination).
GET /ops/system (admin); POST /ops/incident (admin).
## Streaming
WS/SSE /events topics positions, trade-intents, risk, quote-status, system. Include seq, eventId, slot, observedAt, causationId; replay from cursor with authorization and backpressure.
## Contract rules
Validated Base58 addresses, integer strings for base units, pagination, OpenAPI as generated contract, schema versioning, tenant authorization, no undocumented admin override of risk engine.
## Test matrix
400 invalid mint, 401 unauthenticated, 403 permission, 409 duplicate/conflicting intent, 422 policy violation, 429 throttled, 503 stale providers. Duplicate Idempotency-Key must return same intent without duplicate submission.
