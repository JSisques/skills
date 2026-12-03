---
name: post-release-checks
description: "Trigger: post-release checks, post-release checklist, checks after deploy, what to check after the release, archive post-release checks, comprobaciones post-release, qué comprobar tras el despliegue, archivar checks. Write and maintain the post-release checklist of a repository: add the server checks a change needs, each with its exact command and expected output, and archive the checks that passed on a deployed release into a per-version check list."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "1.0"
---

## Activation Contract

Use when a change needs checks on a server once its release is deployed, because CI and a plan (`tofu plan`, `terraform plan`, a dry run) cannot prove it: a service that must answer, a timer that must fire, a migration that must have run. Also use after a deploy, to archive the checks that passed. Not for running the checks against a server, writing tests, CI jobs, release notes or changelogs.

The skill has two modes:

1. **Add**: from a change (diff, PR or issue), add the items it needs to the live list.
2. **Archive**: after a deploy, move the items the user confirms as passed to `<archive-dir>/<version>/check-list.md` and keep the rest in the live list.

Pick the mode from the request. When it is unclear, ask which one, in one message, and wait.

## Inputs

| Input | Required | Default |
|-------|----------|---------|
| Mode | Yes | Inferred from the request; ask when unclear |
| The change (diff, PR or issue link, or branch) | Add mode | None; ask for it |
| The deployed version | Archive mode | None; ask for it (for example `v0.3.1`) |
| The items that passed | Archive mode | None; ask for them, never assume |
| Live list path | No | `docs/post-release-checks.md` |
| Archive directory | No | `docs/post-release-checks/` |
| Repository | No | The current working directory |

Before taking the defaults, look for an existing live list: a path the user gives wins, then a path named in the repository docs (`grep -rn 'post-release' docs README.md`), then the defaults. Read a PR with `gh pr view <n> --comments` and `gh pr diff <n>`, an issue with `gh issue view <n> --comments`. Ask only for what you cannot get from the input, in one message.

## Hard Rules

- Every item has an exact command, in a fenced block, and its expected output as a trailing comment. A check that is a manual step (click on the router, send a message from another account) still ends with a command that proves it worked.
- Never invent a command, a host, a container ID, a unit name, a path or an expected output. Each one comes from the change (code, config, docs) or from the user. When one is missing, ask for it; if the user cannot give it, leave the item out of the list and report it as missing. Never write a placeholder such as `<host>` into the list.
- Never tick an item the user has not confirmed as passed on a deployed release. A passing CI run, a plan or a local test is not a confirmation.
- Archive mode ticks only the items the user names as passed. Every other item stays unticked in the archive and stays in the live list.
- Relative links must resolve from the file they are written in. Rewrite them when moving text between the live list and the archive, and check every target exists.
- Write nothing to disk until the user has seen the full draft (every file and every change) and said yes.
- Never run the checks against a server, and never commit, unless the user asks.

## Writing style

Load the `natural-writing` skill before drafting the item text (if it is missing, install it with `npx @jsisques/skills add natural-writing --agent <agent>`, where `<agent>` is `opencode`, `claude`, `codex`, `agents`, or `all`). Without it, apply at least:

- No invented facts; one concrete fact beats any adjective.
- No em dashes or en dashes. Use a comma, a colon, or a plain hyphen.
- No AI vocabulary: potenciar, impulsar, clave, crucial; delve, leverage, robust, seamless, showcase.
- No formula rhythms: forced triplets, "no es X, es Y", generic closers.

On top of that, the checklist voice: each item says in one sentence what must be true on the server, in the present tense, and the command proves it. Follow the language of the existing list; English when there is none.

## Format of the live list

The live list holds only the pending checks. In order:

1. `# Post-release checks` and one paragraph: what the list is for, that each item names the change that added it, and that passed items move to `<archive-dir>/<version>/check-list.md`, with links to the existing archives.
2. Where to run the commands (from which machine or network), then a fenced block that confirms the release is deployed, with its expected output.
3. One H2 per domain (`## Network`, `## AI`, `## Monitoring`), following the domains the repository already uses in its docs.
4. One H3 per change, with a link to the issue, PR or ADR that added it: `### Egress proxy ([#145](https://github.com/<owner>/<repo>/issues/145))`.
5. Under each H3, one `- [ ]` item per check: the sentence, then the commands in a fenced block indented under the item, each with its expected output as a trailing comment (`# active`, `# the same values before and after`).
6. After the items of a change, `Details: [<domain doc>](<path>#<anchor>).` linking the section of the domain doc where the commands also live. When no domain doc holds them, ask the user where they belong; do not invent the link.

An item that can only be checked on the deploy of the next release, or on the first release that changes something, starts by saying so: "On the deploy of the next release, ..." or "On the first release that changes `squid_allowlist`, ...".

Example:

````markdown
# Post-release checks

What to check on the server once a release is deployed, for changes that CI and `tofu plan` cannot prove. Each item names the change that added it. Once an item has passed on a deployed release, move it to [`post-release-checks/<version>/check-list.md`](post-release-checks/), ticked; the commands stay in the document of its domain. Archived checks: [v0.3.0](post-release-checks/v0.3.0/check-list.md).

Run every command from any machine on the LAN. First, confirm the release is deployed:

```bash
ssh root@192.168.0.200 'cat /var/lib/deploy-agent/deployed-version'   # vX.Y.Z
```

## Network

### Egress proxy ([#145](https://github.com/acme/infra/issues/145))

- [ ] Squid is running and denies a domain outside the allowlist:
  ```bash
  ssh root@192.168.0.200 'pct exec 206 -- systemctl is-active squid'   # active
  curl -s -o /dev/null -w '%{http_code}\n' -x http://192.168.0.206:3128 https://example.com   # 403
  ```
- [ ] On the deploy of the next release, Squid is reloaded, not restarted: the same main process before and after.
  ```bash
  ssh root@192.168.0.200 'pct exec 206 -- systemctl show -p MainPID squid'   # the same value before and after
  ```

Details: [domains/network.md](domains/network.md#check-the-egress-proxy).
````

## Format of the archive

Each deployed release that had checks gets `<archive-dir>/<version>/check-list.md`. It is the live list as it was when the checks ran, with:

1. A header: the title names the release (`# Post-release checks of v0.3.1`), then one paragraph naming the PR that archived the items and anything notable found while checking (a check that needed a second try, a value that differed from the expected output, a fix that followed). Leave the PR as a question to the user when it does not exist yet.
2. The items the user confirmed as passed, ticked `- [x]`.
3. The items still pending, left `- [ ]`, with a note when they wait for the next release. They also stay in the live list.
4. Every relative link adjusted to the new depth (see Link rewriting).

Example, for `docs/post-release-checks/v0.3.1/check-list.md`:

````markdown
# Post-release checks of v0.3.1

The checks run on v0.3.1, archived in [#190](https://github.com/acme/infra/pull/190). The proxy needed a second deploy: the first one left the old allowlist until Squid was reloaded by hand. The pending item is still in the [live list](../../post-release-checks.md).

## Network

### Egress proxy ([#145](https://github.com/acme/infra/issues/145))

- [x] Squid is running and denies a domain outside the allowlist:
  ```bash
  ssh root@192.168.0.200 'pct exec 206 -- systemctl is-active squid'   # active
  curl -s -o /dev/null -w '%{http_code}\n' -x http://192.168.0.206:3128 https://example.com   # 403
  ```
- [ ] On the deploy of the next release, Squid is reloaded, not restarted: the same main process before and after.
  ```bash
  ssh root@192.168.0.200 'pct exec 206 -- systemctl show -p MainPID squid'   # the same value before and after
  ```

Details: [domains/network.md](../../domains/network.md#check-the-egress-proxy).
````

## Link rewriting

The archive sits two directories below the live list by default (`docs/post-release-checks.md` and `docs/post-release-checks/<version>/check-list.md`), so `domains/network.md` becomes `../../domains/network.md` and `../ai/rules.py` becomes `../../../ai/rules.py`. For any configured paths:

1. Leave absolute URLs (`https://...`), `mailto:` links and links inside fenced code blocks unchanged.
2. Resolve each relative link against the directory of the file it came from, then rewrite it relative to the directory of the file it goes to.
3. A link to the archive directory itself (`post-release-checks/`) from the live list becomes `../` in the archive, and a link to the live list becomes `../../post-release-checks.md`.
4. A bare `#anchor` keeps working only when its heading is copied too; otherwise point it at the live list (`../../post-release-checks.md#anchor`).
5. Check every rewritten path exists (`test -e <path>` from the file's directory). When the repository has a link checker in CI (`lychee`, `markdown-link-check`), run it with the CI arguments and report the result.

## Decision Gates

| Situation | Action |
|-----------|--------|
| The change needs no server check (docs only, a test, a CI job, a refactor a plan proves) | Say so with the reason; add nothing |
| A command or expected output cannot be derived from the change | Ask the user for it; if they cannot give it, leave the item out and report it as missing |
| No live list exists | Draft one with the intro, the where-to-run line and the deployed-version block, asking the user for that command and its output |
| No domain for the change in the live list | Add an H2 named after the domain doc the change belongs to; ask when there is none |
| The change already has an H3 in the live list | Add the new items under it; never duplicate the H3 |
| The user does not say which items passed | Ask, listing every pending item; tick nothing until they answer |
| An item depends on another one that is still pending ("once the check above passes") | Keep both pending unless the user confirms both |
| `<version>/check-list.md` already exists | Merge into it: tick the newly confirmed items, add the missing ones, keep the header and add the new findings to it |
| A version that was never deployed | Stop and ask; archive only checks run on a deployed release |
| The user rejects the draft or asks for changes | Revise and show the full draft again; write nothing in between |

## Execution Steps

### Add mode

1. **Collect the change.** Read the diff, PR or issue. List what only a deployed server can prove: services, timers, ports, DNS, firewall rules, credentials, migrations, backups, alerts.
2. **Find the commands.** Take each command and its expected output from the change (scripts, unit files, config, the domain doc, the PR's "How tested") or from the user. Note where each one came from.
3. **Locate the live list** and read it: domains, existing H3s, language, where-to-run line.
4. **Draft the items** under the right H2 and H3, with the issue, PR or ADR link, the commands and expected output, the next-release wording where it applies, and the `Details:` link.
5. **Self-check:** every item has an exact command and an expected output with a known source; no placeholder; every link resolves; no duplicate H3.
6. **Show the draft** (see Output Contract) and wait for an explicit yes, then write it.

### Archive mode

1. **Collect the version and the passed items.** Confirm the version is deployed (ask for the output of the deployed-version block when the user has not given it). List every pending item in the live list and ask which ones passed and whether anything notable happened, unless the user already said.
2. **Build the archive:** the live list as it is, with the release header, the confirmed items ticked, the rest unticked, and every relative link rewritten for the new depth.
3. **Build the new live list:** remove the confirmed items; drop an H3 or H2 left empty; keep every pending item as it was; add the new archive to the intro's list of archives.
4. **Update the docs index** (`docs/README.md` or similar) when it lists the archives.
5. **Self-check:** passed items appear ticked in the archive and nowhere in the live list; every other item is unticked in both; every relative link in both files resolves.
6. **Show the draft** and wait for an explicit yes, then write it.

After writing, show `git status --short` so the user sees every touched file. Do not commit unless the user asks.

## Output Contract

The draft, before writing anything:

1. The mode, and the paths of the live list and the archive, with why (given, found in the docs, or default).
2. Add mode: the new items as they will appear, each command with the source of its command and expected output. Archive mode: the full archive file, and the live list as before and after.
3. Every rewritten link, as before and after.
4. What is missing: commands or expected output the user must give, items left out, and the questions to answer.

After the yes: the list of files written or changed, and the link check result when one ran.
