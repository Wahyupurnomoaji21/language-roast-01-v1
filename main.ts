// One-Line Language Roast — a make.fun one-line entry.
//
// The roast, aimed squarely at JavaScript: three of its most famous
// type-system punchlines stacked in one breath, with the sting saved
// for the last word. NaN really is a number, typeof null really is
// "object" — and after meeting both, so is your confidence. Picked over
// four other candidates (TypeScript `any`, Python whitespace, typeof
// null apology, Assembly hello-world) because it names three quirks
// every JavaScript developer recognises on sight, stays one sentence,
// and lands its punch in the final word.
//
// The program writes exactly that one line to the output file the
// grader reads, and refuses to write anything outside the gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROAST =
  "In JavaScript, NaN is a number, null is an object, and your confidence is undefined.";

// The gate reads /output/entry.txt: UTF-8, one line, 1 to 160
// characters, more than whitespace. Enforce it here so a bad line
// fails loudly in development instead of scoring Valid 0.
const codePoints = [...ROAST];
if (codePoints.length < 1 || codePoints.length > 160) {
  throw new Error(`roast must be 1-160 characters, got ${codePoints.length}`);
}
if (ROAST.trim().length === 0 || ROAST.includes("\n") || ROAST.trim() !== ROAST) {
  throw new Error("roast must be a single non-blank line with no surrounding space");
}

function resolveOutputDir(): string {
  const fromEnvironment = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnvironment !== undefined && fromEnvironment.length > 0) {
    return fromEnvironment;
  }
  // Local fallback only: resolve next to this file, never a bare relative path.
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, ROAST, "utf8");
console.log(`wrote ${codePoints.length} characters to ${entryPath}`);
