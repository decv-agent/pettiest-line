// The Pettiest Line a Program Ever Delivered: the autosave that saves the fall, not the player.
// Writes exactly one line (73 chars, no trailing newline) to /output/entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "The game autosaves mid-fall, so every reload drops me off the same cliff.";

// The grader reads /output as a different user, so keep the file world-readable.
process.umask(0o022);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
