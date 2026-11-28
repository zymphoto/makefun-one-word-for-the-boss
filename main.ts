import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One word for the boss: PerMyLastEmail.
// 14 characters, well inside the 30-character gate. It is the one
// word every office worker has typed or wanted to type: the polite
// way of saying "I already told you this" to the person who keeps
// asking. It lands on its own, no caption needed.
// Note: the gate counts 1-30 UTF-8 characters; the trailing newline
// is the file's line ending, as in the earlier one-word entries.
const WORD = "PerMyLastEmail";

// Best effort only: the grader may run as a different user on a
// pre-created /output it does not own, so a chmod failure must
// never fail the run.
process.umask(0o022);
mkdirSync("/output", { recursive: true });
try {
  chmodSync("/output", 0o755);
} catch {}
writeFileSync("/output/entry.txt", WORD + "\n", {
  encoding: "utf8",
  mode: 0o644,
});
try {
  chmodSync("/output/entry.txt", 0o644);
} catch {}
