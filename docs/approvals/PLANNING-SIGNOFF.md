# Planning Signoff Record — AZBOT
Status: PENDING / UNSIGNED

This is a record template, not an authorization. Do not change status to APPROVED on interpretation or because a user says "LANJUT".

## Planning decision
Decision: PENDING (APPROVE_PLANNING | REQUEST_CHANGES | DEFER)
Approver: PENDING
Evidence (comment/issue/review link): PENDING
Timestamp (UTC): PENDING
Approved commit SHA: PENDING
Product scope changes/conditions: PENDING
Brand/design disposition: PENDING
Security and custody constraints: paper-only, signer disabled by default

## Approval separation
Planning approval can authorize creating software and test infrastructure on a new implementation branch. It does NOT authorize deploying to mainnet, loading private keys, broadcasting token buys/sells, custody operations, spending project money or legally binding policy.

## Post-signoff steps
Update docs/autonomy/STATE.json with exact approval evidence; issue AZ-101 task; create implementation branch; make tests pass before claiming code milestone complete. Keep PR #1 for planning review. If user requests changes, update design documents and keep planning locked.
