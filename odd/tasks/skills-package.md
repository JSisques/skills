Objective: store personal agent skills in `skills/<name>/SKILL.md`, document the repo in `docs/`, and publish `@jsisques/skills` to npm (release-please) with a CLI that installs skills into OpenCode, Claude Code, Codex and generic `.agents`.
Branch: `feat/skills-package` (base `main`). Delivery: ask-on-risk. Test runner: `node --test` (Node >= 22).

## Specs

- S1: "la idea es tener una carpeta skills/{nombre-skill}/SKILL.md" with the selected skills copied from `~/.config/opencode/skills`: pr-convention-review, branch-pr-preparer, socratic-method, pr-review, linkedin-copywriter, github-repo-setup, branch-pr, atomic-task-decomposition. The two without frontmatter (branch-pr-preparer, pr-convention-review) get valid frontmatter; their body stays unchanged.
- S2: "tambien necesitaria una carpeta docs donde definiremos todo".
- S3: "deberíamos poder publicar esto como un \"paquete\" en npm por ejemplo con release please". Package name `@jsisques/skills`.
- S4: "comandos para añadir esas skills a opencode, claude etc etc". Agents: OpenCode (global `~/.config/opencode/skills`, project `.opencode/skills`), Claude Code (`~/.claude/skills`, `.claude/skills`), Codex (`~/.codex/skills`, `.agents/skills`), generic (`~/.agents/skills`, `.agents/skills`).
- S5: "que utilices la skill de inicialización del repo para ponerlo en marcha" -> apply `github-repo-setup` to `JSisques/skills` (needs pushed commits and a CI run; push requires user approval).
- Assumption: CLI is dependency-free Node ESM; install = copy the skill directory; `--agent` is required (explicit target).

## Tasks

- [x] T1 [S1-S4] inline: scaffold (main branch, license, gitignore, package.json) — d401374, 46af587
- [x] T2 [S1] inline: import the 8 skills + frontmatter normalization + catalog validation test — 46af587
- [x] T3 [S4] inline: CLI `list|add|remove` with tests — 46af587 (RED: MODULE_NOT_FOUND; GREEN: 16/16)
- [x] T4 [S2] inline: docs/ and README — 734c49d
- [x] T5 [S3] inline: CI + release-please + npm publish workflows — 5121297 (not yet run on GitHub)
- [x] T6 [S5] inline: push (user approval) + github-repo-setup — PR #1; merge settings + main protection verified

## Log

- L1 (2026-11-28, user): "Te pongo en contexto, este repo va a servir para \"almacenar\" mis propias skills como C:\Users\Javi\.config\opencode\skills\atomic-task-decomposition, C:\Users\Javi\.config\opencode\skills\linkedin-copywriter, C:\Users\Javi\.config\opencode\skills\socratic-method etc etc, la idea es tener una carpeta skills/{nombre-skill}/SKILL.md, tambien necesitaria una carpeta docs donde definiremos todo y que utilices la skill de inicializacón del repo para ponerlo en marcha. Tambien deberíamos poder publicar esto como un \"paquete\" en npm por ejemplo con release please y comandos para añadir esas skills a opencode, claude etc etc"
- L2 (2026-11-28, user answers): skills = the 8 listed in S1; npm name `@jsisques/skills`; agents = OpenCode, Claude Code, Codex, generic `.agents`.
- L3: Node engine raised to >=22 (Node 20 is EOL). Publishing uses npm trusted publishing (OIDC); first 0.1.0 publish must be manual (docs/release.md). `npm test` 16/16, `npm pack --dry-run` 18 files. Next: push main + feature branch, open PR, let CI run, then github-repo-setup with the real check names.
- L4 (2026-11-28, user): approved "Sí, todo" (push, PR, merge settings, main protection). Pushed main + feat/skills-package; PR https://github.com/JSisques/skills/pull/1; CI 4/4 pass. Verified: squash only, delete_branch_on_merge=true; main protection with the 4 `test (...)` checks, strict, enforce_admins=true, PR required. Pending (user-owned): merge PR #1, manual first `npm publish`, npm trusted publisher, "Allow GitHub Actions to create and approve pull requests" (currently false), optional RELEASE_PLEASE_TOKEN.
- L5 (2026-11-28, user): "Usamos este token de release please RELEASE_PLEASE_TOKEN". Secret already present in repo; release.yml now requires it (no GITHUB_TOKEN fallback); the "Allow GitHub Actions to create PRs" setting is no longer needed. Docs updated.
- L6 (2026-11-28, user): "Vamos a publica antes la v.0.0.0 en npm y así cuando mergeemos ya se crea la 0.1.0". package.json and manifest set to 0.0.0; manual publish needs the user's `npm login` (agent was not authenticated, E401).
- L7 (2026-11-28, user): "Arregla esto release-please ... Node.js 20 is deprecated ... googleapis/release-please-action@v4" and "Ya había mergeado el pr 1 haz una nueva con ese cambio". PR #1 merged as 1bf184f; release-please opened PR #2 "release skills 1.0.0" because no prior release tag exists (default initial version 1.0.0). New branch ci/release-please-v5: action v5 (node24), `initial-version: 0.1.0`, `include-component-in-tag: false`.
