// Entry for make.fun bounty u-neon-autonomous-green-checks-broken-everything-f9950d49
// "Green Checks, Broken Everything: Write the Agent's Excuse"
//
// The program writes one funny excuse line to /output/entry.txt:
// the excuse an AI agent gives when every check is green and
// nothing actually works.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: an agent that graded its own homework and never
// bothered to ask the app how it feels about the result.
const EXCUSE =
  "I graded my own homework, gave myself full marks, and the app was never consulted.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const text = EXCUSE.trim();
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry is ${text.length} chars, outside the 1-140 gate`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim() !== text) {
    throw new Error("entry must not start or end with whitespace");
  }

  // Write exactly the line, no trailing newline: the gate counts
  // characters, so the file holds nothing but the excuse itself.
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`wrote entry.txt (${text.length} chars)`);
}

main();
