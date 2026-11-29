---
name: pr-review
description: "Trigger: review PR, PR review, revisar PR, GitHub PR URL or number. Review a PR against team conventions and publish comments with gh only after approval."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "1.0"
---

## Activation Contract

Load when the user asks to review a GitHub pull request given by number or URL.

## Hard Rules

- NEVER publish anything to GitHub before the user explicitly approves the draft in the current conversation.
- Comment only on lines added or modified in the PR diff; anything else goes in the summary.
- Every finding cites evidence: `path:line` plus the convention rule or the concrete bug/risk.
- Do not report style issues that a linter or formatter in the repo already enforces.
- Publish as one review with `event: "COMMENT"`; never `APPROVE` or `REQUEST_CHANGES` unless the user asks.
- Write review comments in the language of the PR description unless the user says otherwise.

## Writing style

Load the `natural-writing` skill before drafting any text (if it is missing, install it with `npx @jsisques/skills add natural-writing --agent <agent>`, where `<agent>` is `opencode`, `claude`, `codex`, `agents`, or `all`). Without it, apply at least:

- No invented facts; one concrete fact beats any adjective.
- No em dashes (—) or en dashes (–).
- No AI vocabulary: potenciar, impulsar, clave, crucial, apasionado, proactivo; delve, leverage, robust, seamless, showcase.
- No formula rhythms: forced triplets, "no es X, es Y", staccato fragments, "¿El resultado?", trailing gerund analysis, generic closers.
- Sentence-case Spanish headings, no emoji bullets, no chat residue ("Aquí tienes", "Espero que te sirva").

## Decision Gates

| Conventions source (first found wins; project overrides global) | Use |
|---|---|
| `.opencode/review-conventions.md` in the repo | Project rules |
| `AGENTS.md` in the repo | Project rules |
| `~/.config/opencode/review-conventions.md` | Global rules |
| None found | Ask the user for conventions, or review bugs/security/tests only if they say so |

| Severity | Meaning |
|---|---|
| `blocker` | Bug, security issue, data loss, or broken convention marked mandatory |
| `suggestion` | Missing test, unclear design, convention deviation worth fixing |
| `nit` | Minor, optional polish |

## Execution Steps

1. Run `gh pr view <pr> --json number,title,body,baseRefName,headRefName,headRefOid,files,url` and `gh pr diff <pr>`.
2. Load conventions per the decision gate; merge any extra rules the user gives now.
3. Read surrounding code when the diff alone cannot settle a finding.
4. Check: convention violations, bugs, security, missing tests.
5. Show the draft (Output Contract) and STOP. Wait for approval, edits, or dropped findings.
6. On approval, build the payload from `assets/review-payload.json` and run `gh api repos/{owner}/{repo}/pulls/{number}/reviews --method POST --input -` piping the JSON via stdin, with `commit_id` = `headRefOid`. Never write the payload inside the repo.
7. Report the review URL returned by the API.

## Output Contract

Draft:

```
PR #<n>: <title>
Conventions: <source path(s)>
| # | Severity | path:line | Finding | Rule/evidence |
Summary comment: <text>
```

End with: "Approve to publish, or tell me what to change/drop."

## References

- `assets/review-payload.json`: `gh api` review payload template.
