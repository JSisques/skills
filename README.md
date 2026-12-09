# @jsisques/skills

[![CI](https://github.com/JSisques/skills/actions/workflows/ci.yml/badge.svg)](https://github.com/JSisques/skills/actions/workflows/ci.yml) [![npm](https://img.shields.io/npm/v/@jsisques/skills)](https://www.npmjs.com/package/@jsisques/skills) [![License](https://img.shields.io/github/license/JSisques/skills)](LICENSE)

Personal agent skills, versioned in one place and installable into OpenCode, Claude Code, Codex, or any tool that reads `.agents/skills`.

## Quick start

```bash
npx @jsisques/skills list
npx @jsisques/skills add --all --agent all
```

Each skill is a directory copied as-is into the agent's skills folder.

## Usage

Requires Node.js 22 or later. There is nothing to install: `npx` fetches the CLI when you run it.

### Install skills

Name the skills and the agents they are for. `--agent` is required.

```bash
# One skill for Claude Code
npx @jsisques/skills add socratic-method --agent claude

# Several skills for OpenCode and Claude Code
npx @jsisques/skills add pr-review branch-pr --agent opencode,claude

# Every skill for every agent
npx @jsisques/skills add --all --agent all
```

| `--agent` | Installs into (global) |
|-----------|------------------------|
| `opencode` | `~/.config/opencode/skills` |
| `claude` | `~/.claude/skills` |
| `codex` | `~/.codex/skills` |
| `agents` | `~/.agents/skills` |
| `all` | All of the above |

Global installs apply to every project. Add `--project` to install into the current directory instead (`.opencode/skills`, `.claude/skills`, `.agents/skills`).

### Update

`update` replaces the skills you already have with the latest published version. It never installs a skill you did not add.

```bash
# Every installed skill, for every agent
npx @jsisques/skills@latest update --agent all

# Only some skills
npx @jsisques/skills@latest update pr-review branch-pr --agent claude
```

Use `@latest` so `npx` does not reuse an older cached copy of the CLI. `add` skips a skill that is already installed unless you pass `--force`.

### Uninstall

```bash
npx @jsisques/skills remove pr-review --agent claude
```

### Troubleshooting

`npm error notarget No matching version found` right after a release means npm is using cached registry data. Retry with `npx --prefer-online @jsisques/skills list`.

See [docs/cli.md](docs/cli.md) for environment variable overrides and exit codes.

## Skills

| Skill | Use it for |
|-------|------------|
| `adr-writer` | Turning a decision, issue or PR into an ADR that follows the repository's convention, with supersede links and index updates |
| `atomic-task-decomposition` | Splitting large work into atomic units inside an ODD feature document |
| `branch-pr` | Preparing a branch and opening a conventional GitHub PR |
| `branch-pr-preparer` | Approval-gated branch + PR drafting on top of `branch-pr` |
| `complaint-letter` | Drafting a formal complaint to a company or public body with the facts, the applicable regulation, a concrete request and a response deadline |
| `cv-builder` | Building a general ATS-friendly CV in Spanish and English (Markdown + PDF) |
| `cv-tailor` | Adapting the master CV to a specific job offer, with a requirements match report |
| `github-repo-setup` | Baseline GitHub settings: squash merge, branch protection, required checks |
| `interview-prep` | Preparing for a specific interview from the posting, the company and the CV: a sourced company brief, likely questions by interview type, STAR outlines from real experience and questions to ask |
| `job-offer-analyzer` | Comparing a job posting with your CV: strong and partial matches, gaps, red and green signals, and questions for the recruiter |
| `linkedin-copywriter` | Personal-brand LinkedIn posts for a developer/architect |
| `linkedin-profile-optimizer` | Rewriting LinkedIn profile sections with verifiable facts for recruiters and clients |
| `natural-writing` | Writing or reviewing Spanish/English text so it does not read as AI-generated; loaded by the other writing skills |
| `onboarding-guide` | Creating a `CONTRIBUTING.md` from the repository's real layout, scripts, CI and conventions, with unknowns left as TODOs, or reviewing an existing one and listing the sections that no longer match the code |
| `post-release-checks` | Adding the server checks a change needs after its release is deployed, with exact commands and expected output, and archiving the ones that passed per version |
| `pr-convention-review` | Reviewing a PR against team conventions, publishing only after approval |
| `pr-review` | Reviewing a GitHub PR and publishing comments with `gh` after approval |
| `readme-generator` | Writing or improving a repository README with badges built from real data |
| `release-notes` | Turning the changelog, PRs and issues between two tags into plain-language release notes and a social post |
| `script-writer` | Turning an idea or notes into a ready-to-record video script with camera directions, clip markers and estimated duration |
| `socratic-method` | Learning through guided questions instead of direct answers |

## Documentation

- [docs/](docs/README.md): architecture, CLI, authoring skills, releases.

## Contributing

Run `npm test` before committing and use Conventional Commits. See [docs/authoring-skills.md](docs/authoring-skills.md) to add or change a skill.

## License

[Apache-2.0](LICENSE)
