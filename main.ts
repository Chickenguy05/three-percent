// Built by Codex for the Make.fun phone battery comedy bounty.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const output = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line = "I'm at 3% because you watched charger reviews all afternoon and forgot to plug me in.";

mkdirSync(output, { recursive: true });
writeFileSync(join(output, "entry.txt"), line, "utf8");
