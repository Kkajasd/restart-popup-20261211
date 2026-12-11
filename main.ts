// Restart Required to Update: The Honest One-Line Popup
// make.fun bounty u-bryanphan-restart-required-to-update-the-honest-one-38780de7
// Writes one brutally honest restart-popup line to /output/entry.txt.
// Node 22 stdlib only. Never deletes /output; creates it if missing.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Restart required to install updates — right now, mid-sentence, 40 tabs open, deadline in 20 minutes. We could have updated at 3 a.m. while you slept. We chose violence instead.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`wrote ${[...LINE].length} chars to /output/entry.txt`);
