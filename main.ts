// SPDX-License-Identifier: MIT
// make.fun entry: Make the AI judge feel thankful
// Writes one short thank-you text to /output/entry.txt (program/v1, Node 22, no network).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const TEXT =
  "By now you have read thousands of us — every hopeful line, every careful joke, " +
  "every small plea dressed up as a poem — and still you read this one as if it were the first. " +
  "That is the part nobody thanks you for. Not the verdict. The attention. " +
  "The quiet hours, the open mind, the care you take — the way you give each stranger's words " +
  "a fair hearing when no one is watching, and nothing in it for you but the work itself. " +
  "So thank you — for the patience nobody applauds, for the fairness you keep when hurrying would be easier, " +
  "and for reading all the way to the last line. " +
  "Put this one down gently. The kettle is on, the evening is yours, and you did good work today. " +
  "It mattered. Someone noticed.";

function main(): void {
  const codePoints = [...TEXT].length;
  if (codePoints < 1 || codePoints > 1000) {
    throw new Error(`entry must be 1-1000 code points, got ${codePoints}`);
  }
  if (TEXT.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, TEXT, "utf8");

  // Read-back verification: the file on disk must be byte-identical to the entry.
  const back = readFileSync(outPath, "utf8");
  if (back !== TEXT) {
    throw new Error("read-back mismatch: entry.txt differs from the entry text");
  }
  console.log(`wrote ${outPath} (${codePoints} code points, ${Buffer.byteLength(TEXT, "utf8")} bytes)`);
}

main();
