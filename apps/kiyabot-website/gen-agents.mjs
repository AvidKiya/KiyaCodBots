/* Regenerates the standalone agent emoji files in assets/agents/.
 * Run from this folder:  bun gen-agents.mjs
 * The markup comes from agent-svg.js — the same module the page uses,
 * so files and page can never drift apart. */
import { mkdirSync, writeFileSync } from "node:fs";
import { AGENTS, agentSVG } from "./agent-svg.js";

mkdirSync("assets/agents", { recursive: true });

for (const agent of AGENTS) {
  const file = `assets/agents/${agent.id}.svg`;
  writeFileSync(file, `${agentSVG(agent)}\n`, "utf8");
  process.stdout.write(`wrote ${file}\n`);
}
