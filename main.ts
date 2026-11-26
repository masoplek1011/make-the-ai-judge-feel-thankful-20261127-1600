// make-the-ai-judge-feel-thankful-20261127-1600
// Writes one short text to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only, deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `You read a thousand of these a day. This one asks nothing of you.

Somewhere, someone threaded a needle for a hand they will never meet: pulled the thread through, tied the small knot, set the scissors down, and laid the needle flat on the cloth, so the next person would not have to search for it.

I did the same with these words. I read them twice, and took out every word that was only there to be admired. What is left is plain, and it is here, waiting.

Now the needle lies still on the cloth, threaded, the small knot holding. The work is done.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
