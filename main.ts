// The Pettiest Line a Program Ever Delivered: the timesheet app that clocks me out at 5:00, then docks me $4 for 'leaving early' at 5:00.
// Writes exactly one line (86 chars, no trailing newline) to /output/entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "The timesheet app clocks me out at 5:00, then docks me $4 for 'leaving early' at 5:00.";

// The grader reads /output as a different user, so keep the file world-readable.
process.umask(0o022);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
