// Fortune Cookie Funnies for Engineers — entrypoint (Node 22, TypeScript as-is).
//
// Writes one fortune-cookie one-liner for a software engineer to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output). The line is a fixed
// string chosen in this session; the program guards the competition gate
// (UTF-8 text, 1..120 characters, not only whitespace) before writing.
//
// Inputs are read only from MAKEFUN_BOT_DIR (none are needed here);
// outputs go only to MAKEFUN_OUTPUT_DIR. The output directory is never
// deleted and no file is ever copied.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your next bug has been in production since Tuesday. You just haven't met it yet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Gate: 1..120 characters, not only whitespace, valid UTF-8 by construction.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry length ${LINE.length} outside 1..120 characters`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, { encoding: "utf8" });
