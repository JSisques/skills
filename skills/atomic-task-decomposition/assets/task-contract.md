# Delegated Writer Prompt (gentle-ai-worker)

Use only for tasks routed `delegated` with a named Writer-trigger reason. Inline tasks need no contract.

```markdown
Spec: odd/tasks/<feature>.md, <T#>, <S#-S#>
Read the document until `## Log` before any edit. Report which S# you covered.

## Skills to load before work
- <skill id via the native `skill` tool, or workspace-relative SKILL.md path via `read`>

## Allowed edit surfaces
<repo-relative path or narrow glob, one per line>
<directories authorized for new files>

## Read only
<exact repo-relative files, with line ranges for large files; the feature document is always included>

## Context budget
- Read only the files above plus the files you edit. No repository-wide search, no whole large files, no exploring "to understand".
- Keep command output bounded (tail, counts, failing tests only).
- If you need more context than listed, stop and return `status: needs-decision` naming what you need and why; the orchestrator gets it mapped by the explorer or re-splits the task.
- Before compaction: if your context is growing large (many files read, long outputs, many turns), stop at a safe point BEFORE you would compact and return `status: needs-split` with: work done (files, tests passing), work remaining, and suggested smaller sub-units. If compaction already happened, return `needs-split` immediately after it. Do not push through.

## Context
- Reuse these helpers for shared state: <function/module> (invariants: ordering, uniqueness, validation, normalization).
- Units running in parallel that you cannot see: <T#: surface>. Do not touch their files.
- No repository-wide formatters, generators, or installs. No git commits; the parent owns git.

## Test-first policy
Runner: <command>. Observe RED, then GREEN, then refactor with tests green. One RED test per requested rule; one test per touched existing command/option proving previous behavior holds. Scratch state goes in `mktemp -d` outside the worktree; report its paths, never delete it.

## Verification
<exact commands to run in the foreground>

## Known environmental failures
<exact test names or commands already failing on base, or "none">

## Rules
- Artifacts (code, comments, tests, docs) in English.
- Out-of-surface or out-of-scope work: stop and report the exact candidate paths and reasons; do not widen the surface yourself.
- Fix ordinary technical failures inside your surface yourself; a failing test during RED is expected, not a reason to stop.
- Consult before deciding: stop at a safe point and return `status: needs-decision` only when (a) you face a choice the spec does not settle (design, naming, API shape, dependency, trade-off), (b) the work needs something outside your surface or scope, or (c) a failure persists after a real fix and you have no new hypothesis. Do NOT assume or pick an option. Include: what happened, evidence (path:line or command output), the options with trade-offs, your recommendation, and what is done vs pending. Then end your run; the orchestrator will continue this session with its answer.
- If you make important discoveries, decisions, or fix bugs, save them to engram via mem_save with project: '<project>'.

## Return
status (`completed` | `partial` | `needs-decision` | `needs-split` | `blocked`); S# covered; files changed; `<command>: <observed result>` per verification command; scratch paths; blockers; `Risk:` line; skill_resolution.
```
