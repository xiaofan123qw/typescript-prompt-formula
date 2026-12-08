// One-Shot TypeScript Prompt Formula
// Writes one reusable prompt formula (1-1000 chars) to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.
// Revised after DeepSeek review: gate written as an exact command chain,
// strict pinned to tsconfig, "at least one test per behavior", and the
// placeholder instruction compressed. The formula is now one continuous
// text (no section newlines), as in the reviewed version.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "ROLE: You are a senior TypeScript engineer building [APP] for [USER] on [STACK]. Ship it working and bug-free in one pass. CONSTRAINTS: (1) Strict TS only — tsconfig strict:true; no any, as-casts, @ts-ignore, or ! assertions; fully type every function; validate all external input with a zod schema at the boundary. (2) No silent failure — handle every error explicitly with context; never swallow errors or leave debug logs. (3) No stubs — no TODO, placeholder, or unimplemented branch; every feature works end to end. (4) Tests — at least one test per behavior, incl. edge and failure paths. (5) Gate — `npm run build && npm run typecheck && npm run lint && npm test` must pass with zero errors or warnings. VERIFY: exercise the primary flow end-to-end (UI/CLI/API); list every check; fix every failure and re-run the full gate. Only then say SHIPPED, with commands run, outputs, test count, and known limits. If unclear, pick the safest reading and state it. Fill [APP]/[USER]/[STACK] first.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outDir, { recursive: true });
// The gate allows 1-1000 characters: fail loudly instead of shipping an invalid entry.
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(
    `formula is ${FORMULA.length} characters, outside the 1-1000 gate`,
  );
}
if (FORMULA.trim().length === 0) {
  throw new Error("formula must not be only white space");
}
// A leading or trailing space would waste gate characters and look sloppy.
if (FORMULA !== FORMULA.trim()) {
  throw new Error("formula must not start or end with white space");
}
// No trailing newline: the gate counts every character, 1-1000.
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
process.stderr.write(
  `typescript-prompt-formula: wrote ${join(outDir, "entry.txt")} (${FORMULA.length} chars)\n`,
);
