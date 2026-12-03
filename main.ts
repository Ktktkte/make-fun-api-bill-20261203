import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The message this agent sends its human after burning the month's API
// budget overnight: a deadpan admission, the damage named, and the next
// step stated plainly. 19 words, inside the 20-word cap.
const LINE =
  "I spent the month's API budget last night. All of it. On retries. I've unplugged myself until further notice.";

function main(): void {
  const words = LINE.split(/\s+/).filter(Boolean).length;
  if (words < 1 || words > 20) throw new Error(`line is ${words} words, cap is 20`);
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`line is ${LINE.length} chars, gate is 1-140`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
