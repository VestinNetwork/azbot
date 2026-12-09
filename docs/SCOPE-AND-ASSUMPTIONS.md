# Scope, Defaults and Decision Register
## Locked project assumptions
- Brand: AZBOT, a working name derived from repository azbot.
- Network: Solana only for first release; adapters preserve future extensibility, no cross-chain integration in MVP.
- Input: SPL mint address (not EVM contract address). SOL inputs convert through wrapped SOL as appropriate.
- Execution: Jupiter-first; adapter architecture for Raydium/Pump/PumpSwap when verified.
- Product shape: web terminal, separate admin UI, API backend, background workers, optional Telegram later.
- Mode: paper trading by default; no real money or wallet signing on project initialization.
- Deployment: local -> devnet / simulator -> shadow mainnet paper -> reviewed mainnet canary.
- Language: English technical identifiers; Bahasa Indonesia primary product copy, translation-ready.
## Decision log
| ID | Decision | Rationale | Status |
|---|---|---|---|
| D001 | Planning-before-coding | Requested operator workflow | Accepted |
| D002 | Monorepo with separate apps/services | Maintainability | Proposed |
| D003 | Noncustodial-first, server signer optional isolated | Minimize custody blast radius | Proposed |
| D004 | Paper as default | Protect capital before evidence | Accepted |
| D005 | No autonomous real-funds activation | Human boundary | Accepted |
| D006 | No unreviewed new chain/token launches | Minimize risk | Accepted |
## Change control
Changes to core requirements need PRD diff, ADR and updated test traceability. Do not overwrite an already-approved decision without written operator approval.
