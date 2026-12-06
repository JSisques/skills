---
name: onboarding-guide
description: "Trigger: CONTRIBUTING.md, contributor guide, onboarding guide, guía de contribución, guía de onboarding, how to contribute, cómo contribuir, write contributing docs. Create a CONTRIBUTING.md from the repository's real structure and tooling: repository map, prerequisites, setup, everyday commands, conventions, releases and where decisions live, with every command taken from real scripts or config and unknowns left as explicit TODOs. Update mode reviews an existing CONTRIBUTING.md and lists each section that no longer matches the code, with the evidence, without rewriting it unless the user approves."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "1.1"
---

## Activation Contract

Use when the user wants a new `CONTRIBUTING.md` (or an equivalent contributor or onboarding guide) for a repository that does not have one, or wants to check an existing one against the code. Covers single packages and monorepos (pnpm, npm or yarn workspaces, Turborepo). Not for writing a README (use `readme-generator`), recording a decision (use `adr-writer`), or changing CI, release or `.github/` configuration.

## Modes

| Mode | Applies when | Result |
|------|--------------|--------|
| Create | No contributor guide exists at the root, in `.github/` or in `docs/` | A new guide, drafted and written after approval (see Execution Steps) |
| Update | A contributor guide already exists, or the user asks to review, audit, refresh or update one | A report of outdated sections with evidence; the file changes only after approval (see Update Mode) |

Pick the mode from the repository, not from the wording: a request to "write a CONTRIBUTING.md" in a repository that already has one runs update mode, and says so. A request to update a guide that does not exist runs create mode, and says so.

## Inputs

| Input | Required | Default |
|-------|----------|---------|
| Repository | No | The current working directory |
| Output path | No | `CONTRIBUTING.md` at the repository root |
| Language | No | The language of the existing docs; English when there are none |
| Audience notes (team-only steps, access requests, contacts) | No | None; those parts become TODOs |

Ask only for what the repository cannot answer, in one message.

## Hard Rules

- Every command in the guide comes from a real source: a script in a manifest (`package.json`, `Makefile`, `justfile`, `Taskfile.yml`, `pyproject.toml`, `Cargo.toml`), a CI workflow step, a tool config, or an existing doc. Record the source of each command while drafting.
- Never invent a command, flag, version, tool, environment variable or convention. Anything the repository does not answer becomes an explicit TODO in the guide: `TODO: <what is missing and who can answer it>`.
- Prefer the command the repository runs over the raw tool: `pnpm test` when a `test` script exists, not `vitest run`.
- Use the package manager the repository uses, detected from its lockfile and the `packageManager` field. Never mix managers in one guide.
- Link to existing docs and ADRs instead of copying their content. Summarize in one line at most, then link.
- Document commit, branch and PR conventions only when the repository defines them (config, template, docs or a CI check). When it does not, leave a TODO; do not infer a convention from the git log alone.
- In create mode, never overwrite an existing `CONTRIBUTING.md`, `.github/CONTRIBUTING.md` or `docs/CONTRIBUTING.md`; switch to update mode instead.
- In update mode, never rewrite, reformat or partially edit the existing guide until the user has seen the report and approved the specific changes. Approving the report is not approving a rewrite.
- Write nothing to disk until the user has seen the full draft and said yes. Do not touch any file other than the guide.

## Writing style

Load the `natural-writing` skill before drafting the guide text (if it is missing, install it with `npx @jsisques/skills add natural-writing --agent <agent>`, where `<agent>` is `opencode`, `claude`, `codex`, `agents`, or `all`). Without it, apply at least:

- No invented facts; one concrete fact beats any adjective.
- No em dashes or en dashes. Use a comma, a colon, or a plain hyphen.
- No AI vocabulary: potenciar, impulsar, clave, crucial; delve, leverage, robust, seamless, showcase.
- No formula rhythms: forced triplets, "no es X, es Y", generic closers.

On top of that, the guide voice: second person, imperative steps, one command per code block line, and short sections a newcomer can scan.

## Discovery

Read the files, do not guess from names. Keep a list of facts, each with the file it came from.

1. **Layout.** `git ls-files` and the top two levels of folders. Skip generated and vendored folders (`node_modules`, `dist`, `build`, `coverage`, `vendor`, `.turbo`). For each main folder, read enough (its README, manifest or a few files) to say what it holds in one line.
2. **Package manager and workspaces.** Lockfile (`pnpm-lock.yaml`, `package-lock.json`, `yarn.lock`, `bun.lockb`), `packageManager` in `package.json`, `pnpm-workspace.yaml`, `workspaces` in `package.json`, `turbo.json`, `nx.json`, `lerna.json`. Other ecosystems: `go.work`, Cargo `[workspace]`, `uv`/`poetry` workspaces.
3. **Runtime versions.** `engines` in `package.json`, `.nvmrc`, `.node-version`, `.tool-versions`, `.python-version`, `rust-toolchain.toml`, `go.mod`, and the versions set in CI (`actions/setup-node` and similar).
4. **Scripts.** Every script in the root manifest and, for monorepos, in each workspace package. Note which ones CI runs.
5. **CI workflows.** `.github/workflows/*.yml`, `.gitlab-ci.yml`, `.circleci/config.yml`, `azure-pipelines.yml`. Note the checks a PR must pass and the exact commands they run. Read them only; never edit them.
6. **Linters and formatters.** ESLint, Biome, Prettier, Ruff, Black, golangci-lint, rustfmt, clippy, EditorConfig, and how they run (script, pre-commit hook, CI).
7. **Tests.** Test runner config (`vitest.config.*`, `jest.config.*`, `playwright.config.*`, `pytest.ini`, `pyproject.toml`), test folders, and the script that runs them. Note anything a test needs: a database, Docker, environment variables (`.env.example`).
8. **Git hooks and commit rules.** Husky, lefthook, `pre-commit`, `simple-git-hooks`, commitlint config, `lint-staged`.
9. **Release tooling.** release-please, Changesets, semantic-release, `np`, goreleaser, tag-triggered workflows. Note what a contributor must do (add a changeset, use Conventional Commits) versus what the tool does on its own.
10. **Existing docs.** Root `README.md`, `docs/`, ADR folders (`docs/adr`, `docs/decisions`, `.adr-dir`), PR and issue templates, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `CODEOWNERS`, `LICENSE`.
11. **Conventions.** Commit style (commitlint, release tooling that parses commits, a docs section), branch naming (docs, CI rules, branch protection notes in docs), PR rules (PR template, required checks, CODEOWNERS, squash or merge policy stated in docs).

## Monorepos

When step 2 finds workspaces or Turborepo:

- In the repository map, list the workspace globs and each package or app with its path and one-line purpose, read from its own `package.json` `description` or README.
- Document root commands first. Then show how to run a script in one package with the repository's own manager syntax: `pnpm --filter <package> <script>`, `npm run <script> -w <package>`, `yarn workspace <package> <script>`, or `turbo run <task> --filter=<package>`. Use the package names that exist, never placeholders, when giving examples.
- With Turborepo, read the tasks from `turbo.json` and say which root scripts call `turbo run`. Mention remote cache only if the repository configures it.
- Note internal dependencies between packages when a package must build before another (`dependsOn` in `turbo.json`, `workspace:` references).

## Decision Gates

| Situation | Action |
|-----------|--------|
| A contributor guide already exists (`CONTRIBUTING.md` at the root, in `.github/` or in `docs/`) | Say where it is and run update mode on it; do not draft a new guide |
| More than one contributor guide exists | List them and ask which one to review; stop and wait |
| More than one lockfile or package manager | Show the evidence and ask which one is current; stop and wait |
| A command appears in a doc but not in any script or config | Leave it out, or keep it with a TODO asking whether it still works |
| CI runs a check with no matching local script | Document the exact CI command as the way to reproduce it locally, citing the workflow |
| No commit, branch or PR convention is defined | Add a TODO in that section; do not propose one unless the user asks |
| Setup needs secrets, access or services the repository does not describe | Add a TODO naming what is missing; never invent values |
| The user rejects the draft or asks for changes | Revise and show the full draft again; write nothing in between |

## Execution Steps

1. **Check for an existing guide.** If one exists, follow Update Mode instead (see Decision Gates).
2. **Run discovery** and keep the fact list with sources.
3. **Load `natural-writing`.**
4. **Draft the guide** from `assets/contributing-template.md`. Drop a section only when the repository has nothing for it and nothing is expected (for example no release process in an internal tool); otherwise keep it with a TODO.
5. **Self-check:**
   - Every command in a code block maps to a source in the fact list.
   - Every unknown is a `TODO:` line, not a guess.
   - The repository map covers every main folder and, in monorepos, every workspace package.
   - Conventions appear only where the repository defines them.
   - Existing docs and ADRs are linked, not copied. Every relative link points to a file that exists.
   - The package manager is the same in every command.
6. **Show the draft** (see Output Contract) and wait for an explicit yes.
7. **Write the guide** to the output path. Show `git status --short` so the user sees the single new file. Do not commit unless the user asks.

## Output Contract

The draft, before writing anything:

1. The output path.
2. The full guide text.
3. A source table: each command or convention in the guide and the file it came from.
4. The list of TODOs left in the guide, so the user can answer them now.

After the yes: the path of the file written.

## Update Mode

Review an existing guide against the repository and report what no longer matches. The goal is a list of outdated sections with proof, not a new guide.

### Steps

1. **Read the guide** and split it into sections by heading. For each section, list its checkable claims: commands, script names, file and folder paths, links, tool and runtime versions, package manager, environment variables, CI checks, and conventions (commits, branches, PRs, releases).
2. **Run discovery** (see Discovery and, when it applies, Monorepos) and keep the fact list with sources.
3. **Check each claim** against the fact list:
   - A command or script that no manifest, CI step or tool config defines any more.
   - A path or relative link that points to a file or folder that does not exist.
   - A version that differs from `engines`, a version file or the CI setup step.
   - A package manager that differs from the lockfile or `packageManager`.
   - A CI check, linter, test runner, hook or release tool the guide names that the repository no longer has, or one the repository has that the guide's section on that topic omits.
   - A convention that contradicts the config that defines it (commitlint, PR template, release tooling).
   - A repository map entry for a folder or workspace package that is gone, or a main folder or package the map is missing.
4. **Classify each section** as `outdated` (at least one claim is contradicted), `unverifiable` (its claims have no source either way, such as team contacts or access steps), or `current`. A claim the repository can neither confirm nor deny is unverifiable, never outdated.
5. **Show the report** (see Update Output Contract) and stop. Do not edit the file.
6. **Propose changes only on request.** If the user asks for fixes, show each proposed change as a before and after excerpt per section, following the Hard Rules and Writing style for new text. Keep sections the user did not approve exactly as they are.
7. **Apply only approved changes.** After an explicit yes, edit only the approved sections, leave every other line untouched, and show `git diff --stat` and `git status --short`. Do not commit unless the user asks.

### Update Decision Gates

| Situation | Action |
|-----------|--------|
| No section is outdated | Say so, list any unverifiable sections, and stop without proposing edits |
| The evidence is ambiguous (two scripts could match, two lockfiles exist) | Report the section as unverifiable with both pieces of evidence; ask instead of guessing |
| The user asks to rewrite the whole guide | Show the full proposed text first and wait for a yes; keep TODOs for unknowns |
| The user approves only some sections | Change only those; leave the rest as they are |

### Update Output Contract

The report, before any edit:

1. The path of the guide reviewed.
2. A table of outdated sections, one row per contradicted claim: section heading, what the guide says (quoted), what the repository shows, and the evidence (file path, and line or key when it helps).
3. The unverifiable sections and what would confirm each one.
4. The current sections, by heading only.
5. A closing question asking whether to propose changes for the outdated sections.

After an approved edit: the path of the file changed and the sections that changed.
