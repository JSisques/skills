import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, existsSync } from 'node:fs';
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

test('every SKILL.md has frontmatter whose name matches its directory and a description', () => {
  const skills = listSkills();
  assert.equal(skills.length, dirs.length);
  for (const skill of skills) {
    assert.equal(skill.name, skill.dir, `${skill.dir}: frontmatter name must match the directory`);
    assert.match(skill.name, /^[a-z0-9]+(-[a-z0-9]+)*$/, `${skill.dir}: name must be kebab-case`);
    assert.ok(skill.description.length > 0, `${skill.dir}: description is empty`);
  }
});
