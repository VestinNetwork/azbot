# AZBOT Planning & Visual Signoff Packet
Version: 0.1 | Prepared: 2026-12-09 | Status: READY_FOR_HUMAN_REVIEW (NOT APPROVED)
PR: https://github.com/VestinNetwork/azbot/pull/1

## 1. Decision requested
Approve the **design and engineering planning baseline only**, including the working AZBOT name, its brand direction, paper-first scope, modular architecture, roadmap and UI flows. Approval of planning does **not** approve mainnet deployment, trade signing, custody of funds, usage of paid services or any real-money automated trading.

## 2. Project baseline
- Repository: VestinNetwork/azbot, planning/azbot-product-blueprint
- Main remains a README; development application source does not exist yet.
- First release: Solana CA (mint-address) token analyzer, paper trading terminal, risk checks, strategy/exit simulation, auditable orders; Jupiter-first quote adapter.
- Later: Raydium, Pump.fun/PumpSwap, copy trading, discovery and other optional adapters.
- Platform: separated web, admin, API, background workers; managed signing trust boundary if live execution is ever authorized.

## 3. Review-by-artifact
| Area | Paths | Reviewer acceptance questions |
|---|---|---|
| Product requirements | docs/PRD.md, SCOPE-AND-ASSUMPTIONS.md | Are personas, MVP and exclusions right? |
| Architecture | docs/ARCHITECTURE.md, TECH-STACK.md, adrs/ | Are service boundaries and paper-first execution adequate? |
| Trading design | docs/TRADING-ENGINE.md, RISK-ENGINE.md, INTEGRATIONS.md | Can every proposed action be denied/reconciled safely? |
| Data and API | docs/DATA-MODEL.md, API-SPEC.md | Are financial state and interface types adequately specified? |
| Landing | docs/DESIGN-LANDING.md, DESIGN-SYSTEM.md | Does landing explain product without false claims? |
| Web terminal | docs/DESIGN-DAPP.md | Are scanner, quote, positions and risk states complete? |
| Administration | docs/DESIGN-ADMIN.md | Is access least-privileged? |
| Brand | docs/BRANDING.md, assets/brand/ | Does mark scale, remain distinctive and work in light/dark themes? |
| Other visuals | assets/hero/, assets/illustrations/, assets/icons/, assets/animation/ | Is visual hierarchy legible and not misleading? |
| QA and launch | docs/TEST-STRATEGY.md, DEVOPS-DEPLOYMENT.md, RELEASE-CHECKLIST.md | Are test and go/no-go gates clear? |
| Autonomous execution | docs/AUTONOMY-PROTOCOL.md, AGENTS.md, docs/autonomy/STATE.json | Does LANJUT resume without unsafe skipping? |

## 4. Visual assets review checklist
Inspect actual repository sources; SVG and any generated PNG/WebP must match before signoff:
- [ ] Logo mark recognizable at 16px and 32px on dark and light backgrounds
- [ ] Full wordmark legible; gradients and monochrome variants clear
- [ ] App icon at 180px/192px/512px, safe margins and transparent/opaque behavior correct
- [ ] Landing hero crops sensibly at desktop/mobile widths; paper status prominent
- [ ] Risk illustration shows "illustrative" disclaimers and no false assurance
- [ ] Social preview readable as thumbnail
- [ ] Five custom icons coherent and independently recognizable
- [ ] Motion respects reduced-motion preference, no flashing distractions
- [ ] Trademark search, font licensing and SVG sanitization completed

## 5. Known blockers (not bypassable by LANJUT)
- GitHub Actions asset workflow failed before runner allocation. See issue #2. No successful CI image artifact inspected. This is an infrastructure blocker, not evidence of a failing image renderer.
- Browser/visual QA and PNG/WebP binary exports are **not verified**; SVG sources are committed.
- Owner has not approved brand, PRD, architecture, legal/custody model or coding transition.
- Jurisdiction/custody/legal public launch review remains separate from planning.
All gaps stay open even if documentation is committed.

## 6. Proposed review disposition
Choose one: APPROVE_PLANNING, REQUEST_CHANGES, or DEFER. Record exact scope, approver identity, UTC timestamp, commit SHA and review note in docs/approvals/PLANNING-SIGNOFF.md. An agent must never self-approve.

APPROVE_PLANNING may enable P1 code only after any specifically required planning conditions are resolved. It never enables live signing. REQUEST_CHANGES yields small follow-up tasks and keeps planning_approved=false.

## 7. Post-approval first implementation slice (not started)
AZ-101: strict pnpm/TypeScript modular workspace with apps/web, apps/admin, apps/api, packages/shared/config/db, services skeleton, local Docker dev services, CI lints/tests and no secrets. No on-chain trading code or transaction broadcast. Acceptance: reproducible local bootstrap, typed shared config, health route, passing tests and documented setup.

## 8. Reviewer record template
Decision: PENDING
Approver: PENDING
UTC timestamp: PENDING
Approved commit: PENDING
Conditions: PENDING
Evidence: PENDING
