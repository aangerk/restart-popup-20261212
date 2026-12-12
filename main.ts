// Restart Required to Update: The Honest One-Line Popup.
// Writes one brutally honest restart popup (193 characters) to
// /output/entry.txt. The joke stacks three specifics — an unsaved thesis,
// 47 tabs, and a presentation in four minutes — against what the update
// actually does (moves Settings, breaks the printer), then lands on the
// fake choice every such popup offers: [Restart now] [Restart anyway].
// Deterministic: Node standard library only, no network, no randomness,
// no clock. Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Restart required: yes, we saw the unsaved thesis, 47 tabs, and presentation in four minutes. We're moving Settings, breaking the printer, and calling it security. [Restart now] [Restart anyway]";

// Self-check against the kit gate: UTF-8 text of 1 to 199 characters,
// one line, not only white space, and (per the brief) no link. Counting
// code points with [...LINE] matches the character gate even if a future
// edit adds a multi-byte character.
const chars = [...LINE].length;
if (
  chars < 1 ||
  chars > 199 ||
  !LINE.trim() ||
  /[\r\n]/.test(LINE) ||
  /https?:\/\//.test(LINE)
) {
  console.error(`main.ts: entry is ${chars} characters, outside the 1-199 one-line gate`);
  process.exit(1);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE, "utf8");
