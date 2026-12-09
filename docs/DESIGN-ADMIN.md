# Administrator Console — Full UI Blueprint
## Separate trust domain
Private /admin route, privileged RBAC and MFA. Admin authorization never conveys possession of wallet keys. Expose health and limited policy controls, not arbitrary fund transfers.
## Shell
Navigation: System Overview, Users & Roles, Trading Operations, Risk Policies, Token Flags, Integrations, Transaction Monitoring, Incidents, Audit Log, Feature Flags, Data Retention, Settings.
## System Overview
RPC latency, last slot, stream staleness, queue lag, reconciliation backlog, error rates, signing service health, kill switch state, deployment version.
## Users and Roles
List, invitation, role assignment, session revocation, MFA policy, user security history, least privilege.
## Trading Operations
Aggregated order statuses by venue and queue; stuck/unknown orders; safe replay investigation; repair action must be explicit and idempotent; dry-run preview before any remediation.
## Risk Policies
Editable thresholds with two-step approval where appropriate, version history, diff viewer, rollback; global pause is available, unpause demands authorized reviewer.
## Token Flags
Source provenance and severity, blocklist with evidence, expiry and reviewer. Unverified supplier assertions labeled.
## Integrations
RPC endpoints, latency, quotas, backoff, provider keys status (never reveal values), fallback order, health.
## Incidents
Severity, owner, started/resolved, timeline, impacted wallets/orders, mitigation, postmortem link and runbook.
## Audit Log
Append-only with actor, scope, action, resource, before/after summary, request ID, timestamp and evidence. Filter/export with privacy redaction.
## Feature Flags
Paper-only default, per-environment, audited enable/disable. Cannot flip LIVE without distinct human policy gate.
## UX states
Empty, loading, partial, degraded, failed, forbidden, read-only maintenance. Dangerous action requires impact summary, confirmation and reason.
## Assets
icons/system-health, users, shield, wallet, rpc, audit, incident, flag; charts for latency and reconciliation; no illustrative performance that resembles verified live returns.
