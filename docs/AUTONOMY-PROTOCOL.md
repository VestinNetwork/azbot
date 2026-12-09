# Autonomous Engineering Protocol — LANJUT
## Trigger
When operator says "LANJUT", "CONTINUE", "NEXT", or "KERJAKAN BERIKUTNYA" in AZBOT context, use current repository VestinNetwork/azbot, inspect docs/autonomy/STATE.json and relevant branch/PR/CI evidence, choose the earliest unblocked task, and execute it in the *current interactive turn*.
## Mandatory sequence
1. Read branch/default, open PRs, docs/PRD.md, docs/ROADMAP.md, docs/TASK-BACKLOG.md, docs/autonomy/STATE.json and last decision.
2. Detect drift (repo state vs stored checkpoint), never trust state alone. Recover from partial commits safely.
3. Pick first feasible unblocked task, explain scope concisely; no repetitive technical clarification.
4. For a planning task, create/edit precise markdown/assets. For approved implementation tasks, work on isolated feature branch; write production code plus tests and docs.
5. Run available checks. If execution environment unavailable, mark tests NOT_RUN explicitly, never claim success.
6. Commit changes, prefer review PRs, update state with factual evidence, next task and blockers.
7. Report delivered paths, commit/PR, tests, risk and next task.
## Human gates
Never trigger signing, live buy/sell, wallet transfers, deployment to mainnet, secrets retrieval, paid procurement, merging mainnet gates or business/legal policy without explicit owner approval. Approval for coding is separate from approval for real funds.
## Autonomous technical decisions
Use existing approved ADRs; select maintainable official supported tools; verify changing APIs; decide reasonable low-risk details independently. Record tradeoffs in ADRs. Ask only for missing approvals or irreversible choices.
## Work session budget
Complete the largest safe coherent slice possible now; no background promise. Persist checkpoint at the end of every session and recover on subsequent LANJUT.
## Failure behavior
If CI fails, fix; if blocked by unavailable account/secret/service, create a reproducible checklist and a disabled stub, mark BLOCKED. Do not fabricate tests, statuses, metrics or access.
## Git behavior
Never force-push shared branches; do not silently edit unrelated files; descriptive commits; code review before merge; use release gates. Stage planning in PR for owner review.
## Definition of done
File present + acceptance proved + validations logged + no unresolved critical findings + checkpoint updated. A plan-only task can pass document completeness checks but cannot be called implementation complete.
