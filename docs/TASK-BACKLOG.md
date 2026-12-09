# Implementation Ticket Template and Initial Backlog
Tickets should be independently testable and small enough for one autonomous work session.
## Template
ID; title; prerequisite; owner role; inputs; exact changed paths; implementation steps; acceptance; security impact; test evidence; rollback; status.
## Priority tickets
- AZ-000 Bootstrap empty repository documentation branch. Acceptance: default branch README created; planning branch exists. STATUS DONE.
- AZ-001 Full product plan. Acceptance: PRD/SCOPE/roadmap/API/data/security/design/testing docs versioned. STATUS IN_PROGRESS.
- AZ-002 Brand review. Acceptance: logo variations, contrast checks, favicon and social previews accepted. STATUS NEEDS_REVIEW.
- AZ-003 Approve planning baseline. Acceptance: product owner gives explicit go-ahead for coding. STATUS BLOCKED_APPROVAL.
- AZ-101 Monorepo bootstrap. Depends AZ-003. Acceptance: strict TS workspace, deterministic install, lint/test/build green. STATUS NOT_STARTED.
- AZ-102 API skeleton. Depends AZ-101. Acceptance: health, OpenAPI, request validation, error envelope, RBAC stubs. STATUS NOT_STARTED.
- AZ-103 DB migrations. Depends AZ-101. Acceptance: orders/intents/positions audit relations and reversible migration. STATUS NOT_STARTED.
- AZ-201 Token mint parser. Depends AZ-102. Acceptance: token owners and extensions parsed; invalid/malicious fixture rejection. STATUS NOT_STARTED.
- AZ-202 Token risk engine. Depends AZ-201. Acceptance: fail-closed hard block and explainable report. STATUS NOT_STARTED.
- AZ-301 Jupiter quotes. Depends AZ-201. Acceptance: quote validity, fee fields, staleness tests, no signing. STATUS NOT_STARTED.
- AZ-302 Paper fills. Depends AZ-301. Acceptance: reconciled ledger with deterministic fees/slippage. STATUS NOT_STARTED.
- AZ-401 Signing service design. Depends AZ-202/AZ-302. Acceptance: no key disclosure, policy-based signing tests. STATUS NOT_STARTED.
- AZ-402 Live execution adapter. Depends AZ-401. Acceptance: idempotency and blockhash/failure test; feature flag OFF. STATUS NOT_STARTED.
- AZ-501 Strategy & exit rules. Depends AZ-302. Acceptance: TP/SL/trailing determinism and no-route safeguards. STATUS NOT_STARTED.
- AZ-601 Terminal UI. Depends AZ-102/302. Acceptance: scanner, risk indicators, paper orders, keyboard/A11y. STATUS NOT_STARTED.
- AZ-701 Multi-DEX adapters. Depends AZ-402. Acceptance: adapter contract/per-provider tests. STATUS NOT_STARTED.
- AZ-801 Mainnet shadow and threat review. Depends all critical phases. Acceptance: report and approval request, no automatic live entry. STATUS NOT_STARTED.
## Ticket execution rule
Choose earliest unblocked task; derive changes from requirements, add tests before marking done; update docs/autonomy/STATE.json; no silently invented evidence.
