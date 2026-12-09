# Technology and Dependency Policy
## Initial stack
- Package manager: pnpm workspace; Node.js current active LTS (pin at implementation time), TypeScript strict, Turborepo optional.
- Frontend: Next.js + React, Tailwind CSS, shadcn/ui, TanStack Query, lightweight chart package with commercial-compatible license.
- API: NestJS with Fastify transport, Zod validation where feasible, OpenAPI generation.
- Persistence: PostgreSQL + Drizzle ORM (or Prisma by ADR), transactional outbox, SQL migrations.
- Cache/coordination: Redis with TTL leases; prevent distributed ordering assumptions.
- RPC: @solana/kit preferred for new Solana primitives; compatibility wrapper for @solana/web3.js used by vendor SDKs.
- DEX: Jupiter Swap API V2 adapter first; do not blindly copy v1 samples.
- Tests: Vitest, Playwright, Testcontainers, property-based testing; Solana local validator/fixtures.
- Delivery: Docker, GitHub Actions, OpenTelemetry, Prometheus/Grafana/Sentry-like sink.
## Rust policy
Use Rust only if profiling establishes need for low-latency decoders, path search or execution; no speculative rewrite.
## Version pin and verification
At implementation, re-check official docs, rate limits, program IDs, API availability and licenses. Pin package versions and lockfile. Automate Dependabot/Renovate with canary integration gates. No install scripts with unrestricted privileges. Keep dependency SBOM and vulnerability checks.
## Provider contract
Each external integration has version, authentication, rate limit, timeout, retry budget, error mapping, circuit breaker, fallback and kill criteria.
## References
https://solana.com/docs ; https://dev.jup.ag/ ; https://docs.raydium.io/ ; https://github.com/pump-fun/pump-public-docs ; https://docs.jito.wtf/
