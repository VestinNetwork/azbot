# Operations Runbooks and SLO Discovery
## Core dashboards
Quote freshness; RPC success/finality; stream slot lag; intent lifecycle by state; signer denials; wallet exposure; reconciliation mismatches; high watermark and stop triggers; queue lag; position valuation source; config changes.
## Runbooks
### Stale or missing market data
1 Pause new entries; 2 mark status degraded; 3 inspect provider lag and slots; 4 switch validated endpoint or replay gap; 5 reconcile before unpausing; 6 document incident.
### Submitted transaction with unknown status
1 Identify original signature and blockhash; 2 query multiple trusted RPC sources; 3 inspect wallet deltas; 4 continue tracking until final state; 5 never submit duplicate economic intent; 6 file incident if indefinite.
### Suspicious signing request
1 Deny and quarantine; 2 block strategy/credentials; 3 audit transaction bytes and policy mismatch; 4 rotate affected secrets if necessary; 5 escalate to authorized operator.
### Risk kill switch
1 Set durable PAUSE_NEW_ENTRIES; 2 verify signer respects gate; 3 inventory pending orders; 4 reconcile; 5 allow only pre-approved exits; 6 require operator-authorized unpause.
### Provider outage
Fail closed on unsupported quotes, alert, inspect rate limits and health, compare with independently grounded data; do not bypass limits.
### Database recovery
Stop writes, ensure signing paused, restore verified backups, replay event journal, reconcile chain state before enabling entry.
## Alert tiers
P0 signing policy breach or unbounded risk; P1 reconciliation corruption, missing stop triggers, network instability; P2 stale dashboard/analytics; P3 cosmetic UI.
## Postmortem
Timeline, root cause, detection gap, risk impact, prevention, owner and verified remediation. Never delete failed order records.
## SLOs
Discover baseline in load tests; define targets for fresh quote age, data gap recovery, API reliability, fill reconciliation delay and operator alert time only from measured behavior.
