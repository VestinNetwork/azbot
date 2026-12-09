# Verification & QA Master Plan
## Test pyramid
Static/format/schema/secret scans; isolated unit/property-based tests; database integration with Testcontainers; mocked provider contract tests; Solana local validator/devnet integration; simulator/paper replay; Playwright E2E; stress/chaos; security and signer policy tests.
## Required test fixtures
Valid SPL token; invalid public key; unauthorized mint owner; mint/freeze authority; Token-2022 transfer fee/hook; unknown extension; liquidity drain; no swap route; stale quote; large price impact; RPC 429/500/timeouts; duplicate outbox message; partially submitted tx; blockhash expiration; delayed finality; signer refusal; crash between submit/confirmation; unconfirmed then later settled; daily loss and kill switch.
## Deterministic assertions
No duplicate funded intents; fail-closed on missing critical data; no blind signature success; no fill without evidence; cost basis is preserved; budgets restored correctly; replay yields same positions after restart; unknown orders remain visible.
## CI required
Lint, format, typecheck, unit and integration tests, build, dependency and secret scans, documentation links and schema check. Feature branches require review; failed checks block merge.
## Stage-specific tests
Planning: doc completeness, requirement traceability, paths, non-overlap of human gates and autonomous roles.
Paper: replay reports and risk controls.
Devnet: token program fixtures, signing contract and RPC state tracking.
Mainnet shadow: compare quotes and market feed results without signing.
Mainnet limited canary: only human-authorized, hard budget, supervision and rollback.
## Evidence
Store test command, environment, commit, timestamp, passed/failed, logs/artifact IDs and known caveats in PR + docs/autonomy/STATE.json. NEVER claim tests passed when no runtime was available.
## Minimum release conditions
All critical/high security findings remediated; kill switch drill succeeds; ledger reconciliation stable; backup restore works; provider outage test passes; threat model reviewed; human authorization recorded.
