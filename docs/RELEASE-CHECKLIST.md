# Release, Signoff and Evidence Checklist
## Planning gate
- [ ] PRD vision, personas, acceptance and scope reviewed
- [ ] Architecture and ADRs accepted
- [ ] UX screens and edge cases approved
- [ ] Security, custody and legal decision recorded
- [ ] Brand logo and copyright cleared
- [ ] Implementation budget/provider choices reviewed
- [ ] Owner explicitly approves moving from docs-only to coding
## Development gate
- [ ] Static checks, tests, SBOM, vulnerabilities, no secrets
- [ ] Risk invariants and order reconciliation pass
- [ ] Design E2E and accessible states pass
- [ ] Clear docs, support plan, runbooks and backup
## Mainnet gate (separate)
- [ ] Testnet/local and shadow mainnet evidence
- [ ] Pen-test and signer policy reviewed
- [ ] Legal/custody/fees disclosures accepted
- [ ] Live budget, signer scope, allowed markets, time box and on-call specified
- [ ] Operator authorizes live deployment in writing
- [ ] Canary supervised and live positions reconciled
- [ ] Emergency pause/rollback drill passed
## Signoff record
Record approver handle, UTC timestamp, exact commit/tag, environment, constraints and evidence URL. Agent may prepare review packets but cannot sign on behalf of humans.
