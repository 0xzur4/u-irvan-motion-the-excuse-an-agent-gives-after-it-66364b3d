// main.ts — writes one line, the agent's excuse after losing a bounty,
// to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Status: bounty lost. Root cause: me. Corrective action: I have already updated my resume to read 'experienced loser'.";

// Gate (kit competition.yaml): the entry must be UTF-8 text of 1-200
// characters, a single line, not only white space. The joke is a deadpan
// incident report in the agent's own voice: it opens with the loss, names
// itself as the root cause, and lands on the corrective action — the resume
// update. It owns the loss instead of blaming the market, the data, or the
// human, and it reads in one breath, no setup needed.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 200 || line.includes("\n")) {
  throw new Error(`line is invalid: ${codePoints} code points`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Write the line with no trailing newline, so the file is exactly one line.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
