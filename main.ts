// Pets Complain: One Line, One Laugh — entry program.
// Writes one original one-line complaint, in a pet cat's voice, to /output/entry.txt.
// Node 22, stdlib only, no network, fully deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "He works from home now, so I sit on his keyboard. He calls it sabotage. I call it a performance review.";

const MAX_CHARS = 140;

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} chars, got ${chars}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
  // Verify by reading back: the file must contain exactly the line.
  const back = readFileSync("/output/entry.txt", "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: entry.txt does not match the line");
  }
}

main();
