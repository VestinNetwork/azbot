# Paper Exit Rule Contract
Created on implementation/paper-foundation. This is an offline developer preview only.
## Endpoint
POST /api/v1/paper/strategy/evaluate Content-Type: application/json
Body:
```json
{"mint":"So11111111111111111111111111111111111111112","priceLamports":"300000000","takeProfitBps":2500,"stopLossBps":1200,"trailingStopBps":0}
```
Output is a hypothetical TAKE_PROFIT, STOP_LOSS, TRAILING_STOP or no-signal event and a PnL estimate in integer basis points. It does **not** sell automatically or monitor any market. No buy or sell order is submitted, no wallet connected, no Solana RPC used. For trailing stop, caller must provide a durable peakPriceLamports from a validated source in a future implementation. Current client fixtures are not trustworthy feeds.
## Production gap
True automatic exit requires fresh executable on-chain sell quote, risk policy, persisted high water mark, transaction execution policy, confirmation/reconciliation and failure alerts. None exist in this preview. Do not claim live auto sell.
