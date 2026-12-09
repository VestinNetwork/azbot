# Master Roadmap — Planning-First Autonomous Delivery
All milestones initially NOT_STARTED. No implementation before P0 sign-off.
## P0 Planning / design (current)
P0.01 repository audit and baseline; P0.02 PRD; P0.03 scope/ADRs; P0.04 technical architecture; P0.05 UX maps/visual language; P0.06 logo/icon assets; P0.07 token/security risk specs; P0.08 API/data specs; P0.09 QA/release/operations; P0.10 backlog & autonomous state; P0.11 product owner review/approval.
Exit: docs complete, traceable acceptance criteria, assets defined, operator approves coding.
## P1 Foundation
P1.01 workspace; P1.02 shared config/strict TS; P1.03 dockerized postgres/redis; P1.04 migration tooling; P1.05 auth/RBAC; P1.06 CI and telemetry; P1.07 health endpoints.
Exit: secure local boot, reproducible checks.
## P2 Solana intelligence
P2.01 mint parsing; P2.02 Token-2022 extension handling; P2.03 mint/freeze authorities; P2.04 pool discovery; P2.05 holders and creator hints; P2.06 risk scoring + hard blocks; P2.07 stale provider handling.
Exit: malicious fixtures denied with evidence.
## P3 Paper market/trading
P3.01 quote abstraction; P3.02 Jupiter V2 read-only quotes; P3.03 market feeds; P3.04 simulated fills and fees; P3.05 positions and journal; P3.06 replay tests.
Exit: deterministic paper transaction histories.
## P4 Safe live executor (disabled until approval)
P4.01 wallet abstraction; P4.02 policy signer; P4.03 build & preflight; P4.04 status, timeout & blockhash; P4.05 reconciling fills; P4.06 rollback/kill switch.
Exit: signing contract tests and full audit; cannot activate without owner.
## P5 Strategy automation
P5.01 rule engine; P5.02 CA auto entry; P5.03 SL/TP; P5.04 trailing and partial exits; P5.05 risk budgets/cooldown; P5.06 state resume.
Exit: incident/restart tests and stop rules pass.
## P6 Interfaces
P6.01 design system; P6.02 landing; P6.03 login/onboarding; P6.04 terminal; P6.05 positions; P6.06 scanner; P6.07 strategy builder; P6.08 risk center; P6.09 admin; P6.10 accessibility and mobile.
Exit: E2E user journeys and A11y review.
## P7 Multi-DEX and optional intelligence
P7.01 Raydium; P7.02 Pump.fun; P7.03 PumpSwap; P7.04 discovery; P7.05 copy trading (paper by default); P7.06 notification integrations.
Exit: per-adapter fixture, security and fallback evidence.
## P8 Hardening
P8.01 load/failure testing; P8.02 provider outage; P8.03 signer isolation; P8.04 pen-test triage; P8.05 backup/restore; P8.06 incident drills; P8.07 cost/rate budget.
Exit: go/no-go report signed.
## P9 Release (human-gated)
P9.01 testnet/local proof; P9.02 mainnet shadow/paper; P9.03 legal/custody evaluation; P9.04 explicit canary approval; P9.05 manual supervised canary; P9.06 staged release and on-call.
Exit: monitoring, reconciled positions, incident handling and written approval.
## Every phase definition of done
Requirements links, code review, unit/integration tests, lint/build, threat controls, documentation, migration and rollback, telemetry, evidence in docs/autonomy/STATE.json. Do not infer done from code existence.
