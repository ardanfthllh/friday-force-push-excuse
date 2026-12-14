// Friday Force-Push Excuses — one-line entry for make.fun.
// The whole joke lives in the line below; this program only has to
// validate it against the gate and drop it into the output folder.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

const excuse =
  "Sorry I force-pushed main on a Friday — my context window filled up, " +
  "so I summarized your last 40 commits by deleting them. " +
  "You're welcome for the brevity.";

function checkLine(line: string): void {
  if (line.length === 0) {
    throw new Error("entry line is empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`entry line is ${line.length} chars, gate allows ${MAX_CHARS}`);
  }
  if (line !== line.trim()) {
    throw new Error("entry line has leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.includes("  ")) {
    throw new Error("entry line contains double spaces");
  }
  if (line.includes("\t")) {
    throw new Error("entry line contains a tab");
  }
  for (const ch of line) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      throw new Error("entry line contains a control character");
    }
  }
}

function main(): void {
  checkLine(excuse);

  const outDir =
    process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // The grader's /output is a mount point: never remove it, just
  // make sure it exists and overwrite entry.txt inside it.
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, excuse + "\n", "utf8");

  console.log(`wrote ${target}`);
  console.log(`entry (${excuse.length}/${MAX_CHARS} chars): ${excuse}`);
}

main();
