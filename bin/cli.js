#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { readFileSync } from 'node:fs';
import { AGENTS, listSkills, resolveTargets, addSkill, removeSkill, updateSkill } from '../src/index.js';

const BIN = 'jsisques-skills';
const AGENT_NAMES = Object.keys(AGENTS);

const HELP = `Usage: ${BIN} <command> [options]

Commands:
  list                         List the bundled skills
  add <skill...>               Install skills for one or more agents
  update [skill...]            Replace installed skills with this version (all installed ones by default)
  remove <skill...>            Uninstall skills from one or more agents

Options:
  -a, --agent <names>          Comma-separated: ${AGENT_NAMES.join(', ')}, or all (required by add/update/remove)
  -p, --project                Use the project directory (cwd) instead of the global one
      --all                    add/update/remove every bundled skill
  -f, --force                  add: overwrite a skill that is already installed
  -h, --help                   Show this help
  -v, --version                Show the version

Examples:
  npx @jsisques/skills add socratic-method --agent opencode,claude
  npx @jsisques/skills add --all --agent all --project
  npx @jsisques/skills@latest update --agent all
`;

class UsageError extends Error {}

function parseAgents(value) {
  if (!value) throw new UsageError(`Missing --agent. Use one or more of: ${AGENT_NAMES.join(', ')}, all.`);
  const names = value.split(',').map((name) => name.trim()).filter(Boolean);
  if (names.includes('all')) return AGENT_NAMES;
  for (const name of names) {
    if (!AGENTS[name]) throw new UsageError(`Unknown agent: ${name}. Use one or more of: ${AGENT_NAMES.join(', ')}, all.`);
  }
  return [...new Set(names)];
}

function parseSkills(positionals, all) {
  const known = listSkills().map((skill) => skill.dir);
  if (all) return known;
  if (positionals.length === 0) throw new UsageError('No skills given. Pass skill names or --all.');
  for (const name of positionals) {
    if (!known.includes(name)) throw new UsageError(`Unknown skill: ${name}. Run \`${BIN} list\` to see available skills.`);
  }
  return positionals;
}

function main(argv) {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      agent: { type: 'string', short: 'a' },
      project: { type: 'boolean', short: 'p' },
      all: { type: 'boolean' },
      force: { type: 'boolean', short: 'f' },
      help: { type: 'boolean', short: 'h' },
      version: { type: 'boolean', short: 'v' },
    },
  });
  const [command, ...names] = positionals;

  if (values.version) {
    const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
    console.log(pkg.version);
    return;
  }
  if (values.help || !command) {
    console.log(HELP);
    return;
  }

  switch (command) {
    case 'list': {
      const skills = listSkills();
      const width = Math.max(...skills.map((skill) => skill.dir.length));
      for (const skill of skills) console.log(`${skill.dir.padEnd(width)}  ${skill.description}`);
      return;
    }
    case 'add':
    case 'remove': {
      const agents = parseAgents(values.agent);
      const skills = parseSkills(names, values.all);
      const targets = resolveTargets(agents, { project: values.project });
      for (const target of targets) {
        for (const name of skills) {
          if (command === 'add') {
            const result = addSkill(name, target, { force: values.force });
            console.log(result.status === 'added'
              ? `added ${name} -> ${result.path}`
              : `skipped ${name}: already exists at ${result.path} (use --force)`);
          } else {
            const result = removeSkill(name, target);
            console.log(result.status === 'removed'
              ? `removed ${name} from ${result.path}`
              : `${name} is not installed at ${result.path}`);
          }
        }
      }
      return;
    }
    case 'update': {
      const agents = parseAgents(values.agent);
      const named = names.length > 0 && !values.all;
      const skills = named ? parseSkills(names, false) : listSkills().map((skill) => skill.dir);
      for (const target of resolveTargets(agents, { project: values.project })) {
        let updated = 0;
        for (const name of skills) {
          const result = updateSkill(name, target);
          if (result.status === 'updated') {
            updated += 1;
            console.log(`updated ${name} -> ${result.path}`);
          } else if (named) {
            console.log(`${name} is not installed at ${result.path} (use add)`);
          }
        }
        if (!named && updated === 0) console.log(`no bundled skills installed at ${target}`);
      }
      return;
    }
    default:
      throw new UsageError(`Unknown command: ${command}. Run \`${BIN} --help\`.`);
  }
}

try {
  main(process.argv.slice(2));
} catch (error) {
  if (error instanceof UsageError || error.code?.startsWith('ERR_PARSE_ARGS')) {
    console.error(error.message);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
