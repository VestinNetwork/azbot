# Risk Engine Specification
## Fail-closed decision
Output {allowed:boolean,hardBlocks:string[],warnings:string[],score?:number,policyVersion:string,evidence[],timestamp,expiresAt}. Hard blocks always override aggregate score. Scores are informational not safety guarantees.
## Token checks
Proper public key/owner, mint decimals/program, mint/freeze authorities, Token-2022 transfer fee/transfer hook/permanent delegate/confidential-transfer/non-transferable/default frozen state (handle according to actual extension semantics), pool program allowlist, liquidity/exit quote, concentration, deployer clues, holder activity and trade quality.
## Account and market checks
Max position input amount, per-token concentration, max outstanding intents, max daily notional, max realized+unrealized daily drawdown, minimum SOL fee reserve, maximum slippage/price impact, freshness window, congestion ceiling, wallet and program allowlist, cooldown, loss streak.
## Decisions
DENY when invalid mint, unsupported critical extension, insufficient funds/fees, missing valid route, stale critical data, kill switch, failed policy version, signer unavailability, unauthorized live mode.
REVIEW when concentration/market anomaly occurs without a deterministic hard block.
ALLOW when all mandatory checks pass; the strategy still decides whether to enter.
## Example policy (paper only)
Order 0.05 SOL, 3 concurrent positions, 1% max configured slippage, 1% max estimated impact, 3% daily halt, minimum hypothetical verified liquidity $50k. These are test fixtures, not recommended parameters for real capital. Require calibration by liquidity class and live fills.
## Position risk
Policy dimensions independent of signal quality; apply budget at intent creation and again before signing. Reserve exposure for pending orders, release on confirmed failure or reconciled settlement, not on mere timeout.
## Exit safety
Stop loss and trailing stop are triggers not guaranteed execution prices. If no route exists, preserve UNKNOWN/FAILED_EXIT state, alert and retry according to bounded policy; never mark position closed.
## Kill switch
States ENABLED, PAUSE_NEW_ENTRIES, STOP_ALL_SIGNING. Pre-approved emergency exit policy can override entry pause only within owner-approved bounds. Audit all changes.
## Tests
Boundary values for every numeric limit, out-of-order events, duplicate intent, stale quote, missing pool, token extension hazards, market crash, null/NaN prices, decimal overflow, bypass attempt.
