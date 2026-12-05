// The Pettiest Line a Program Ever Delivered: the e-reader that takes the book at midnight and sells the ending back.
// Writes exactly one line (98 chars, no trailing newline) to /output/entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "My e-reader returns my library book at midnight mid-sentence, then offers the last page for $2.99.";

// The grader reads /output as a different user, so keep the file world-readable.
process.umask(0o022);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
