# AZBOT Open Decision Register
These decisions are documented but not silently approved by autonomous agents.

| ID | Question | Default until signoff | Decision owner | Blocking |
|---|---|---|---|---|
| O-001 | Name and logo | AZBOT draft and SVG kit | Project owner | Branding acceptance |
| O-002 | Product market | Single-operator private tool | Project owner | Multiuser/public launch |
| O-003 | Custody | Watch-only/noncustodial-first, paper-only | Project owner + security/legal | Live funds |
| O-004 | Deployment domains | No committed public domain | Project owner | DNS/public launch |
| O-005 | Data provider spend | Mock/local first, no paid procurement | Project owner | Production feeds |
| O-006 | Language | Bahasa Indonesia primary, EN-ready | Project owner | Copy review |
| O-007 | Order accounting | Base-unit exact arithmetic, cost-basis ADR before implementation | Technical lead | P3 accounting |
| O-008 | Token risk thresholds | Example test fixtures only, not real trading defaults | Risk owner | Live mode |
| O-009 | CI infrastructure | Issue #2 runner failure requires owner/platform resolution | Repo owner | Asset QA / CI gate |
| O-010 | Implementation start | Planning approval pending | Project owner | P1 |
| O-011 | Live trading enablement | Disabled, requires separate bounded approval | Project owner | Mainnet canary |

## Review operation
An owner may approve a specific item with written date, scope, limitations and commit. A general "LANJUT" is not approval of any of O-001, O-003, O-005, O-010 or O-011. Keep unresolved items visible in release checklists and state.
