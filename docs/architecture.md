# Architecture

The repo is both the source of truth for the skills and the npm package `@jsisques/skills` that installs them.

## Layout

```text
skills/<name>/SKILL.md   one directory per skill (plus optional assets/, references/)
src/index.js             library: catalog, agent paths, add/update/remove
bin/cli.js               CLI entry point (`jsisques-skills`)
test/                    node:test suites (catalog validation + CLI end-to-end)
docs/                    this documentation
.github/workflows/       CI and release automation
odd/tasks/               feature documents used while building the repo
```

## Decisions

| Topic | Decision | Why |
|-------|----------|-----|
| Runtime | Node >= 22, ESM, zero dependencies | `npx` starts fast and there is nothing to audit or update |
| Install method | Copy the whole skill directory | Works on every OS (no symlink permissions on Windows) and survives `npx` cache cleanup |
| Target selection | `--agent` is required | Installing into the wrong tool silently is worse than one extra flag |
| Existing skills | `add` skips them unless `--force`; `update` replaces only what is already installed | Never overwrite local edits by accident, and never install a skill nobody asked for |
| Catalog | Built from `skills/*/SKILL.md` frontmatter | Adding a skill needs no code change |
| Published files | `bin/`, `src/`, `skills/` (see `files` in `package.json`) | Docs, tests and tooling stay out of the tarball |

## Flow

```text
jsisques-skills add <skill> --agent <a,b> [--project]
  -> listSkills()        validates names against skills/
  -> resolveTargets()    maps agents + scope to unique directories
  -> addSkill()          copies skills/<skill> to <target>/<skill>
```
