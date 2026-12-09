# AZBOT Failure Mode / Recovery Matrix
Status: planning. This is normative for execution engineering and test coverage.

| Scenario | Detection | Trading action | Recovery | Must not happen |
|---|---|---|---|---|
| Invalid CA/public key | Decode/owner check | Reject before quote | User supplies corrected mint | Blind RPC or token trade |
| Unknown Token-2022 extension | Mint parser | Hard block | Independent compatibility review | Assume standard SPL semantics |
| Mint/freeze authority risk | On-chain flags | Explain risk; policy gate | Re-scan with slot evidence | Treat score as safety guarantee |
| Low/no liquidity | Pool state + executable sell quote | Block entry, alert exit risk | Re-evaluate depth | Promise SL guaranteed execution |
| Stale quote | quote expiry/slot/freshness | Requote and revalidate risk | Bounded fresh quote | Sign old minOut |
| Provider 429 / outage | Rate-limit/health checks | Pause new entries | Backoff and verified failover | Spam retries |
| Divergent RPC state | Slot/account comparison | Mark UNKNOWN, deny signing | Independent finalized on-chain check | Prefer whichever confirms profit |
| Duplicate API request | Idempotency key | Reuse same intent | Return canonical intent | Double buy |
| Duplicate stream message | Consumer inbox dedupe | No second state transition | Replay from checkpoint | Duplicate fill |
| Blockhash expired before signing | lastValidBlockHeight | Rebuild with fresh authorization | Resimulate and revalidate | Reuse expired tx |
| Timeout after submit | signature state unknown | Block duplicate intent | Poll same signature, inventory reconcile | Blind resubmit |
| Tx accepted, not confirmed | Network status | Pending/UNKNOWN | Track to finality/expiry | Call FILLED |
| Confirmed failure | On-chain meta.err | FAILED, release reservation | Review policy, explicit new intent | Synthesize success |
| Partial amount/fee mismatch | Token account deltas | Reconcile actuals | Investigate, preserve audit | Book quote as actual fill |
| Account closure/rent changes | Lamport and token deltas | Separate rent from trading PnL | Accounting reconciliation | Treat rent as swap proceeds |
| Stop loss triggered, no route | Exit quote missing | Alert FAILED_EXIT/EXIT_UNAVAILABLE | Bounded monitor + manual control | Mark position sold |
| Feed disconnected while position active | subscription gap | Halt new entries; existing exit policy explicit | Replay slots and resync | Fake accurate high-water mark |
| Strategy worker crash | heartbeat + pending intents | Freeze if uncertain | Restore from durable state | Restart buys from memory only |
| Redis reset | Cache cold | Rehydrate from DB, fail closed | Restore locks with DB fencing | Trust cache as ledger |
| DB unavailable | Health check | Disable new mutation/signing | Restore and reconcile | Continue orders without journal |
| Signing key misuse | policy mismatch | Deny, incident | Isolate and rotate | Allow arbitrary transfer |
| Admin auth/session compromise | MFA/session telemetry | Revoke and pause privileged changes | Incident/audit | Bypass risk constraints |
| Critical CI failure | GitHub check status | Block releases, not documentation | Fix CI / runner infrastructure | Assert unrun tests passed |

## Retry rules
Each retry must have a retry budget, jitter, timeout and operation-level idempotency. Transaction resubmission requires signature/blockhash checking and state reconciliation; never infer a new unique trade from an HTTP timeout.
## Order safety invariants
1. A unique economic intent is never executed twice due to transport or worker retries.
2. No order gets FILLED before on-chain settlement or explicit deterministic paper settlement.
3. No new entries while global pause or critical data stale flag is in force.
4. Signer policy checks every instruction, token/program allowlist and bounded spend.
5. Live mode remains disabled without owner approval.
## QA
For every row, create a named deterministic fixture and verify state transitions, audit event and UI copy.
