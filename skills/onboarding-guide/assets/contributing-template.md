# Contributing to {project-name}

{One or two sentences: what the project is and who uses it. Link the README for details.}

## Repository map

| Path | What it holds |
|------|---------------|
| `{folder}/` | {one line, read from the folder's own README, manifest or code} |

{Monorepos: list every workspace package or app with its path and purpose, and the workspace globs from the workspace config.}

## Prerequisites

- {Runtime and version, from `engines`, `.nvmrc`, `.tool-versions` or CI}
- {Package manager and version, from `packageManager` or the lockfile}
- {Services or tools the tests need, such as Docker or a database}
- TODO: {access, accounts or secrets the repository does not describe}

## Setup

```bash
{clone command}
{install command with the repository's package manager}
{any setup script the repository defines, such as copying `.env.example`}
```

## Everyday commands

| Task | Command |
|------|---------|
| {Run the app or dev server} | `{script}` |
| {Run the tests} | `{script}` |
| {Lint} | `{script}` |
| {Format} | `{script}` |
| {Build} | `{script}` |

{Monorepos: how to run one script in one package, with a real package name.}

The checks a pull request must pass: {list from the CI workflows, with the command that reproduces each one locally}.

## Conventions

- **Commits:** {convention and its source, such as commitlint config or release tooling}. Otherwise: TODO.
- **Branches:** {naming rule and its source}. Otherwise: TODO.
- **Pull requests:** {template, required checks, reviewers from CODEOWNERS, merge policy}. Otherwise: TODO.
- **Code style:** {linters, formatters and hooks, and when they run}.

## Releases

{What the release tool does on its own and what a contributor must do, such as adding a changeset. Link the release docs if they exist.}

## Where decisions live

- [{doc title}]({relative path}): {what it covers}
- [Architecture decision records]({adr folder}): {one line}

## Getting help

TODO: {where to ask questions: issues, discussions, chat, owners}
