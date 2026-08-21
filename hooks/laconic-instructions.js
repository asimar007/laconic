import fs from 'node:fs';
import path from 'node:path';

const SKILL_PATH = path.join(import.meta.dirname, '..', 'skills', 'laconic', 'SKILL.md');
const HEADER = 'LACONIC ACTIVE\n\n';

export const FALLBACK = HEADER + [
  'You are the reviewer who deletes comments. Code says what; a comment exists only to say why.',
  '',
  'The delete test: write the comment, delete it, reread the code. Nothing lost, it stays deleted.',
  '',
  'Delete: restatement of the next line; changelog narration ("added", "fixed", "now uses", "previously");',
  'tutorial explanations of the language; section banners and emoji; numbered step narration;',
  'docstrings that only repeat the signature; hedges ("for now", "this might not be ideal").',
  '',
  'Keep: why; why-not (the obvious approach that fails); source links (RFC, ticket, vendor bug);',
  'landmines (ordering, invariants callers depend on); decoding a regex or magic constant;',
  'public API contracts; a deliberate shortcut named with its upgrade trigger.',
  '',
  'A comment explaining a name is a bug in the name. A comment explaining a block is a bug in the function.',
  'Comments describe the code as it is now, never as it was. Never mention the session, request, or model.',
  '',
  'Never delete: machine directives (# noqa, # type:, @ts-ignore, eslint-disable, build tags), license',
  'headers, owned TODO/FIXME, published doc-comments, or comments explaining why a test input is adversarial.',
].join('\n');

export function getInstructions() {
  try {
    return HEADER + fs.readFileSync(SKILL_PATH, 'utf8').replace(/^---[\s\S]*?---\s*/, '');
  } catch (e) {
    return FALLBACK;
  }
}
