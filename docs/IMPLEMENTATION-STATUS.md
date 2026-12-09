# AZBOT Implementation Status
Branch: implementation/paper-foundation (separate from unapproved planning PR).
Scope: PREVIEW / DEV-ONLY / PAPER MODE. This branch is NOT mainnet-ready, NOT a production deployment and NOT a valid replacement for the approved architecture.

## Built in this engineering slice
- Zero-dependency Node.js 22+ development API, bound to 127.0.0.1, with no wallet credential acceptance, real RPC or signer.
- Core deterministic simulated buy/sell engine with integer base units, fixed simulated fee, order sizing, daily spend cap, max open positions, idempotency, position accounting and paper kill switch.
- Responsive dark-mode trading dashboard including paper buy form, positions, sell action, orders, local risk pause and simulated-only disclaimers.
- Native node:test suites for core invariants, API response, idempotency, origin and credential rejection.
- Deliberately memory-only state: restarting the API resets demo account and all positions. No claim of persistent accounting.

## Gaps, NOT DONE
- TypeScript strict production monorepo and pnpm workspace (WP-101 target).
- Authentication, tenancy, PostgreSQL persistence, durable outbox, proper public API authorization.
- Real Solana SPL/2022 mint decoder, on-chain RPC, Jupiter quote, DEX integration.
- Server-side price validity, genuine risk evidence, fee models and quote freshness.
- Production wallet and signer, live transactions, token transfers.
- CI checks (GitHub Actions runner issue #2), browser screenshot QA, deployments, legal/custody review.
- Manual brand approval and planning PR approval.

## Run locally
```sh
node --version # Node.js >=22
npm run dev:api
# separate terminal:
npm run dev:web
# visit http://127.0.0.1:3000
npm run qa
```
No `npm install` required for the dev-only prototype. No accounts or keys required.

## Safety invariants
Not connected to Solana, no private keys, no network broadcast, no profit claim. API is loopback-only and unauthenticated, so DO NOT deploy on a public interface. Manual price input is hypothetical. Paper balances reset on restart. Signer and mainnet remains disabled.

## Approval boundary
This branch is a provisional isolated implementation response to operator's instruction to proceed toward completion; it does not change planning_approved=false, PR #1, or human review gates. Merging implementation into main requires the independent planning and code review signoff.

## Next work
Move to strict TypeScript monorepo, replace in-memory ledger with PostgreSQL, add authenticated API and event/outbox; maintain all paper-only defaults.

## Second slice: strategy signal
- `packages/core/strategy-engine.mjs` evaluates TAKE_PROFIT, STOP_LOSS and TRAILING_STOP against manually supplied simulated prices, using integer arithmetic.
- `POST /api/v1/paper/strategy/evaluate` returns a signal only; it does NOT execute a trade or subscribe to a market price.
- `tests/strategy-engine.test.mjs` includes boundary and adverse scenario fixtures.
- GitHub workflow `.github/workflows/paper-foundation.yml` added; successful runner execution NOT_YET_VERIFIED because issue #2 persists.
