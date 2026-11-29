import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SKILLS_DIR, listSkills } from '../src/index.js';

const dirs = readdirSync(SKILLS_DIR, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

test('every skill directory has a SKILL.md', () => {
  for (const dir of dirs) {
    assert.ok(existsSync(join(SKILLS_DIR, dir, 'SKILL.md')), `${dir}/SKILL.md is missing`);
  }
});

test('skills that load another bundled skill by name can find it in the catalog', () => {
  const names = new Set(listSkills().map((skill) => skill.name));
  for (const dir of dirs) {
    const text = readFileSync(join(SKILLS_DIR, dir, 'SKILL.md'), 'utf8');
    if (text.includes('## Writing style')) {
      assert.ok(names.has('natural-writing'), `${dir} loads natural-writing, which is not bundled`);
      assert.match(text, /`natural-writing`/, `${dir}: Writing style section must name natural-writing`);
    }
  }
});

test('install commands quoted in a SKILL.md pass the required --agent option', () => {
  for (const dir of dirs) {
    const text = readFileSync(join(SKILLS_DIR, dir, 'SKILL.md'), 'utf8');
    for (const [command] of text.matchAll(/npx @jsisques\/skills(@\S+)? (add|remove|update)\b[^`\n]*/g)) {
      assert.match(command, /\s(--agent|-a)\s/, `${dir}: \`${command}\` is missing --agent`);
    }
  }
});

test('every SKILL.md has frontmatter whose name matches its directory and a description', () => {
  const skills = listSkills();
  assert.equal(skills.length, dirs.length);
  for (const skill of skills) {
    assert.equal(skill.name, skill.dir, `${skill.dir}: frontmatter name must match the directory`);
    assert.match(skill.name, /^[a-z0-9]+(-[a-z0-9]+)*$/, `${skill.dir}: name must be kebab-case`);
    assert.ok(skill.description.length > 0, `${skill.dir}: description is empty`);
  }
});
