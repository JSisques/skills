import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, existsSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const CLI = fileURLToPath(new URL('../bin/cli.js', import.meta.url));
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

let home;
let cwd;

beforeEach(() => {
  home = mkdtempSync(join(tmpdir(), 'skills-home-'));
  cwd = mkdtempSync(join(tmpdir(), 'skills-cwd-'));
});

afterEach(() => {
  rmSync(home, { recursive: true, force: true });
  rmSync(cwd, { recursive: true, force: true });
});

function run(...args) {
  const env = {
    ...process.env,
    HOME: home,
    USERPROFILE: home,
    XDG_CONFIG_HOME: '',
    CLAUDE_CONFIG_DIR: '',
    CODEX_HOME: '',
  };
  return spawnSync(process.execPath, [CLI, ...args], { cwd, env, encoding: 'utf8' });
}

test('list prints every bundled skill with its description', () => {
  const result = run('list');
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /^socratic-method\s+Trigger: socratic method/m);
  assert.match(result.stdout, /^github-repo-setup\s+/m);
});

test('--version prints the package version', () => {
  const result = run('--version');
  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), pkg.version);
});

test('help is printed with no command', () => {
  const result = run();
  assert.equal(result.status, 0);
  assert.match(result.stdout, /Usage: jsisques-skills <command>/);
});

test('add installs a skill globally for each requested agent', () => {
  const result = run('add', 'socratic-method', '--agent', 'opencode,claude,codex,agents');
  assert.equal(result.status, 0, result.stderr);
  for (const dir of [
    join(home, '.config', 'opencode', 'skills'),
    join(home, '.claude', 'skills'),
    join(home, '.codex', 'skills'),
    join(home, '.agents', 'skills'),
  ]) {
    assert.ok(existsSync(join(dir, 'socratic-method', 'SKILL.md')), `missing in ${dir}`);
  }
  assert.match(result.stdout, /added socratic-method -> /);
});

test('add copies the whole skill directory, including assets', () => {
  const result = run('add', 'branch-pr', '--agent', 'claude');
  assert.equal(result.status, 0, result.stderr);
  assert.ok(existsSync(join(home, '.claude', 'skills', 'branch-pr', 'assets', 'pr-body.md')));
});

test('add --project installs under the current directory and dedupes shared paths', () => {
  const result = run('add', 'pr-review', '--agent', 'codex,agents,opencode,claude', '--project');
  assert.equal(result.status, 0, result.stderr);
  assert.ok(existsSync(join(cwd, '.agents', 'skills', 'pr-review', 'SKILL.md')));
  assert.ok(existsSync(join(cwd, '.opencode', 'skills', 'pr-review', 'SKILL.md')));
  assert.ok(existsSync(join(cwd, '.claude', 'skills', 'pr-review', 'SKILL.md')));
  assert.equal(result.stdout.match(/added pr-review/g).length, 3);
});

test('add --all with agent all installs every skill everywhere', () => {
  const result = run('add', '--all', '--agent', 'all');
  assert.equal(result.status, 0, result.stderr);
  const total = run('list').stdout.trim().split('\n').length;
  assert.equal(result.stdout.match(/^added /gm).length, total * 4);
});

test('add skips an existing skill unless --force is given', () => {
  const target = join(home, '.claude', 'skills', 'socratic-method');
  mkdirSync(target, { recursive: true });
  writeFileSync(join(target, 'SKILL.md'), 'local edit');

  const skipped = run('add', 'socratic-method', '--agent', 'claude');
  assert.equal(skipped.status, 0);
  assert.match(skipped.stdout, /skipped socratic-method: already exists at .* \(use --force\)/);
  assert.equal(readFileSync(join(target, 'SKILL.md'), 'utf8'), 'local edit');

  const forced = run('add', 'socratic-method', '--agent', 'claude', '--force');
  assert.equal(forced.status, 0);
  assert.notEqual(readFileSync(join(target, 'SKILL.md'), 'utf8'), 'local edit');
});

test('add fails on an unknown skill without installing anything', () => {
  const result = run('add', 'socratic-method', 'nope', '--agent', 'claude');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Unknown skill: nope\. Run `jsisques-skills list`/);
  assert.ok(!existsSync(join(home, '.claude', 'skills', 'socratic-method')));
});

test('add requires --agent', () => {
  const result = run('add', 'socratic-method');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Missing --agent/);
});

test('add rejects an unknown agent', () => {
  const result = run('add', 'socratic-method', '--agent', 'vim');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Unknown agent: vim/);
});

test('add requires a skill name or --all', () => {
  const result = run('add', '--agent', 'claude');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /No skills given/);
});

test('remove deletes an installed skill and reports missing ones', () => {
  run('add', 'socratic-method', '--agent', 'claude');
  const result = run('remove', 'socratic-method', '--agent', 'claude,opencode');
  assert.equal(result.status, 0, result.stderr);
  assert.ok(!existsSync(join(home, '.claude', 'skills', 'socratic-method')));
  assert.match(result.stdout, /removed socratic-method from /);
  assert.match(result.stdout, /socratic-method is not installed at /);
});

test('update with no skill names replaces every installed skill and installs nothing new', () => {
  const target = join(home, '.claude', 'skills');
  run('add', 'socratic-method', 'branch-pr', '--agent', 'claude');
  writeFileSync(join(target, 'socratic-method', 'SKILL.md'), 'stale');
  writeFileSync(join(target, 'branch-pr', 'SKILL.md'), 'stale');

  const result = run('update', '--agent', 'claude');
  assert.equal(result.status, 0, result.stderr);
  assert.notEqual(readFileSync(join(target, 'socratic-method', 'SKILL.md'), 'utf8'), 'stale');
  assert.notEqual(readFileSync(join(target, 'branch-pr', 'SKILL.md'), 'utf8'), 'stale');
  assert.equal(result.stdout.match(/^updated /gm).length, 2);
  assert.ok(!existsSync(join(target, 'pr-review')), 'update must not install skills that were not installed');
});

test('update only touches the named skills and reports named ones that are not installed', () => {
  const target = join(home, '.claude', 'skills');
  run('add', 'socratic-method', 'branch-pr', '--agent', 'claude');
  writeFileSync(join(target, 'socratic-method', 'SKILL.md'), 'stale');
  writeFileSync(join(target, 'branch-pr', 'SKILL.md'), 'stale');

  const result = run('update', 'socratic-method', 'pr-review', '--agent', 'claude');
  assert.equal(result.status, 0, result.stderr);
  assert.notEqual(readFileSync(join(target, 'socratic-method', 'SKILL.md'), 'utf8'), 'stale');
  assert.equal(readFileSync(join(target, 'branch-pr', 'SKILL.md'), 'utf8'), 'stale');
  assert.match(result.stdout, /updated socratic-method -> /);
  assert.match(result.stdout, /pr-review is not installed at .* \(use add\)/);
  assert.ok(!existsSync(join(target, 'pr-review')));
});

test('update --project works on the current directory', () => {
  run('add', 'pr-review', '--agent', 'opencode', '--project');
  const file = join(cwd, '.opencode', 'skills', 'pr-review', 'SKILL.md');
  writeFileSync(file, 'stale');
  const result = run('update', '--agent', 'opencode', '--project');
  assert.equal(result.status, 0, result.stderr);
  assert.notEqual(readFileSync(file, 'utf8'), 'stale');
});

test('update reports when no bundled skill is installed in a target', () => {
  const result = run('update', '--agent', 'claude');
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /no bundled skills installed at /);
});

test('update requires --agent and rejects unknown skills', () => {
  const missing = run('update');
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /Missing --agent/);
  const unknown = run('update', 'nope', '--agent', 'claude');
  assert.equal(unknown.status, 1);
  assert.match(unknown.stderr, /Unknown skill: nope/);
});

test('help lists the update command', () => {
  assert.match(run('--help').stdout, /^ {2}update \[skill\.\.\.\]/m);
});

test('an unknown command fails', () => {
  const result = run('publish');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Unknown command: publish/);
});
