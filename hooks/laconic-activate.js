#!/usr/bin/env node
import { getInstructions } from './laconic-instructions.js';

if (process.env.LACONIC_OFF) process.exit(0);

try {
  process.stdout.write(getInstructions());
} catch (e) {
  // stdout can be closed as the hook exits; that must not read as a failure.
}
