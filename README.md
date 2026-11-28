# @jsisques/skills

[![CI](https://github.com/JSisques/skills/actions/workflows/ci.yml/badge.svg)](https://github.com/JSisques/skills/actions/workflows/ci.yml) [![npm](https://img.shields.io/npm/v/@jsisques/skills)](https://www.npmjs.com/package/@jsisques/skills) [![License](https://img.shields.io/github/license/JSisques/skills)](LICENSE)

Personal agent skills, versioned in one place and installable into OpenCode, Claude Code, Codex, or any tool that reads `.agents/skills`.

## Quick path

```bash
npx @jsisques/skills list
npx @jsisques/skills add socratic-method --agent opencode,claude
npx @jsisques/skills add --all --agent all --project
```

Each skill is a directory copied as-is into the agent's skills folder. See [docs/cli.md](docs/cli.md) for every option and target path.

## Skills

| Skill | Use it for |
|-------|------------|
| `atomic-task-decomposition` | Splitting large work into atomic units inside an ODD feature document |
| `branch-pr` | Preparing a branch and opening a conventional GitHub PR |
| `branch-pr-preparer` | Approval-gated branch + PR drafting on top of `branch-pr` |
| `cv-builder` | Building a general ATS-friendly CV in Spanish and English (Markdown + PDF) |
| `cv-tailor` | Adapting the master CV to a specific job offer, with a requirements match report |
| `github-repo-setup` | Baseline GitHub settings: squash merge, branch protection, required checks |
| `linkedin-copywriter` | Personal-brand LinkedIn posts for a developer/architect |
| `linkedin-profile-optimizer` | Rewriting LinkedIn profile sections with verifiable facts for recruiters and clients |
| `natural-writing` | Writing or reviewing Spanish/English text so it does not read as AI-generated; loaded by the other writing skills |
| `pr-convention-review` | Reviewing a PR against team conventions, publishing only after approval |
| `pr-review` | Reviewing a GitHub PR and publishing comments with `gh` after approval |
| `readme-generator` | Writing or improving a repository README with badges built from real data |
| `socratic-method` | Learning through guided questions instead of direct answers |

## Documentation

- [docs/](docs/README.md): architecture, CLI, authoring skills, releases.

## Contributing

Run `npm test` before committing and use Conventional Commits. See [docs/authoring-skills.md](docs/authoring-skills.md) to add or change a skill.

## License

[Apache-2.0](LICENSE)
