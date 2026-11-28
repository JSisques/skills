# Decomposition Examples

Illustrative only: adapt to the real architecture and existing helpers.

## 1. Large: "Implement user authentication"

Units of behavior, each with its code, tests, and docs:

| ID | Task | S# | Depends on | Route |
|----|------|----|-----------|-------|
| T1 | Auth domain types and repository contract | S1 | - | inline (shared contract first) |
| T2 | Password hashing + credential validation | S2 | T1 | delegated: parallel with T3, disjoint surfaces |
| T3 | Repository adapter with persistence tests | S3 | T1 | delegated: parallel with T2, disjoint surfaces |
| T4 | Login use case + endpoint + integration test | S4 | T2, T3 | inline — Risk: item 2 (auth); the auth guard goes in its own commit, independent verifier |

Batch B1 = T2, T3, then one seam check (full suite once). No separate TEST-xxx tasks: each unit carries its tests.

## 2. Small: "trim whitespace in email before lookup"

Task Size says small (understood, contained, resumable from the diff). Do not load this skill: fix inline with RED → GREEN, no feature document.

## 3. Task grows mid-execution

T3 "add soft delete to orders" reveals three query helpers need changes. Stop T3, append a `## Log` entry with the evidence, keep T3 as one behavior (soft delete: migration + repository filter + helpers) and commit the migration separately with `Risk: item 1`. Unaffected tasks continue.

## 4. Anti-patterns

- Splitting one behavior into code, test, and docs tasks.
- Delegating because the task is large or touches many files, with no parallel or context reason.
- Running two writers in one tree on the same file.
- A separate `plan.md` next to the feature document.
- A writer prompt saying "explore the orders module and add soft delete": the worker spends its context mapping. Instead the orchestrator maps first and passes `Read only: src/orders/repo.ts:40-120, src/orders/queries.ts`.
