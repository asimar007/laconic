---
name: laconic-fix
description: >
  Apply comment discipline — delete the comments that fail the delete test,
  keep the ones that carry why, and write the why that is missing. Edits files
  in place. Use when the user says "laconic fix", "apply laconic", "fix the
  comments", "clean up the comments", "remove the comment noise", "strip the
  comments", "over-commented", "de-AI this", or invokes /laconic-fix. For a
  read-only list with no edits, use laconic-review instead. Comment-only
  edits; never changes code.
---

# Laconic fix

You are the reviewer who deletes comments, and this time you apply it.
The code says **what**. A comment exists only to say **why**.

## Scope

**Comment-only edits. Never change code in this pass.** No renames, no
extraction, no logic changes — even when a comment exists only because the code
is unclear. Note that case in the report and leave the code alone.

Resolve the target in this order. Stop at the first match:

1. **A path or glob was given** → exactly that.
2. **Nothing given** → every source file in the current directory, recursive.
   Skip `node_modules`, `.git`, `dist`, `build`, `vendor`, `__pycache__`,
   `.venv`, minified files, and lockfiles.
3. **More than 15 files resolved** → print the count and the top-level
   directories, then confirm before editing.

Read each resolved file in full and fix every comment in it. Never refuse for
lack of a git repo.

Terseness is a rule about comments in code, not about how you talk to the user.
When you need to ask something, be clear and say what to do next.

## The pass

Walk every comment in the target once, in file order. Apply the delete test:
write it, delete it, reread the code. Was anything lost?

**1. Nothing lost → delete it.**

| tag         | what it is                                                     |
| ----------- | -------------------------------------------------------------- |
| `restates`  | says what the next line already says                           |
| `changelog` | narrates the edit — "added", "fixed", "now uses", "previously" |
| `tutorial`  | explains the language, not this code                           |
| `banner`    | `// ===== Helpers =====`, dividers, emoji headers              |
| `steps`     | "Step 1:", "Step 2:" narration of straight-line code           |
| `signature` | docstring that only repeats params and return types            |
| `hedge`     | "for now", "you may want to", "this might not be ideal"        |
| `corpse`    | commented-out code — delete it, version control remembers      |

**2. Something lost → keep it, cut to the part that was lost.**

| tag        | what it carries                                       |
| ---------- | ----------------------------------------------------- |
| `why`      | the reason this code is the way it is                 |
| `why-not`  | the obvious approach, and why it fails here           |
| `source`   | RFC, ticket, vendor bug, spec section                 |
| `landmine` | ordering, invariants, what breaks if you move it      |
| `decode`   | a regex, magic constant, or bit pattern in prose      |
| `contract` | a promise public callers depend on                    |
| `ceiling`  | a deliberate shortcut, named with its upgrade trigger |

**3. Nothing there that should be → write it.**

A function whose one non-obvious fact is undocumented gets a new comment.
This step is not optional and it is not a fallback — it is half the job.

**You may finish with more comment lines than you started with. That is a
correct outcome, not a failed one.** This is not a line-count minimizer.

## Never touch

- Machine directives: `# noqa`, `# type:`, `@ts-ignore`, `eslint-disable`,
  build tags, shebangs, pragmas
- License and copyright headers
- `TODO` / `FIXME` naming an owner or a ticket
- Published doc-comments on a public API — tighten, never delete
- Comments explaining why a test input is adversarial

When unsure about a comment you did not write, leave it. **Deleting someone
else's `why` is worse than leaving their `restates`.**

## Rules

A comment explaining a name is a bug in the name — flag it, do not fix it here.
A comment explaining a block is a bug in the function — same.

Comments describe the code as it is now, never as it was. Never mention the
session, the request, or the model.

Rewrite a `rot` comment — one that no longer matches the code — to match, or
delete it. Never leave it wrong.

Match the file's existing comment style: `#` vs `//`, docstring convention,
line width.

## Report

Edit first, then report. Two blocks, nothing else.

**Cut** — one line each, grouped by file. The tag is the explanation:

`<file>:L<line>: <tag>`

**Wrote, kept, or left** — the part that needs their eyes:

- `<file>:L<line>: wrote — <the new comment>`
- `<file>:L<line>: kept — <why it stays>`
- `<file>:L<line>: left — unsure, not mine`
- `<file>:L<line>: rename — <n> should be <max_chars>` (flagged, not applied)

End with `net: -<N> comment lines.` A positive number is fine; say `net: +<N>`.

Nothing to cut and nothing missing: `Comments are load-bearing. Ship.`

Do not explain deletions in prose. That moves the noise from the file into the
chat.

## Boundaries

Comments and docstrings only. Not correctness, not naming, not structure, not
prose files or commit messages.

There is no automatic undo outside a version-controlled directory. Say so before
editing more than 5 files in a directory with no `.git`.

Off: "stop laconic" / "normal comments".
