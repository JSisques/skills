# CLI

`jsisques-skills` installs the bundled skills into agent skill directories. Run it without installing anything globally:

```bash
npx @jsisques/skills <command> [options]
```

## Commands

| Command | What it does |
|---------|--------------|
| `list` | Prints every bundled skill and its description |
| `add <skill...>` | Copies skills into each target directory |
| `remove <skill...>` | Deletes those skills from each target directory |

## Options

| Option | Meaning |
|--------|---------|
| `-a, --agent <names>` | Required by `add`/`remove`. Comma-separated `opencode`, `claude`, `codex`, `agents`, or `all` |
| `-p, --project` | Target the current directory instead of the global (user) directory |
| `--all` | Act on every bundled skill instead of naming them |
| `-f, --force` | `add` only: replace a skill that is already installed |
| `-h, --help` / `-v, --version` | Help and version |

## Target directories

| Agent | Global | Project (`--project`) |
|-------|--------|-----------------------|
| `opencode` | `$XDG_CONFIG_HOME/opencode/skills` (default `~/.config/opencode/skills`) | `.opencode/skills` |
| `claude` | `$CLAUDE_CONFIG_DIR/skills` (default `~/.claude/skills`) | `.claude/skills` |
| `codex` | `$CODEX_HOME/skills` (default `~/.codex/skills`) | `.agents/skills` |
| `agents` | `~/.agents/skills` | `.agents/skills` |

When two agents share a directory (for example `codex` and `agents` with `--project`), the skill is copied once.

## Examples

```bash
# One skill for OpenCode and Claude Code, globally
npx @jsisques/skills add socratic-method -a opencode,claude

# Everything, for every agent, inside the current repo
npx @jsisques/skills add --all -a all --project

# Update an installed skill to the published version
npx @jsisques/skills@latest add pr-review -a claude --force

# Uninstall
npx @jsisques/skills remove pr-review -a claude
```

## Exit codes

| Code | When |
|------|------|
| `0` | Success, including skills skipped because they already exist |
| `1` | Usage error: unknown command, skill or agent, missing `--agent`, or no skills given. Nothing is installed |
