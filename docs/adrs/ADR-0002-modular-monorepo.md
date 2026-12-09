# ADR-0002: Modular Monorepo with Isolated Trust Zones
Status: Proposed.
## Context
Product needs separate landing/dApp/admin/API and long-running trading workers; operational simplicity matters.
## Decision
Start pnpm TypeScript modular monorepo with clearly separated apps and services, PostgreSQL, Redis, transaction outbox. Use Rust only after measured bottleneck.
## Alternatives
All-in-one Next.js app: simple but mixes trading/signing and UI trust; independent microservices: costly operational overhead from day one.
## Consequences
Clear API boundaries, easier local development, migration path when scaling; require strict package dependencies and environment isolation.
