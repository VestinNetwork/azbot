# AZBOT Mandatory Agent Rules
Read docs/README.md, docs/PRD.md, docs/AUTONOMY-PROTOCOL.md, docs/ROADMAP.md, and docs/autonomy/STATE.json before touching implementation.
## Autonomy
"LANJUT" means execute earliest unblocked task, add evidence, update state, and summarize now. Never claim background execution. No repeated product-architecture questions if defaults exist.
## Design-first lock
Until docs/autonomy/STATE.json has planning_approved=true with recorded explicit user decision, only docs/design/assets/planning branch may change. No transaction engine implementation.
## Engineering standards
TypeScript strict, clear module boundaries, version pinned dependencies, predictable migrations, no pseudocode shipped as production, tests for critical paths, secure defaults.
## Solana safety
Treat mint address not as executable code; independently decode token program and relevant extensions; fail closed on unknown security-critical states. Enforce wallet budgets and allowed programs at signing layer. On-chain confirmed and reconciled settlement is truth; never use submitted signature as filled evidence.
## Capital boundary
Do not create or broadcast live mainnet buy/sell, sign transfers, deploy mainnet contracts, or enable automated live trading without fresh and explicit operator authorization. Never store raw private keys in source or logs.
## Workflow
Use protected review branches and PRs, update roadmaps and checkpoint, state exact tests and their execution environment, do not fabricate pass results.
