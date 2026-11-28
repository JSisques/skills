# Releases

Merging to `main` is all it takes: release-please turns Conventional Commits into a release PR, and merging that PR publishes to npm.

## Flow

```text
feat/fix commits merged to main
  -> release.yml: release-please opens/updates "chore(main): release x.y.z" PR
  -> merge the release PR
  -> release.yml: tag + GitHub release + `npm publish --provenance`
```

| Commit type | Version bump (while < 1.0.0) |
|-------------|------------------------------|
| `fix:` | patch |
| `feat:` | minor |
| `feat!:` / `BREAKING CHANGE:` | minor (`bump-minor-pre-major`; becomes major after 1.0.0) |
| `docs:`, `chore:`, `ci:`, `test:` | none |

## One-time setup

- [ ] **Publish 0.0.0 by hand** (trusted publishing can only be configured for a package that exists). release-please finds no previous release tag, so its first release PR uses `initial-version` (`0.1.0`) from `release-please-config.json`; without it, release-please defaults to `1.0.0`:
  ```bash
  npm login
  npm publish --access public
  ```
- [ ] **Trusted publisher** on npmjs.com → package settings → Trusted publishing → GitHub Actions: owner `JSisques`, repo `skills`, workflow `release.yml`. No `NPM_TOKEN` secret is needed after this.
- [x] **`RELEASE_PLEASE_TOKEN` secret** (required): fine-grained PAT scoped to this repo with Contents and Pull requests read/write. release-please opens the release PR with it, so CI runs on that PR and the required checks can pass. `GITHUB_TOKEN` is not used, so "Allow GitHub Actions to create and approve pull requests" can stay off. When the PAT expires, the release job fails: rotate it with `gh secret set RELEASE_PLEASE_TOKEN --repo JSisques/skills`.
- [ ] **Repo baseline** with the `github-repo-setup` skill: squash merge only, delete branches on merge, `main` protected with the CI checks required.

## Files

| File | Role |
|------|------|
| `.github/workflows/ci.yml` | Tests on Ubuntu and Windows, Node 22 and 24, plus `npm pack --dry-run` |
| `.github/workflows/release.yml` | release-please + npm publish |
| `release-please-config.json` | Release type `node`, changelog path, pre-1.0 bump rules, `initial-version`, tags as `vX.Y.Z` |
| `.release-please-manifest.json` | Last released version |
