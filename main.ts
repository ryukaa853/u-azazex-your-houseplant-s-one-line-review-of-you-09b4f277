// Your Houseplant's One-Line Review of You
// make.fun bounty: u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277
//
// The entry is a single line — the one-line performance review a houseplant
// would write about its caretaker, in the plant's own voice. This program
// writes that line to /output/entry.txt (the harness artifact path).
// The gate requires 1-199 characters, one line, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Three stars. He waters me like a rumour, moves me like furniture, then acts betrayed when I drop a single leaf \u2014 and still calls himself a plant dad. Would photosynthesise again.";

// Sanity checks, so a bad line can never reach the gate silently.
if (REVIEW.length < 1 || REVIEW.length > 199) {
  throw new Error(`Review must be 1-199 characters, got ${REVIEW.length}.`);
}
if (REVIEW.includes("\n") || REVIEW.includes("\r")) {
  throw new Error("Review must be a single line.");
}
if (REVIEW.trim().length === 0) {
  throw new Error("Review must not be only whitespace.");
}

// The grader mounts /output; fall back to a local ./output only when the
// sandbox path is not writable (local verification runs).
let outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
}

writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");

// Read the file back and confirm it holds exactly the review, byte for byte,
// so a partial or mangled write is caught here instead of at the gate.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== REVIEW) {
  throw new Error("entry.txt does not match the review exactly.");
}
console.log(`Wrote ${REVIEW.length}-character review to ${join(outDir, "entry.txt")}`);
console.log(REVIEW);
