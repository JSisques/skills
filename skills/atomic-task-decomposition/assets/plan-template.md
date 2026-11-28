# ODD Feature Document Template

Path: `odd/tasks/<feature-name>.md`. Engram mirror: topic `odd/<feature-name>/tasks` (`capture_prompt: false`).

```markdown
# <Feature name>
Objective: <one line>. Branch: <feat/...>. Delivery: ask-on-risk | auto-chain | single-pr | exception-ok.
Test runner: <command>. Forecast: ~<N> authored changed lines.

## Specs
- S1: <requirement; user strings, errors, and examples quoted verbatim>. Acceptance: <observable check>.
- S2: ...
- (Assumption) S3: <only if marked and agreed>

## Tasks
- [ ] T1 — S1 — inline — Pending — Risk: none — <commit | RED/GREEN evidence>
- [ ] T2 — S2 — delegated: parallel with T3, disjoint surfaces — Pending — Risk: none
- [ ] T3 — S3 — delegated: parallel with T2, disjoint surfaces — Pending — Risk: item 3 (changes CLI flag)
- [ ] T4 — S1,S2 — inline — Pending (depends on T2, T3) — Risk: none

Parallel batches: B1 = T2, T3 (seam check after). Shared files and owner: <file → owner>.

## Log
- L1 (<date>): <user's original request, verbatim>
- L2: <analysis, decisions, evidence, progress, next step>
```

Statuses: Pending, In progress, Blocked, Completed, Partial, Dropped. Check off only after the outcome and its checks were observed.
