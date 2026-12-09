# AZBOT Domain Event Catalog
Version 0.1 | Planning contract | All examples use PAPER mode unless separately approved.

## Event envelope
Each event persisted in an append-only outbox and published asynchronously:
```ts
type EventEnvelope<T> = {
  eventId: string; eventType: string; schemaVersion: 1;
  aggregateId: string; aggregateVersion: number;
  correlationId: string; causationId?: string;
  tenantId: string; walletId?: string;
  mode: "paper" | "live";
  occurredAt: string; observedAt: string;
  sourceSlot?: string; producer: string; payload: T;
};
```
Use UTC ISO8601 strings, monotonic aggregate versions and on-chain integer quantities serialized as decimal strings. Never use floats for token amounts. Avoid logging private key material or credentials.

## Catalog
| Event name | Producer | Required payload | Consumer(s) | Idempotency boundary |
|---|---|---|---|---|
| TokenScanRequested | API | mint, network, requestId | intelligence | user+request ID |
| TokenScanCompleted | intelligence | mint, programId, reportId, expiresAt | risk, UI | reportId |
| TokenScanRejected | intelligence | mint, reasonCode | UI, audit | reportId |
| MarketQuoteRequested | strategy/API | mintIn, mintOut, amountBaseUnits, slippageBps | quote adapter | quoteRequestId |
| MarketQuoteReceived | quote adapter | quoteId, source, slot, minOut, expiresAt, routeHash | strategy, risk | quoteId |
| MarketQuoteInvalidated | quote adapter/risk | quoteId, reasonCode | strategy, UI | quoteId+reason |
| TradeIntentCreated | API/strategy | intentId, side, walletId, policyVersion, mode | risk, ledger | tenant+idempotencyKey |
| TradeIntentDenied | risk | intentId, denyCodes, policyVersion | UI, ledger, audit | intentId+version |
| ExposureReserved | risk | reservationId, intentId, maxSpendBaseUnits | execution, ledger | reservationId |
| TradeBuildRequested | execution | intentId, quoteId, allowedProgramIds | adapter | intentId |
| TradeBuilt | adapter | intentId, instructionHash, lastValidBlockHeight | signer policy | intentId+txVersion |
| SigningDenied | signer | intentId, policyReason | execution, audit | intentId+txVersion |
| TradeSubmitted | execution | intentId, signature, blockhash, submittedAt | reconciliation | signature |
| TradeSubmissionUnknown | execution | intentId, signature?, reasonCode | reconciliation | intentId+attempt |
| TradeConfirmed | reconciler | intentId, signature, slot, confirmationLevel | ledger | signature+slot |
| TradeFailed | reconciler | intentId, signature?, errorCode | ledger, risk | intentId+terminalVersion |
| FillReconciled | reconciler | intentId, signature, actualIn, actualOut, feeLamports, slot | positions, audit | signature+fillIndex |
| ExposureReleased | risk | reservationId, amountBaseUnits, releaseReason | ledger | reservationId+reason |
| PositionUpdated | ledger | positionId, quantityBaseUnits, costBasis, asOfSlot | UI, strategy | positionId+version |
| ExitRuleTriggered | strategy | positionId, ruleId, observedPrice, sourceSlot | trade intent API | positionId+ruleActivation |
| ExitUnavailable | strategy/risk | positionId, reasonCode, staleSince | alerts, UI | positionId+incident |
| FeedStale | market data | provider, lastSlot, ageMs | risk, UI | provider+epoch |
| FeedRecovered | market data | provider, recoveredSlot, gapReplayed | risk, UI | provider+epoch |
| RiskPolicyChanged | admin | oldVersion, newVersion, actorId | risk, audit | newVersion |
| KillSwitchChanged | authorized admin | previousState, nextState, actorId, reason | executor, audit | policyVersion |

## Consumer contract
- Inbox table has unique (consumer, eventId) and guards aggregateVersion.
- Outbox insert and domain transaction commit atomically; any retried deliverable is at-least-once, not exactly-once.
- Consumers ignore already-applied eventId but must detect incompatible payloads, data gaps and outdated policy versions.
- Only the reconciliation service creates FillReconciled from verified settlement.
- Paper and live ledgers never merge; UI always labels mode.
- Emit order status UNKNOWN if chain status is uncertain; no fabricated fill.
- Event schemas are versioned and backward-compatible until migration window closes.
- Personal information must be redacted from event payload and logs.

## Contract test cases
Duplicate events, reordered events, delayed confirmation, missing source slot, invalid decimal string, max base-unit integer, different quote after risk authorization, stale policy revision, message poison, replay after crash, and cross-tenant spoofing.
## Evidence expectation
Each event contract maps to schema fixtures and integration tests before implementation is marked done.
