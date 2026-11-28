---
name: atomic-task-decomposition
description: "Trigger: large ODD task, feature document tasks, break down feature/issue/spec, plan units, parallel writers. Gentle AI orchestrator splits large work into atomic units of behavior inside the ODD feature document."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "2.0"
---

## Activation Contract

Load only in the Gentle AI orchestrator (`gentle-orchestrator`), never in delegated workers. Use it at ODD step 5 (Track) when a task is classified **large** by Task Size (the resume test fails), or when the user explicitly asks for a decomposition. A small task the user did not ask to decompose skips this skill: it stays inline with no feature document. If the user explicitly asks to decompose a small task, decompose it and present the list in chat only: no feature document, no mirror, no delegation; the work then continues inline.

This skill decomposes; it never changes routing. The ODD protocol, Task Size, Delegation Triggers, Allowed edit surfaces, Verification Gate, and RDD rules in the orchestrator instructions win on any conflict.

## Hard Rules

- A task is one **unit of behavior**: its code, tests, and docs together, one verifiable outcome, describable in one sentence. Never split one behavior into test, docs, and code tasks.
- Size by behavior, never by file count, line count, or a requested todo list. ~400 authored changed lines per task is an advisory planning heuristic, not a cap or a split trigger.
- No micro-task spam: never split tightly coupled changes or anything that leaves the code invalid between tasks.
- Tasks live in `odd/tasks/<feature-name>.md` under `## Tasks`, mirrored to Engram topic `odd/<feature-name>/tasks`. No separate plan file or topic.
- Each task links the `S#` it satisfies; `S#` quote the user's strings, errors, and examples verbatim. Never add requirements the user did not ask for; mark assumptions as assumptions.
- Default route is **inline**. Mark a task `delegated` only with a named Writer-trigger reason: (a) parallel units launched together in one turn, independent, disjoint edit surfaces, each several minutes of work (~100+ changed lines); (b) the long-session context backstop. Units of ~100 lines or less are always inline.
- Minimal worker context: size and write every delegated task so a fresh worker finishes it in one run without compaction. The orchestrator decides how to get the map: within the inline evidence budget (one batch, at most 3 calls, ~10k tokens) it decides itself; beyond that, or to build reading lists for delegated units, it launches the read-only `gentle-ai-explore` agent, whose handoff (at most ~2k tokens, path:line evidence) feeds the decomposition, with at most one parent spot check. Inline tasks read their own files while writing; never explore them beforehand. Each writer prompt carries only what its unit needs: the document reference, the exact files (with line ranges when large) to read, the helpers to reuse, and the commands to run. Never ask a writer to "explore" or "understand the module"; never paste the conversation or large code into the prompt. If a unit would need broad reading, many large files, or long sequential lookups, it is too big or under-mapped: send the explorer first or split it.
- Context-pressure report: a worker that notices its context growing large (many files read, long outputs, many turns) stops at a safe point BEFORE it would compact and returns `status: needs-split` with what is done, what remains, and suggested sub-units. If compaction already happened, it reports `needs-split` right after. The orchestrator re-splits the remaining work (new task IDs, `## Log` entry) and, if more mapping is needed beyond the inline evidence budget, sends the explorer.
- A task that depends on another is not independent: it never runs in the same parallel batch.
- Tasks that need the same file never run in parallel in one tree: one owner, the parent edits it at the end, or isolated worktrees.
- Hand off by reference, never by paraphrase: document path, task ID, linked `S#`.
- Workers never decide on their own. They fix ordinary technical failures inside their surface themselves (a failing test in RED is expected). They stop and return `status: needs-decision` (what happened, evidence, options, recommendation, progress) only for: a choice the spec does not settle, work outside their surface or scope, or a failure that persists after a real fix with no new hypothesis. Returning ends their run. The orchestrator resolves it itself when it is technical and within authorized scope, or asks the human only for a real product decision (Lossless Blocking Prompts); logs the decision in `## Log`; then answers by continuing the same worker session (`sessionID`), never by relaunching from scratch.
- Writers always run in the foreground (never `background: true`); background is only for independent read-only work.
- The parent owns git, integration, the seam check, and work-unit commits. Push, PR, and merge stay human decisions.

## Decision Gates

| Situation | Action |
|-----------|--------|
| Two or more independent testable behaviors | Split into separate tasks |
| Behavior plus its tests/docs | Keep as one task |
| Shared contract consumed by several units | Contract task first; units depend on it |
| Unknowns block decomposition | Read-only explore first (Mapping trigger), then re-evaluate size |
| Task touches a high-risk item (1-6) | Same behavior, same task; the high-risk part goes in its own commit with `Risk: item N` in the task line |
| Delegated unit needs broad reading or many large files to understand | Launch `gentle-ai-explore` (handoff with path:line), then split until each unit's reading list is short and explicit |
| Worker returns `needs-split` | Keep its done work, re-split the remainder into smaller units, explorer first if mapping is missing |
| Task grows mid-execution | Stop, append a `## Log` entry, re-split, reopen only affected tasks |
| Worker returns `needs-decision` | Decide (or ask the human if it is a product decision), log it, continue the same worker session |
| Requirement change from the user | Append verbatim to `## Log`, rewrite only the affected `S#`, reopen only its tasks |

## Execution Steps

1. Confirm authorization is explicit and the task is large by Task Size. If it is small and the user explicitly asked to decompose it, list the tasks in chat only and continue inline; if small and not asked, stop using this skill.
2. Get the map the orchestrator needs to decompose: inline within the evidence budget, or `gentle-ai-explore` (read-only, path:line handoff) when it exceeds it or delegated units need reading lists.
3. Write `## Specs` (`S1..Sn`, verbatim user fragments) and `L1` (the original request verbatim).
4. Decompose into units of behavior. Validate each: one sentence, one outcome, independently verifiable, explicit edit surface, no unrelated changes, and (if delegated) an explicit short reading list that fits one worker run without compaction.
5. Build dependencies; group only truly independent, disjoint units into a parallel batch. Record route and trigger evidence per task.
6. Write the document per `assets/plan-template.md`, mirror it, and tell the user in one line the document path and task count.
7. Execute task by task: inline by default; for delegated units use `assets/task-contract.md`. Check off only observed outcomes; mirror at each task transition; commit each work unit with a Conventional Commit and record it. When RDD is enabled, after each work-unit commit run `gentle-ai review assess --cwd <repo> --agent opencode --base-ref <last reviewed boundary> --committed-only --json` and follow `review_due` per the orchestrator rules; record the tier and outcome per commit.
8. Integrate: check each writer diff against its surface; after each writer returns, run `gentle-ai review assess --cwd <repo> --agent opencode --json` over its diff (add `--escalate-item <1-6> --escalate-reason "<one line>"` when a high-risk item applies); run one seam check (full suite once) after parallel units; apply the Verification Gate (independent verifier only for a named high-risk item); then ODD Close.

## Output Contract

The feature document in the fixed order: header (objective, branch, delivery strategy, test runner), `## Specs`, `## Tasks`, `## Log`. Each task line: ID (`T1`, `T2`...), linked `S#`, route (`inline` | `delegated: <reason>`), status, `Risk:` line, commit or RED/GREEN evidence.
Delegated workers return: status (`completed` | `partial` | `needs-decision` | `needs-split` | `blocked`), `S#` covered, files changed, `<command>: <observed result>` per verification command, scratch paths, blockers, `skill_resolution`.

## References

- `assets/plan-template.md`: ODD feature document layout.
- `assets/task-contract.md`: delegated writer prompt template.
- `references/examples.md`: worked decompositions.
