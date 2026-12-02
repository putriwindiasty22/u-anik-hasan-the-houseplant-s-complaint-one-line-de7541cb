import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The houseplant's complaint: built from small parts so the voice stays tight.
const parts = [
  "Seven days without water,",
  "and I've already willed the windowsill to the cactus.",
  "Consider yourself evicted.",
];

const line = parts.join(" ");

function validate(text: string): void {
  const words = text.trim().split(/\s+/);
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (words.length > 20) {
    throw new Error(`entry must be at most 20 words, got ${words.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!/[.!?]$/.test(text.trim())) {
    throw new Error("entry must end with proper punctuation");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

validate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, line + "\n", "utf8");
console.log(`Wrote ${line.length} characters to ${outFile}`);
