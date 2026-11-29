import { readdirSync, readFileSync, existsSync, cpSync, rmSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const SKILLS_DIR = fileURLToPath(new URL('../skills', import.meta.url));

// Global dirs honor each tool's own override variable; empty values count as unset.
export const AGENTS = {
  opencode: {
    global: (env, home) => join(env.XDG_CONFIG_HOME || join(home, '.config'), 'opencode', 'skills'),
    project: join('.opencode', 'skills'),
  },
  claude: {
    global: (env, home) => join(env.CLAUDE_CONFIG_DIR || join(home, '.claude'), 'skills'),
    project: join('.claude', 'skills'),
  },
  codex: {
    global: (env, home) => join(env.CODEX_HOME || join(home, '.codex'), 'skills'),
    project: join('.agents', 'skills'),
  },
  agents: {
    global: (_env, home) => join(home, '.agents', 'skills'),
    project: join('.agents', 'skills'),
  },
};

export function parseFrontmatter(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  if (!match) return {};
  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
    if (field) fields[field[1]] = field[2].trim().replace(/^(["'])(.*)\1$/, '$2');
  }
  return fields;
}

export function listSkills(root = SKILLS_DIR) {
  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(root, entry.name, 'SKILL.md')))
    .map((entry) => {
      const meta = parseFrontmatter(readFileSync(join(root, entry.name, 'SKILL.md'), 'utf8'));
      return { dir: entry.name, name: meta.name ?? '', description: meta.description ?? '' };
    })
    .sort((a, b) => a.dir.localeCompare(b.dir));
}

/** Resolves unique skill directories for the given agents and scope. */
export function resolveTargets(agents, { project = false, cwd = process.cwd(), env = process.env, home = homedir() } = {}) {
  const dirs = agents.map((agent) =>
    project ? resolve(cwd, AGENTS[agent].project) : resolve(AGENTS[agent].global(env, home)),
  );
  return [...new Set(dirs)];
}

export function addSkill(name, targetDir, { force = false, root = SKILLS_DIR } = {}) {
  const dest = join(targetDir, name);
  if (existsSync(dest)) {
    if (!force) return { status: 'skipped', path: dest };
    rmSync(dest, { recursive: true, force: true });
  }
  mkdirSync(targetDir, { recursive: true });
  cpSync(join(root, name), dest, { recursive: true });
  return { status: 'added', path: dest };
}

/** Replaces an installed skill with the bundled copy; never installs a missing one. */
export function updateSkill(name, targetDir, { root = SKILLS_DIR } = {}) {
  const dest = join(targetDir, name);
  if (!existsSync(dest)) return { status: 'missing', path: dest };
  addSkill(name, targetDir, { force: true, root });
  return { status: 'updated', path: dest };
}

export function removeSkill(name, targetDir) {
  const dest = join(targetDir, name);
  if (!existsSync(dest)) return { status: 'missing', path: dest };
  rmSync(dest, { recursive: true, force: true });
  return { status: 'removed', path: dest };
}
