# ADR-0003: Paper-First Execution and Explicit Mainnet Gate
Status: Accepted by safety policy.
## Context
Live automatic token trading can lose entire capital and has irreversible signing effects.
## Decision
Default paper-only; disable live signer and broadcasts by policy. Develop on local/devnet; read-only mainnet shadow for market realism. Enable real-funds canary only after written human approval with bounded wallet/program/size and time limits.
## Consequences
More simulation/replay work; lower chance of accidental financial loss; paper fills are never represented as real execution.
