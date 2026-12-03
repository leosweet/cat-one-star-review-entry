// One-Star Review, Written by the Cat.
// Writes a single-sentence one-star review, in the voice of a house cat,
// of its owner's work-from-home setup to <output>/entry.txt.
// Deterministic: no randomness, no clock, no network.
//
// The review is 23 words and 117 characters: inside the kit gate of
// 1-130 UTF-8 characters, and roughly the "about 20 words" the task asks
// for. It names concrete home-office details (the warm chair, the
// keyboard, video calls) and lands on a feline punchline: no lap,
// no treats, no respect.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star. He steals my warm chair, types on my keyboard, then mutes me on video calls. No lap, no treats, no respect.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.OUTPUT_DIR ??
  "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), REVIEW, "utf8");
