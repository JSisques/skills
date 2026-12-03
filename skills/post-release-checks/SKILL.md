---
name: post-release-checks
description: "Trigger: post-release checks, post-release checklist, verify after deploy, checks after release, archive post-release checks, comprobaciones post-release, verificar tras desplegar. Write and maintain the post-release checklist: add the server checks a change needs (exact command plus expected output) to the live list, and after a deploy archive the checks the user confirms as passed into a per-version check list."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "1.0"
---

## Activation Contract

Use when a change needs to be checked on a server after the release that ships it is deployed, because CI and a plan cannot prove it (a cron that must fire, a backup that must land, a service that must answer on the network, a migration that must have run). Two modes:

- **Add**: from a change (diff, PR or issue), add the items it needs to the live list.
- **Archive**: after a deploy, move the items the user confirms as passed to `<version>/check-list.md` and keep the rest in the live list.

Not for running the checks against a server, CI test plans, or release notes.

## Inputs

| Input | Required | Default |
|-------|----------|---------|
| Mode | Yes | Add when the user gives a change; Archive when the user names a deployed version or reports results |
| The change (diff, PR or issue link, or description) | Add mode | None; ask for it |
| The released version and the results per item | Archive mode | None; ask for them |
| The PR that archives the items | Archive mode | Ask; leave a `TODO` placeholder only if the user says it does not exist yet |
| Live list path | No | `docs/post-release-checks.md` |
| Archive directory | No | `docs/post-release-checks/` |
| Repository | No | The current working directory |

Use the paths the user gives over the defaults. When the defaults do not exist, look for an existing file named like `post-release-checks.md` or a directory with `<version>/check-list.md` files (`git ls-files '*check-list.md' '*post-release*'`) before creating new ones. When the input is an issue or PR link, read it with `gh issue view <n> --comments` or `gh pr view <n> --comments` and `gh pr diff <n>`. Ask only for what you cannot get from the input, in one message.

## Hard Rules

- Every item has an exact command and its expected output. Never invent either. Derive them from the change (the unit name, the path, the port, the schedule it adds), from the domain doc that already documents the command, or from the user. When one of them cannot be derived, ask; do not write the item with a plausible guess.
- Archive mode ticks `[x]` only the items the user explicitly confirms as passed on that release. Failed, skipped, unconfirmed and next-deploy items stay unticked: pending items stay in the live list, and an item that was checked and failed stays in the live list too and is noted in the archive header.
- Archive mode rewrites every relative link so it still resolves from `<version>/check-list.md`.
- Follow the repository's existing list over the template below: heading levels, where the commands run, the deployed-release block and the wording of `Details:`.
- Write nothing to disk until the user has seen every change (new items, or the archive file plus the live list after removal) and said yes. Do not commit unless the user asks.
- Never run the commands yourself against a server; this skill writes the list, it does not check it.

## Live list format

`docs/post-release-checks.md` holds the pending checks only:

1. An H1 and one line saying where to run the commands (host, user, directory).
2. A block that confirms the release is deployed, with its command and expected output, so nobody checks against the old release.
3. One H2 per domain (backups, monitoring, networking, a service name).
4. One H3 per change, linking the issue or ADR that added it.
5. Under it, one `- [ ]` item per check: a short sentence of what must be true, the exact command in a fenced block indented under the item, its expected output as a trailing comment on the command (`# expect: ...`), then `Details:` linking the domain doc where the command also lives.
6. An item that can only be checked on the deploy of the next release (for example, a migration that runs on upgrade, or a job that only fires after a restart) says so at the start: `On the deploy of the next release:`.

Example:

````markdown
# Post-release checks

Run these on `nas01` as `admin` from `/opt/homelab` after a release is deployed. Each item is removed from this list once it has passed on a deployed release and archived under [post-release-checks/](post-release-checks/).

## Confirm the release is deployed

```bash
cat /opt/homelab/VERSION  # expect: the version you are checking, for example 1.4.0
```

## Backups

### Nightly restic backup of `/srv/photos` ([#142](https://github.com/OWNER/homelab/issues/142))

- [ ] The backup timer is scheduled.

  ```bash
  systemctl list-timers restic-photos.timer --no-pager  # expect: one row with NEXT at 03:00
  ```

  Details: [backups.md](backups.md#photos)

- [ ] On the deploy of the next release: last night's snapshot exists.

  ```bash
  restic -r /mnt/backup/photos snapshots --latest 1  # expect: one snapshot dated today
  ```

  Details: [backups.md](backups.md#photos)

## Networking

### Grafana behind the reverse proxy ([ADR 0007](adr/0007-reverse-proxy.md))

- [ ] Grafana answers through the proxy.

  ```bash
  curl -sI https://grafana.home.lan | head -1  # expect: HTTP/2 200
  ```

  Details: [networking.md](networking.md#grafana)
````

## Archive format

`docs/post-release-checks/<version>/check-list.md` records what was checked on one release:

1. An H1 naming the release: `# Post-release checks: <version>`.
2. A header: the release (with a link to its tag or release page when there is one), the PR that archived the items, the date, and anything notable found while checking (a failure, a workaround, an output that differed). Write `Nothing notable.` when there was nothing.
3. The same H2 and H3 structure as the live list, holding only the archived items.
4. Items that passed ticked `[x]`. Items that belong to an archived change but are still pending (for example, next-deploy items) stay unticked here, marked `Still pending, kept in the live list.`, and stay in the live list as well.
5. Every relative link adjusted to the new depth.

Example, archiving the backups section above after 1.4.0 was deployed:

````markdown
# Post-release checks: 1.4.0

- Release: [v1.4.0](https://github.com/OWNER/homelab/releases/tag/v1.4.0)
- Archived in: [#191](https://github.com/OWNER/homelab/pull/191)
- Checked on: 2026-11-20
- Notable: the timer first showed NEXT at 04:00 because the host was still on UTC; fixed by setting the timezone, then it showed 03:00.

## Backups

### Nightly restic backup of `/srv/photos` ([#142](https://github.com/OWNER/homelab/issues/142))

- [x] The backup timer is scheduled.

  ```bash
  systemctl list-timers restic-photos.timer --no-pager  # expect: one row with NEXT at 03:00
  ```

  Details: [backups.md](../../backups.md#photos)

- [ ] On the deploy of the next release: last night's snapshot exists. Still pending, kept in the live list.

  ```bash
  restic -r /mnt/backup/photos snapshots --latest 1  # expect: one snapshot dated today
  ```

  Details: [backups.md](../../backups.md#photos)
````

## Link rewriting

Archive files sit deeper than the live list, so relative links must be recomputed:

1. Resolve each relative link target against the live list's directory (`docs/` for the defaults): `backups.md#photos` is `docs/backups.md#photos`.
2. Make it relative to the archive file's directory (`docs/post-release-checks/<version>/`): `../../backups.md#photos`.
3. Keep the anchor and query unchanged.
4. Leave absolute URLs (`https://...`), root-relative links (`/docs/...`) and `mailto:` links unchanged.
5. A link to the live list itself (`post-release-checks.md`) or to an anchor only inside it (`#backups`) becomes a link to the live list from the archive: `../../post-release-checks.md#backups`.
6. With non-default paths, compute the depth from the actual paths; never assume two levels.
7. After writing, check that every rewritten relative target exists in the repository (`test -e <resolved path>` for each, without the anchor) and report any that does not.

## Decision Gates

| Situation | Action |
|-----------|--------|
| Add mode: the change has nothing CI or a plan cannot prove | Say no post-release check is needed and why; write nothing |
| Add mode: the command or the expected output cannot be derived | List the missing pieces per item and ask; stop and wait |
| Add mode: an item for the same change already exists in the live list | Update that H3 instead of adding a duplicate |
| Add mode: the check only makes sense after the next release is deployed | Mark it `On the deploy of the next release:` |
| Archive mode: the user does not say which items passed | List the items of the live list and ask which ones passed on which version; stop and wait |
| Archive mode: an item failed | Keep it unticked in the live list, write the failure under `Notable` in the archive header, and do not archive it as passed |
| Archive mode: `<version>/check-list.md` already exists | Append the new items under the matching headings and extend the header; never overwrite earlier entries |
| Archive mode: an H3 loses all its items in the live list | Remove the H3, and the H2 when it becomes empty |
| The live list does not exist yet (Add mode) | Create it with the H1, the where-to-run line and the deployed-release block; ask for the host and the version command if they are not in the repository |

## Execution Steps

### Add mode

1. **Collect the change.** Read the diff, PR or issue. List what it adds or changes on the server that only a deployed release can show.
2. **Read the live list** and the domain docs it links to, to reuse their headings and commands.
3. **Draft one item per check**: what must be true, the exact command, `# expect: <output>`, and `Details:` linking the domain doc. When the domain doc lacks the command, propose adding it there too.
4. **Self-check:** every item has a command and an expected output traced to the change, a domain doc or the user; nothing is guessed; next-deploy items are marked; the H3 links the issue or ADR.
5. **Show the draft** (see Output Contract) and wait for a yes.
6. **Write** the live list (and domain doc additions, if accepted) and show `git status --short`.

### Archive mode

1. **Collect the version, the archiving PR and the results.** Ask the user which items passed, failed or were not checked, unless they already said.
2. **Split the live list**: passed items go to the archive ticked `[x]`; next-deploy and unchecked items of the same change go to the archive unticked as still pending and stay in the live list; failed items stay in the live list only.
3. **Build `<version>/check-list.md`** with the header, the headings of the archived items and the rewritten links.
4. **Remove the passed items from the live list** and drop headings left empty.
5. **Self-check:** only confirmed items are ticked; nothing pending was removed from the live list; every relative link resolves from its file.
6. **Show the draft** and wait for a yes.
7. **Write** both files, run the link check, and show `git status --short`.

## Output Contract

Before writing:

1. The mode, the paths used, and whether they are defaults or detected.
2. Add mode: the new or changed sections of the live list, in full. Archive mode: the full `<version>/check-list.md` and the live list sections before and after.
3. Anything still missing (a command, an expected output, a result), as questions.

After the yes: the files written, and the result of the link check in Archive mode.
