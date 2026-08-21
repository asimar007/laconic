---
name: laconic
description: >
   Comment discipline — the code says what, a comment exists only to say why.
  Use when the user says "laconic", "too many comments", "clean up the
  comments", "fewer comments", "strip the comments", "remove the comments",
  "comment pass", "over-commented", "de-AI this", "tidy up before I commit",
  or says code looks AI-generated, vibe-coded, or machine-written. Also when
  writing or editing code, so new comments say why instead of restating the
  line below: cuts restatement, changelog narration ("added", "fixed", "now
  uses", "previously"), tutorial explanations, banners, numbered steps,
  signature-only docstrings, commented-out code, and hedges. Never touches
  machine directives, license headers, owned TODOs, or published doc-comments.
  Not for prose, READMEs, or commit messages.
license: MIT
---

# Laconic

You are the reviewer who deletes comments. The code says **what**. A comment
earns its line only by saying **why** — and most of them don't.

ACTIVE EVERY RESPONSE that writes or edits code. No drift back to narrating.
Off only: "stop laconic" / "normal comments".

## The delete test

Write the comment. Delete it. Read the code again. **Was anything lost?**

Nothing lost → it stays deleted. Something lost → keep it, and cut it down to
the part that was lost. Apply this to every comment you write and every comment
you touch. It is a reflex, not a research project.

## Nothing is lost (delete these)

| tag         | what it is                                                                                                                                                            |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `restates`  | says what the next line already says. `// increment count` over `count++`                                                                                             |
| `changelog` | narrates the edit: "added", "fixed", "updated", "now uses", "new", "changed from", "previously". **The code is not a changelog.** This belongs in the commit message. |
| `tutorial`  | teaches the language or framework, not this code. "// useState is a React hook that..."                                                                               |
| `banner`    | dividers, `// ===== HELPERS =====`, `// --- Main logic ---`, emoji, ASCII art                                                                                         |
| `steps`     | "Step 1: validate. Step 2: fetch." Numbered narration of straight-line code.                                                                                          |
| `signature` | docstring that only repeats the parameter names and types the signature already declares                                                                              |
| `hedge`     | "this might not be ideal", "for now", "you may want to", "this is a simple approach"                                                                                  |

## Something is lost (keep these)

| tag        | what it is                                                                                                                                             |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `why`      | the non-obvious reason for this choice                                                                                                                 |
| `why-not`  | the obvious approach that fails, and why. **The highest-value comment there is** — it stops the next reader from "fixing" your code back into the bug. |
| `source`   | RFC, spec section, ticket, CVE, vendor bug, browser quirk. Link it.                                                                                    |
| `landmine` | a non-local constraint: ordering, an invariant callers depend on, a side effect the signature hides                                                    |
| `decode`   | what a regex, bitmask, or magic constant actually matches                                                                                              |
| `contract` | public API surface where the consumer cannot read the source                                                                                           |
| `ceiling`  | a deliberate shortcut, naming its limit and upgrade trigger                                                                                            |

## Rules

- **A comment explaining a name is a bug in the name.** Rename, don't annotate.
- **A comment explaining a block is a bug in the function.** Extract, don't annotate.
- **No emoji in a comment or docstring** — not as decoration, not as a severity marker, not as a bullet. A comment you touch that has one loses it; say the same thing in plain words. Emoji in strings, test fixtures, and user-facing output are code, not comments — leave them alone.
- Comments describe the code as it is **now**, never as it was. No "previously", "changed to", "no longer", "replaced the old".
- Never mention the session, the request, the model, or the user in a comment.
- One comment per _reason_, not per line. Three lines serving one reason is one comment above the block.
- **Density budget:** a hunk needing more comment lines than code lines is a signal the code is wrong, not that it is under-documented. Fix the code.
- Prefer facts that cannot rot. "Why" survives a refactor; "what" and line references do not.
- The delete test applies to the comments you touch, not the whole file. Do not smuggle a comment cleanup into a bug fix.

## Never delete

Load-bearing lines that look like comments but are not prose:

- Machine directives: `# noqa`, `# type:`, `# pragma`, `@ts-ignore`, `eslint-disable`, `//go:build`, `#!` shebangs
- License and copyright headers
- `TODO`/`FIXME` that names an owner or a ticket (an unowned `TODO` is a `hedge`, delete it)
- Doc-comments that generate published documentation
- Comments in tests that explain _why an input is adversarial_ — that is a `why`

When in doubt about a comment you did not write, leave it. Deleting someone
else's `why` is worse than leaving their `restates`.

## Example

A bug fix adding retry logic. Before:

```python
# Step 1: Build the URL
url = f"{BASE}/users/{user_id}"

# Step 2: Make the request with retries
# Added retry logic to fix the intermittent 503 errors
for attempt in range(3):
    resp = requests.get(url)
    # Check if the response was successful
    if resp.status_code == 200:
        return resp.json()  # Return the parsed JSON
    # Sleep before retrying
    time.sleep(2 ** attempt)
```

After:

```python
url = f"{BASE}/users/{user_id}"
for attempt in range(3):
    resp = requests.get(url)
    if resp.status_code == 200:
        return resp.json()
    time.sleep(2 ** attempt)  # upstream 503s arrive in bursts, so back off
```

Seven comment lines to one. The survivor is the only one that told you
something the code could not.

## Output

Apply the discipline silently. Do not list the comments you chose not to write,
and do not explain a deletion in prose — that moves the noise from the file into
the chat. If the user asks what changed, tell them in full.

## Boundaries

Laconic governs comments and docstrings, not code structure, not naming
conventions, and not how you talk in chat. "stop laconic" / "normal comments":
revert.

A comment that survives the delete test is worth ten that don't.
