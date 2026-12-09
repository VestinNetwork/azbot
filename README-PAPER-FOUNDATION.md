# AZBOT — Local Paper Foundation Preview

**Not production. No live trading. No Solana RPC, keys, custody, signing or transaction broadcast.** This exists exclusively on the isolated implementation branch for review and gradual engineering.

## Requirements
Node.js 22 or later, no npm package installation needed.

## Start
```bash
npm run dev:api
# second shell
npm run dev:web
```
Open http://127.0.0.1:3000 locally. The API binds only to 127.0.0.1:4010.

## Test
```bash
npm run qa
```
Tests use node:test, and syntax checks use node --check. GitHub-hosted CI can only be declared passing after a successful run; existing Actions provisioning is blocked in issue #2.

## Functional demo
- Enter a Solana-looking mint address.
- Enter a manually selected hypothetical price and SOL amount.
- Click Simulate Buy (paper). Order is recorded in memory; no swap.
- View simulated positions and use Sell All (paper).
- Inspect risk center; pause stops further buys.
- Use POST /api/v1/paper/strategy/evaluate to inspect simulated exit rule signals.

### API example
```sh
curl http://127.0.0.1:4010/api/v1/health
curl -X POST http://127.0.0.1:4010/api/v1/paper/buy \
  -H 'Content-Type: application/json' \
  -H 'Idempotency-Key: local-example-001' \
  -d '{"mint":"So11111111111111111111111111111111111111112","amountLamports":"100000000","priceLamports":"200000000","tokenDecimals":9}'
```
Important: data resets when API restarts. All orders and prices are simulated; do not infer real order profitability.

## Engineering boundaries
The planned production stack remains a separated TypeScript monorepo using durable PostgreSQL-ledger and Solana/Jupiter integrations. This preview exists to validate UI behavior and risk interfaces without external dependencies. Do not deploy or expose the unauthenticated API publicly. Planning PR #1 requires owner review; implementation PR #3 is draft.
