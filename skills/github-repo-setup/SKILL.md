---
name: github-repo-setup
description: "Trigger: github repo setup, initial repo config, configurar repo, squash merge, branch protection, required checks. Apply baseline GitHub repo settings with gh."
license: Apache-2.0
metadata:
  author: "JSisques"
  version: "1.1"
---

## Activation Contract

Use when the user wants baseline settings on a GitHub repository (new or existing). Requires `gh` authenticated with admin rights on the repo.

## Hard Rules

- Defaults, unless the user overrides: delete head branches after merge, squash merge only, all status checks must pass before merge.
- Resolve the target first: `gh repo view --json nameWithOwner,defaultBranchRef`. Confirm the repo with the user if it was not named explicitly.
- Never invent check names. Take them from real runs or from the user.
- These changes alter remote repo settings: state the target repo and planned changes before applying.
- Protect the default branch with: a pull request required before merging (0 approvals), required status checks, and admin enforcement (no bypass). A token with write access acts as its owner; if admins can bypass, that token can push straight to the default branch.
- Do not require approving reviews (a sole owner cannot approve their own pull requests) or push restrictions unless asked.

## Decision Gates

| Situation | Action |
|-----------|--------|
| No check runs exist yet | Apply merge settings only; tell the user to rerun this skill's step 3 after the first CI run |
| Branch protection API returns 403 (private repo on free plan) | Report it; suggest making the repo public or upgrading; keep merge settings |
| Protection already exists | Read it first (`GET .../protection`) and merge, never overwrite silently |

## Execution Steps

1. Merge settings:
```
gh api -X PATCH repos/{owner}/{repo} -F allow_squash_merge=true -F allow_merge_commit=false -F allow_rebase_merge=false -F delete_branch_on_merge=true -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY
```
2. List check names from the latest default-branch commit:
```
gh api repos/{owner}/{repo}/commits/{default}/check-runs --jq '.check_runs[].name' | sort -u
```
3. Require them (write JSON to the scratchpad, pass with `--input`):
```
{"required_status_checks":{"strict":true,"contexts":["<check>", "..."]},"enforce_admins":true,"required_pull_request_reviews":{"required_approving_review_count":0},"restrictions":null}
```
```
gh api -X PUT repos/{owner}/{repo}/branches/{default}/protection --input <file>
```
4. Verify: `gh api repos/{owner}/{repo} --jq '{allow_squash_merge,allow_merge_commit,allow_rebase_merge,delete_branch_on_merge}'` and `gh api repos/{owner}/{repo}/branches/{default}/protection --jq '{checks: .required_status_checks.contexts, enforce_admins: .enforce_admins.enabled, pr_required: (.required_pull_request_reviews != null)}'`; expect `enforce_admins: true` and `pr_required: true`.

## Output Contract

Report the repo, each setting applied with its verified value, the required check names, and anything skipped with the reason.

## References

- https://docs.github.com/en/rest/repos/repos#update-a-repository
- https://docs.github.com/en/rest/branches/branch-protection
