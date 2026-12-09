# Trading Engine and Transaction Lifecycle
## Contract-address interpretation
User-provided CA on Solana = token mint address; validate base58 and on-chain mint account, owner and extensions. A Solana token mint is not an EVM contract. Native SOL swap paths may involve wSOL.
## Quote
Use typed inputMint/outputMint/base-unit input amount, integer/BigInt units, chain-specific decimals. Persist route, source, minOutput, estimated fees/impact, quote timestamp/slot, expiry, policy version and request ID.
## Intent state machine
CREATED -> SCANNING -> DENIED or QUOTING -> QUOTED -> APPROVED -> BUILT -> SIGN_POLICY_OK -> SIGNED -> SUBMITTED -> OBSERVING -> CONFIRMED -> RECONCILED -> FILLED.
Exception states: EXPIRED, FAILED, CANCELLED, UNKNOWN; never infer success from API HTTP 200 or signature acceptance.
## Execution algorithm
1 Authenticate command; derive deterministic idempotency key and persist intent.
2 Revalidate token and strategy/risk version. Reserve wallet exposure.
3 Fetch fresh route and inspect program accounts.
4 Construct transaction; simulate where supported; validate all instructions and limits before signer.
5 Ask isolated signing service under policy. Paper mode uses simulated signer/ledger only.
6 Submit via configured provider once; track signature, lastValidBlockHeight, blockhash/slot.
7 On timeout, query existing signature and balances; do not blindly duplicate an intent.
8 Reconcile confirmed token balance deltas, actual fees, ATA rent effects and fills.
9 Update immutable journal and materialized positions.
## Auto exits
Position monitoring based on fresh executable sell quotes, not only display chart. TP/SL/trailing high-water mark durable across restarts; partial fill and fee handling; fail-closed on stale market; alert when exit impossible.
## Providers
Start Jupiter V2; define DexAdapter market/quote/build/submit/status; additional Raydium/Pump/PumpSwap adapters must pass contract tests. Custom block-engine routes require explicit TIP budget and landing verification.
## Accounting
Actual SPL deltas and SOL network fees, compute rent deposits/refunds separately. Account for Token-2022 transfer fees where applicable. Store cost basis policy by ADR; avoid floating point for token amounts.
## Recovery
Startup reconciles all nonterminal intents and wallet positions, rebuilds high-water marks, checks chain identity, closes gaps before new entry. Idempotent consumers and outbox transactions required.
