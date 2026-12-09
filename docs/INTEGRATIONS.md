# External Integrations / Version and Reliability Matrix
| Provider | Purpose | Planned mode | Verification |
|---|---|---|---|
| Solana RPC | account state, transactions, signatures | required | https://solana.com/docs/rpc |
| Solana WebSocket | account/log/slot/signature streams | required | https://solana.com/docs/rpc/websocket |
| Jupiter Swap V2 | routing and quotes/execution | primary | https://dev.jup.ag/docs/swap |
| Jupiter Token API | token metadata + supplementary intelligence | optional | https://dev.jup.ag/docs/tokens |
| Raydium | direct pool adapter | phase P7 | https://docs.raydium.io/ |
| Pump.fun / PumpSwap | bonding curve/pool adapter | phase P7 | https://github.com/pump-fun/pump-public-docs |
| Jito | optional low-latency submit | evaluated P7/P8 | https://docs.jito.wtf/ |
| Helius / Yellowstone | enhanced Solana streaming | optional | provider docs + quote |
## Vendor adapter contract
Typed request/response, precise base units, network identity, source slot, source timestamp, error taxonomy, user-visible freshness, rate-limit handling, retry-budget, endpoint version pin, authentication mode, observability.
## Provider changes
All endpoint URLs, auth pricing, availability, supported chain/program IDs and SDK version are implementation-time verification tasks. No hard-coded assumptions that API V2 remains unchanged. 
## Failure mode examples
429 -> backoff/jitter and halt new entries if quote stale.
5xx -> circuit break and failover only if compatible.
Unparseable tx/instructions -> hard deny signing.
Partial provider disagreement -> mark degraded, use independent verified on-chain state.
RPC finality lag -> expose pending/unknown, reconcile before duplicate.
