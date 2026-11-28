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

- [ ] **First publish by hand** (trusted publishing can only be configured for a package that exists):
  ```bash
  npm login
  npm publish --access public
  ```
- [ ] **Trusted publisher** on npmjs.com → package settings → Trusted publishing → GitHub Actions: owner `JSisques`, repo `skills`, workflow `release.yml`. No `NPM_TOKEN` secret is needed after this.
- [ ] **GitHub → Settings → Actions → General**: enable "Allow GitHub Actions to create and approve pull requests" so release-please can open its PR.
- [ ] **Optional `RELEASE_PLEASE_TOKEN` secret** (fine-grained PAT with contents + pull requests write on this repo). Without it the release PR is created with `GITHUB_TOKEN`, which does not trigger CI, so required checks never run on it.
- [ ] **Repo baseline** with the `github-repo-setup` skill: squash merge only, delete branches on merge, `main` protected with the CI checks required.

## Files

| File | Role |
|------|------|
| `.github/workflows/ci.yml` | Tests on Ubuntu and Windows, Node 22 and 24, plus `npm pack --dry-run` |
| `.github/workflows/release.yml` | release-please + npm publish |
| `release-please-config.json` | Release type `node`, changelog path, pre-1.0 bump rules |
| `.release-please-manifest.json` | Last released version |
