# Security Threat Model v0.1
## Assets and trust
Solana signer keys, permissions, wallet balances, order intents, risk policy, strategy configs, PII, API keys, admin sessions, quote/DEX responses, audit evidence. Threat actors: external attacker, malicious token author, compromised provider/SDK, insider, stolen session, rogue dependency, MEV actors.
## Threats -> mandatory controls
T01 Key theft -> isolated signer, KMS/HSM Ed25519 support validation, never plaintext keys in logs, secret rotation, least-privileged workers, no signing in frontend.
T02 Malicious swap transaction -> full instruction decoding, program allowlist, expected token vaults, signer/owner verification, max input/output and fees; no blind signing third-party bytes.
T03 Double spend/order duplication -> DB unique idempotency keys, per-wallet/intent leases, durable transitions, signature reconciliation, blockhash-aware retries.
T04 Token manipulation/rug -> mint authorities, Token-2022 extension checks, holders, liquidity and exit quotes, conservative hard-blocks. Cannot guarantee prevention.
T05 Oracle and stale quote -> multi-source freshness, quote timestamp, stale-data hard stop, slippage and price impact caps.
T06 Admin compromise -> MFA, RBAC, separation of duties, immutable audit, high-risk 2-person approvals.
T07 RPC/event spoofing -> verify chain ID and owner/program, slot consistency, independent read on critical mutations and finality policy.
T08 Supply chain -> locked versions, SCA/SBOM, trusted CI, release provenance, pinned GitHub actions by SHA.
T09 DoS/provider outage -> quotas, circuit breakers, failover, degradation, block entry when not confident.
T10 Privacy leakage -> redact PII, public-address analytics policy, retention limits and encryption.
T11 Social engineering -> prohibit seed phrase requests, wallet drain signatures, malicious wallet connect flows.
## Hard security invariants
- Security exceptions cannot be disabled by strategy scoring.
- Unknown critical token extension => deny pending review.
- All sign requests bounded by wallet, mint, program, instruction, notional, destination, expiry and risk policy.
- A failed or submitted transaction never becomes a filled position without on-chain reconciliation.
- Kill switch must be durable and enforceable at executor boundary.
- Live signing and mainnet broadcast disabled in all environments unless explicitly authorized by human owner.
## Threat validation
Abuse-case fixtures for fake mint metadata, unsafe Token-2022 hook, freeze/mint authorities, drained liquidity, swapped quote payload, expired blockhash, duplicate queue event, restarted executor, stolen token, admin privilege escalation, RPC divergence.
## Reviews
Before live: independent security review, signer penetration testing, incident drill, backup restore test, legal/custody assessment, noncritical exceptions documented.
