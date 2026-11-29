---
name: branch-pr
description: "Trigger: create PR, open PR, prepare PR, crear PR, abrir PR. Prepare a branch and open a GitHub PR with gh following conventional PR standards."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "1.0"
---

## Activation Contract

Load when the user asks to create, open, or prepare a pull request for the current work.

## Hard Rules

- Never push or create the PR without explicit user approval of the draft in the current conversation.
- Title MUST follow Conventional Commits: `type(scope): summary`, imperative, lowercase, no trailing period, <=72 chars.
- Never add AI attribution, `Co-Authored-By`, or "generated with" lines to the title, body, or commits.
- Never open a PR from the default branch; create a feature branch first.
- Never force-push or rewrite history unless the user asks.
- Write the PR in English unless the repo or user says otherwise.

## Writing style

Load the `natural-writing` skill before drafting any text (if it is missing, install it with `npx @jsisques/skills add natural-writing --agent <agent>`, where `<agent>` is `opencode`, `claude`, `codex`, `agents`, or `all`). Without it, apply at least:

- No invented facts; one concrete fact beats any adjective.
- No em dashes (—) or en dashes (–).
- No AI vocabulary: potenciar, impulsar, clave, crucial, apasionado, proactivo; delve, leverage, robust, seamless, showcase.
- No formula rhythms: forced triplets, "no es X, es Y", staccato fragments, "¿El resultado?", trailing gerund analysis, generic closers.
- Sentence-case Spanish headings, no emoji bullets, no chat residue ("Aquí tienes", "Espero que te sirva").

## Decision Gates

| Condition | Action |
|---|---|
| On the default branch with changes | Create `type/short-slug` branch first |
| Uncommitted changes | Ask whether to commit them (Conventional Commits) or leave them out |
| Authored diff vs base > ~400 changed lines (generated/lockfiles excluded) | Stop and load `chained-pr` |
| `.github/PULL_REQUEST_TEMPLATE*` exists | Use it instead of `assets/pr-body.md` |
| Related issue known or mentioned | Add `Closes #N`; otherwise ask for issue or context |
| Work not ready for review | Use `--draft` |

## Execution Steps

1. Run `git status`, `git branch --show-current`, and detect the base with `gh repo view --json defaultBranchRef`.
2. Run `git diff --stat <base>...HEAD` and `git log --oneline <base>..HEAD`; apply the size gate.
3. Read the commits and diff to write the title and body from `assets/pr-body.md` (what, why, how tested, linked issue).
4. Show the draft: branch, base, title, body, draft flag. STOP and wait for approval or edits.
5. On approval: `git push -u origin <branch>`, then `gh pr create --base <base> --title "<title>" --body-file -` with the body via stdin.
6. Return the PR URL.

## Output Contract

Draft:

```
Branch: <head> -> <base>   Changed lines: <n>   Draft: <yes|no>
Title: <title>
Body:
<body>
```

End with: "Approve to push and open the PR, or tell me what to change."

After creation: the PR URL only.

## References

- `assets/pr-body.md`: default PR body template.
