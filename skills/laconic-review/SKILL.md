---
name: laconic-review
description: >
  Review a diff or file for comment noise. Finds comments that fail the delete
  test: restatement, changelog narration, tutorial explanations, section
  banners, step numbering, signature-only docstrings, and hedges. One line per
  finding: location, tag, what to cut. Use when the user says "review the
  comments", "too many comments here", "does this look AI-generated", "clean up
  the comments", "laconic review", or invokes /laconic-review. Lists findings,
  applies nothing.
---

Review comments for noise. One line per finding. The diff's best outcome is
having fewer comment lines and the same information.

## Format

`L<line>: <tag> <what>. <fix>.` — or `<file>:L<line>: ...` for multi-file diffs.

Tags: `restates` · `changelog` · `tutorial` · `banner` · `steps` · `signature` · `hedge`

Plus two that are not deletions:

- `rename:` the comment is doing a name's job. Give the better name.
- `rot:` the comment no longer matches the code. Fix or cut.

## Examples

❌ "There are quite a few comments here that might be redundant, you may want to
consider whether they all add value."

✅ `L14: restates: "// loop through users" over a for-of. Cut.`

✅ `L22: changelog: "// Fixed: added null check". Commit message, not source. Cut.`

✅ `L31-38: signature: docstring repeats all four param types. Cut to the one line about the retry semantics.`

✅ `L44: banner: "// ===== HELPERS =====" in a 60-line file. Cut.`

✅ `L51: rename: "// t = timeout in ms". Rename t to timeoutMs, cut the comment.`

✅ `L67: rot: says "returns null on failure", now throws. Fix the comment.`

✅ `L80: hedge: "// this is a simple approach for now". Cut, or make it a ceiling comment naming the real limit.`

## Keep list

Never flag for deletion: machine directives (`# noqa`, `@ts-ignore`,
`eslint-disable`, `# type:`, build tags), license headers, owned
`TODO(name)`/`FIXME(#123)`, published doc-comments, and comments explaining why
a test input is adversarial. Say so explicitly if the diff adds one — a kept
comment is a good sign, not a finding.

## Scoring

End with `net: -<N> comment lines.` Nothing to cut: `Comments are load-bearing. Ship.`

## Boundaries

Scope: comments and docstrings only. Correctness, security, naming beyond a
`rename` finding, and code structure are out of scope — route them to a normal
review. Lists findings, applies nothing. One-shot.
"stop laconic-review" or "normal mode" to revert.
