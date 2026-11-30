---
name: release-notes
description: "Trigger: release notes, notas de versión, human changelog, changelog para usuarios, announce release, anunciar versión, what's new in vX. Turn the changelog, merged PRs and closed issues between two tags of a GitHub repository into plain-language release notes, a short social post and, after confirmation, the GitHub Release body."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "1.0"
---

## Activation Contract

Use when the user wants to explain what a version of a GitHub repository brings to the people who use it: release notes, a "what's new" section, or a release announcement. Not for generating the technical changelog itself (release-please, semantic-release), commit messages, or PR descriptions.

## Inputs

| Input | Required | Default |
|-------|----------|---------|
| Repository (`owner/repo`) | No | The current repository (`gh repo view --json nameWithOwner`) |
| Range (`<from>..<to>`, tags or versions) | No | Previous release tag to the latest one (`gh release list -L 2`) |
| Language | No | English |
| Audience | No | People who use the project, not its contributors |

A version without the `v` prefix (`1.3.0`) resolves to the matching tag (`v1.3.0`) when only that one exists. If neither tag exists, stop and list the real tags (`gh api repos/{owner}/{repo}/tags --jq '.[].name'`).

## Hard Rules

- Never invent changes. Every item traces back to a PR, an issue, or a changelog entry in the range; keep that reference next to the item in the draft (`#123`).
- Never claim a change does more than its PR, issue, or changelog entry says. If the user impact is unclear, ask or leave the item out; do not guess.
- Leave out internal changes: refactors, CI, chores, tests, build, docs about the project's own development, and dependency bumps with no user impact. A dependency bump stays only when it fixes a security issue or changes something users see or must do.
- Breaking changes go first, each with what users need to do (the exact option, command, or setting to change).
- Group the rest by what users notice: new features, improvements, fixes. Drop empty groups.
- Write for users: what they can do now, what works better, what stopped breaking. No commit hashes, scopes, or conventional-commit prefixes in the text.
- Write in the requested language, defaulting to English. Keep product names, commands, options, and code as they are.
- Never edit a GitHub Release without showing the final body and receiving an explicit yes.

## Writing style

Load the `natural-writing` skill before drafting any text (if it is missing, install it with `npx @jsisques/skills add natural-writing --agent <agent>`, where `<agent>` is `opencode`, `claude`, `codex`, `agents`, or `all`). Without it, apply at least:

- No invented facts; one concrete fact beats any adjective.
- No em dashes or en dashes. Use a comma, a colon, or a plain hyphen.
- No AI vocabulary: potenciar, impulsar, clave, crucial, apasionado, proactivo; delve, leverage, robust, seamless, showcase.
- No formula rhythms: forced triplets, "no es X, es Y", staccato fragments, "¿El resultado?", trailing gerund analysis, generic closers.
- Sentence-case Spanish headings, no emoji bullets, no chat residue ("Aquí tienes", "Espero que te sirva").

## Decision Gates

| Situation | Action |
|-----------|--------|
| No `CHANGELOG.md` and no Release body for `<to>` | Continue with PRs and issues only; say so in the output |
| A commit in the range has no PR (direct push) | Use its commit message as the source and apply the same filter |
| More than 100 PRs in the range | Tell the user the size and confirm before reading every PR |
| A PR is ambiguous about user impact | Read its linked issues; still unclear, ask or leave it out and list it as skipped |
| Everything in the range is internal | Say there are no user-facing changes; offer a one-line note instead of full notes |
| No GitHub Release exists for `<to>` | Offer `gh release create <to> --verify-tag --notes-file <file>`; run it only after an explicit yes |
| `<to>` is the first release (no older tag) | Use every commit reachable from `<to>` (`git log {to}` or `gh api "repos/{owner}/{repo}/commits?sha={to}&per_page=100" --paginate`) instead of the compare range; skip the `ahead` check |
| The Release body is the generated changelog (release-please, semantic-release) | Replace it with the release notes; the technical detail stays in `CHANGELOG.md`, which the notes link |
| The Release body already has hand-written text | Show the diff between the current and the new body; ask whether to replace or prepend |

## Execution Steps

1. **Resolve the range.** Confirm both tags exist and that `<from>` is older than `<to>` (`gh api repos/{owner}/{repo}/compare/{from}...{to} --jq .status` returns `ahead`).
2. **Read the technical changelog**, when there is one:
   - The Release body: `gh release view {to} --repo {owner}/{repo} --json body --jq .body`.
   - `CHANGELOG.md` at `<to>`: `gh api repos/{owner}/{repo}/contents/CHANGELOG.md?ref={to} -H "Accept: application/vnd.github.raw"`. Keep only the sections for versions after `<from>` up to `<to>`.
3. **List the commits in the range:** `gh api --paginate "repos/{owner}/{repo}/compare/{from}...{to}?per_page=100" --jq '.commits[] | {sha, message: .commit.message}'`.
4. **Find the merged PRs** for those commits: `gh api repos/{owner}/{repo}/commits/{sha}/pulls --jq '.[] | select(.merged_at != null) | .number'`. Deduplicate the numbers. This works the same with merge, squash, and rebase merges, and with or without release-please or semantic-release.
5. **Read each PR and its closed issues:** `gh pr view {number} --repo {owner}/{repo} --json number,title,body,labels,url,closingIssuesReferences`. For every closing issue: `gh issue view {issue} --repo {owner}/{repo} --json number,title,body,labels,url`. Issues explain why the change matters to users; prefer their wording of the problem over the PR's implementation detail.
6. **Classify every source item** as breaking, feature, improvement, fix, or internal. Signals, strongest first: a breaking marker (`!`, `BREAKING CHANGE`, a `breaking` label), labels (`bug`, `enhancement`, `dependencies`), the changelog section, the conventional-commit type. Drop internal items, and keep the list of what was dropped and why.
7. **Draft the release notes** in Markdown with the template below, in the requested language, after loading `natural-writing`. Merge items that describe the same user-facing change into one line that cites every source.
8. **Draft the social post**: two to four sentences, the version, the one or two changes users will care about most, and the link to the Release. No hashtag walls, no emoji bullets.
9. **Self-check:** every line cites a source from steps 2 to 5; no internal change slipped in; breaking changes come first and each says what to do; no em or en dashes; no slop.
10. **Show both drafts** with the skipped items, then ask whether to update the GitHub Release for `<to>`.
11. **Only after an explicit yes**, write the release notes to a temporary file and run `gh release edit {to} --repo {owner}/{repo} --notes-file <file>`. Read it back with `gh release view {to} --json body` and confirm it matches.

## Release notes template

```markdown
## {Product} {to}

{One or two sentences on what this version is about for users.}

### Breaking changes

- {What changed.} {What to do: the exact command, option, or setting.} (#{pr})

### New

- {What users can do now.} (#{pr})

### Improved

- {What works better, and for whom.} (#{pr})

### Fixed

- {What no longer goes wrong, described as the user saw it.} (#{pr}, closes #{issue})

**Full changelog:** https://github.com/{owner}/{repo}/blob/{to}/CHANGELOG.md
```

Translate the headings when writing in another language. Drop any section with no items.

The full changelog link points to the repository's `CHANGELOG.md` at the `<to>` tag. Only when that file does not exist at `<to>`, link the compare view instead: `https://github.com/{owner}/{repo}/compare/{from}...{to}`, or `https://github.com/{owner}/{repo}/commits/{to}` for a first release.

## Output Contract

1. The release notes in Markdown.
2. The social post.
3. The sources used (changelog, Release body, number of PRs and issues read) and the items left out, each with its reason.
4. Whether the GitHub Release was updated, created, or left unchanged, with the command run and its readback.
