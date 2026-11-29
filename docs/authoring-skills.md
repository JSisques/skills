# Authoring skills

Add a directory under `skills/`, commit it with a `feat:` commit, and the next release ships it.

## Quick path

1. Create `skills/<name>/SKILL.md` (kebab-case `<name>`).
2. Start it with the frontmatter below.
3. Run `npm test`: the catalog test fails if the frontmatter is invalid.
4. Try it locally: `node bin/cli.js add <name> -a opencode --force`.
5. Commit: `feat(skills): add <name>` (or `fix(skills): …` for a change to an existing skill).

## Frontmatter contract

```yaml
---
name: my-skill            # must equal the directory name, kebab-case
description: "Trigger: words that should activate it. One sentence on what it does."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "1.0"
---
```

`name` and `description` are required and checked by `test/catalog.test.js`. The description is what agents read to decide whether to load the skill, so put trigger phrases first.

## Skills that write text for people

If the skill produces prose someone will read (posts, profiles, CVs, PR bodies, review comments), add a `## Writing style` section before `## Decision Gates` that loads `natural-writing` and keeps the five fallback rules. Copy it from `skills/cv-builder/SKILL.md`. Its output templates must not contain em or en dashes either.

## Optional files

| Directory | Use for |
|-----------|---------|
| `assets/` | Templates and payloads the skill copies or fills in |
| `references/` | Longer examples or guides the skill links to |

Everything inside `skills/<name>/` is copied on install, so keep it self-contained: reference files by relative path, never by absolute path.

## Syncing with a local install

The repo is the source of truth. After editing a skill here, reinstall it with `node bin/cli.js update <name> -a <agent>`; do not edit the installed copy in `~/.config/opencode/skills` and forget to bring it back.
