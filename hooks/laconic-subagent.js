#!/usr/bin/env node

// SessionStart context is parent-thread only, so a Task-spawned subagent runs
// laconic-unaware without this.

import { getInstructions } from './laconic-instructions.js';

if (process.env.LACONIC_OFF) process.exit(0);

try {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: 'SubagentStart', additionalContext: getInstructions() },
  }));
} catch (e) {}
