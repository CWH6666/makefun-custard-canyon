// Custard Canyon — entrypoint for make.fun's "Make the best card game".
// The playable game is the static site in game/index.html (no network,
// keyboard + mouse). This entrypoint verifies the deliverable is present
// and writes a short dossier to the output directory.
//
// Design notes (GPT brainstormed the concept, I built and rewrote it):
// - Three saloon windows, five coins a round, hands of five pies.
// - One window holds a spring-loaded silver tray where LOW power wins,
//   so the 1-power Pocket Tart can flatten the 9-power Widowmaker.
//   That single inversion is the game's identity and its screenshot hook.
// - The tray slides one window each round; both bakers start at 15 life.
// Revision: the entrypoint also asserts every required screen marker is
// in the shipped HTML, so a broken build fails loudly instead of silently.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const gamePath = join(process.cwd(), "game", "index.html");
if (!existsSync(gamePath)) {
  throw new Error("game/index.html is missing from the repository");
}
const html = readFileSync(gamePath, "utf8");
for (const marker of ["CUSTARD CANYON", "SILVER TRAY", "RING THE BELL", "SWEET VICTORY", "YOU GOT SERVED"]) {
  if (!html.includes(marker)) throw new Error(`game is missing screen marker: ${marker}`);
}

const dossier = [
  "CUSTARD CANYON — a pie-throwing card duel",
  "You (raccoon baker) vs Velvet Vera (fox), 15 life each.",
  "Each round: 5 coins, hand of 5 pies, place up to 3 across 3 windows.",
  "Higher power wins a window for the difference; unopposed pies hit full.",
  "The silver tray window inverts the duel: lowest power wins there,",
  "and the tray slides one window every round.",
  "Play: open game/index.html. Keys 1-5 pick, Q/W/E place, Enter rings.",
  "Screenshots: screenshots/ (title, duel, victory, defeat).",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), dossier + "\n", "utf8");
console.log(dossier);
