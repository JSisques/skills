---
name: readme-generator
description: "Trigger: generate README, create README, improve README, crear README, mejorar README, README badges, add badges. Write or improve a repository README.md with badges built from real repository and registry data."
license: Apache-2.0
metadata:
  author: "jsisques"
  version: "1.0"
---

## Activation Contract

Use when the user wants a `README.md` created from scratch or an existing one improved, including its badges. Not for docs sites, changelogs, or contribution guides on their own.

## Hard Rules

- Never invent facts. Commands, scripts, options, versions, and requirements come from the repository (manifests, scripts, CLI help, CI files). If something is unknown, ask or mark `[TODO: ...]`.
- Every badge points at real data. Add one only after checking its source exists; never add a badge for an unpublished package, a missing workflow, or a missing license.
- Lead with what the project does and how to use it: one-sentence description, then the shortest working quick start. Background, architecture, and history go later or into `docs/`.
- Every code block must be runnable as written in this repository. Verify each command against the manifest or by running it when it is safe and has no side effects.
- An existing README is edited in place: keep correct content, sections, and links; fix what is wrong or stale. Never overwrite without showing the diff first.
- No em dashes (—) or en dashes (–) anywhere, templates included. Use a comma, a colon, or a plain hyphen.
- English unless the user or the existing README uses another language.

## Writing style

Load the `natural-writing` skill before drafting any text (if it is missing, install it with `npx @jsisques/skills add natural-writing --agent <agent>`, where `<agent>` is `opencode`, `claude`, `codex`, `agents`, or `all`). Without it, apply at least:

- No invented facts; one concrete fact beats any adjective.
- No em dashes (—) or en dashes (–).
- No AI vocabulary: potenciar, impulsar, clave, crucial, apasionado, proactivo; delve, leverage, robust, seamless, showcase.
- No formula rhythms: forced triplets, "no es X, es Y", staccato fragments, "¿El resultado?", trailing gerund analysis, generic closers.
- Sentence-case Spanish headings, no emoji bullets, no chat residue ("Aquí tienes", "Espero que te sirva").

## Badges

Default set, each only when its check passes. Order: CI, version, downloads, license.

| Badge | Check first | Markdown |
|-------|-------------|----------|
| CI | A workflow file exists in `.github/workflows/` and has runs on the default branch (`gh run list -w <file> -L 1`) | `[![CI](https://github.com/{owner}/{repo}/actions/workflows/{file}/badge.svg)](https://github.com/{owner}/{repo}/actions/workflows/{file})` |
| npm version | `npm view {pkg} version` returns a version | `[![npm](https://img.shields.io/npm/v/{pkg})](https://www.npmjs.com/package/{pkg})` |
| npm downloads | `https://api.npmjs.org/downloads/point/last-month/{pkg}` returns 200 (npm publishes stats about a day after the first release) | `[![downloads](https://img.shields.io/npm/dm/{pkg})](https://www.npmjs.com/package/{pkg})` |
| PyPI version | `https://pypi.org/pypi/{pkg}/json` returns 200 | `[![PyPI](https://img.shields.io/pypi/v/{pkg})](https://pypi.org/project/{pkg}/)` |
| PyPI downloads | `https://pypistats.org/api/packages/{pkg}/recent` returns 200 | `[![downloads](https://img.shields.io/pypi/dm/{pkg})](https://pypi.org/project/{pkg}/)` |
| crates.io version | `https://crates.io/api/v1/crates/{crate}` returns 200 | `[![crates.io](https://img.shields.io/crates/v/{crate})](https://crates.io/crates/{crate})` |
| crates.io downloads | Same as crates.io version | `[![downloads](https://img.shields.io/crates/d/{crate})](https://crates.io/crates/{crate})` |
| Go reference | `go.mod` module path is public on pkg.go.dev | `[![Go Reference](https://pkg.go.dev/badge/{module}.svg)](https://pkg.go.dev/{module})` |
| License | A `LICENSE` file exists and GitHub detects it (`gh repo view --json licenseInfo`) | `[![License](https://img.shields.io/github/license/{owner}/{repo})](LICENSE)` |

Only on request: coverage (needs a real coverage service), stars, runtime version (`node`, `python`), last commit, custom shields. Go modules have no download count; say so instead of adding a substitute.

## Decision Gates

| Situation | Action |
|-----------|--------|
| No manifest found | Use the generic template; ask the user for the one-sentence description and the run command |
| Package not published yet | Skip version and downloads badges; tell the user they can rerun after the first release |
| Published but the downloads API has no data yet | Skip the downloads badge; tell the user to rerun in a day or two |
| Remote is not GitHub | Skip CI and license badges built on GitHub URLs; use the registry badges only |
| README already exists | Show the planned diff and wait for approval before writing |
| Description in the manifest is missing or vague | Ask for one sentence on what the project does; do not write marketing copy |

## Execution Steps

1. Detect the stack from real manifests: `package.json`, `pyproject.toml`, `go.mod`, `Cargo.toml`. Several can coexist; use the one that defines the published artifact. None found: generic.
2. Collect facts: name, description, install and run commands, scripts, CLI options (`--help`), required runtime, license, remote (`gh repo view --json nameWithOwner,defaultBranchRef,licenseInfo`), workflows, and an existing `docs/` folder to link.
3. Run every badge check from the table; keep only the ones that pass.
4. Draft with `assets/readme-template.md`: title, badges, one-sentence description, quick start, usage, configuration, documentation links, contributing, license. Drop sections that have no real content.
5. Existing README: merge into its structure, show the diff, apply after approval.
6. Self-check: every command exists, every badge URL renders a value (not "invalid" or "not found"), every relative link resolves, no em or en dashes, no slop.

## Output Contract

The path written, the badges added with the check that justified each, the badges skipped with the reason, and the `[TODO]` list the user must fill in.
