// Out of Office, Out of Patience: entry program.
// It copies the committed out-of-office auto-reply to /output/entry.txt.
// The reply itself is a single line; the program never edits it.
// Tone: a snapped assistant's out-of-office auto-reply, blunt rather than corporate.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.txt"), join(outDir, "entry.txt"));
