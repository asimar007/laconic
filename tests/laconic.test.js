import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { getInstructions, FALLBACK } from '../hooks/laconic-instructions.js';

const ROOT = path.join(import.meta.dirname, '..');

const SKILL = fs.readFileSync(path.join(ROOT, 'skills/laconic/SKILL.md'), 'utf8');
const RULES = ['delete test', 'changelog', 'why-not', 'Never delete', 'Density budget'];

test('instructions carry every load-bearing rule, frontmatter stripped', () => {
  const out = getInstructions();
  assert.ok(!out.includes('description:'), 'frontmatter leaked into the injected context');
  for (const rule of RULES) assert.ok(out.includes(rule), `lost rule: ${rule}`);
});

test('the fallback carries the rules too, in case SKILL.md is unreadable', () => {
  for (const rule of ['delete test', 'changelog', 'why-not', 'Never delete']) {
    assert.ok(FALLBACK.includes(rule), `fallback lost rule: ${rule}`);
  }
});

// Skill selection is the backup activation path; the description is the only
// thing the picker sees, so it has to name the situations a user describes.
test('skill frontmatter has a name and a description naming real triggers', () => {
  const frontmatter = SKILL.match(/^---\n([\s\S]*?)\n---/)[1];
  assert.match(frontmatter, /^name: laconic$/m);
  // YAML folds `>` block scalars onto one line, so match what the picker sees,
  // not the wrapped source.
  const description = frontmatter.match(/description: >([\s\S]*)/)[1].replace(/\s+/g, ' ');
  for (const trigger of ['too many comments', 'clean up the comments', 'vibe']) {
    assert.ok(description.includes(trigger), `description misses trigger: ${trigger}`);
  }
});

test('every hook command points at a script that ships', () => {
  const config = JSON.parse(fs.readFileSync(path.join(ROOT, 'hooks/hooks.json'), 'utf8'));
  const commands = Object.values(config.hooks).flat().flatMap((e) => e.hooks.map((h) => h.command));
  assert.deepEqual(Object.keys(config.hooks).sort(), ['SessionStart', 'SubagentStart']);
  for (const command of commands) {
    const script = command.match(/hooks\/([\w.-]+\.js)/)[1];
    assert.ok(fs.existsSync(path.join(ROOT, 'hooks', script)), `missing ${script}`);
  }
});

test('every slash command ships a skill of the same name', () => {
  for (const file of fs.readdirSync(path.join(ROOT, 'commands'))) {
    const name = path.basename(file, '.toml');
    assert.ok(fs.existsSync(path.join(ROOT, 'skills', name, 'SKILL.md')), `no skill for /${name}`);
  }
});

test('CLAUDE.md keeps the same rules as SKILL.md', () => {
  const portable = fs.readFileSync(path.join(ROOT, 'CLAUDE.md'), 'utf8');
  for (const rule of RULES) assert.ok(portable.includes(rule), `CLAUDE.md drifted, lost: ${rule}`);
});

test('hooks emit the ruleset, and LACONIC_OFF silences them', () => {
  const run = (script, env) =>
    execFileSync('node', [path.join(ROOT, 'hooks', script)], { env: { ...process.env, ...env }, encoding: 'utf8' });

  assert.match(run('laconic-activate.js', {}), /LACONIC ACTIVE/);
  assert.equal(run('laconic-activate.js', { LACONIC_OFF: '1' }), '');

  const subagent = JSON.parse(run('laconic-subagent.js', {}));
  assert.equal(subagent.hookSpecificOutput.hookEventName, 'SubagentStart');
  assert.match(subagent.hookSpecificOutput.additionalContext, /delete test/);
  assert.equal(run('laconic-subagent.js', { LACONIC_OFF: '1' }), '');
});
