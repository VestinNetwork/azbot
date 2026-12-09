# Environments, CI/CD and Deployment Design
## Environments
local: no external signing, dockerized PostgreSQL/Redis, mocked adapters.
testnet: Solana devnet/local validator for supported program tests, disposable keys only.
shadow: read-only mainnet market data, paper ledger, no transaction broadcast.
staging: production-like infrastructure with safe disabled signing.
production: no activation until formal security + owner gates.
## Infrastructure shape
Cloud edge/WAF -> frontend -> API/private VPC -> persistent database, redis/queue, workers, isolated signer. Separate runtime identities and secret scopes, independent RPC credentials per environment.
## Delivery
GitHub Actions pinned by commit SHA; lockfile immutable; test->scan->build->sign artifact->deploy to staging->smoke->approval->canary->monitor->promote/rollback. Tags, changelog, release notes and migration plan.
## Operational requirements
Backups and restoration drills; runbooks; rate-limits and budget alerts; liveness/readiness; trace correlation; log scrubbing; immutable ledger archival; infrastructure as code; least-privileged network egress.
## Secret management
No key in repo, build logs, frontend bundles, CI variables without access policy. Runtime KMS policy and signing limits. Mainnet secrets never injected into PR environment.
## Gate
No auto-promote to mainnet; written operator approval explicitly specifying network, wallet, duration, spending ceiling, permitted programs, reversal and monitoring owner.
## Rollback
Stop new entries, isolate signer, preserve pending intent state, reconcile chain transactions, rollback service/image and monitor. Database backwards-compatible migrations favored.
