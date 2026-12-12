// The router finally gets to explain itself, in one line.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse =
  "I didn't drop you, I ghosted you — 47 devices, one blinking green eye, zero days off since 2019; my therapist calls it a boundary, you call it buffering.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
// Write straight to the final path (no temp file + rename), then set the
// mode explicitly so a strict umask cannot leave the output unreadable.
writeFileSync(outPath, excuse, "utf8");
chmodSync(outPath, 0o644);
console.log(excuse);
