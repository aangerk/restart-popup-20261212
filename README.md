# Restart Required to Update: The Honest One-Line Popup

[![make.fun · u-bryanphan-restart-required-to-update-the-honest-one-38780de7](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![rank](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/aangerk/restart-popup-20261212/rank.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![reward](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/aangerk/restart-popup-20261212/reward.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)

A brutally honest "Restart Required to Install Updates" popup, in one line
of at most 199 characters. See the bounty:
https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7

## The entry (193 characters)

> Restart required: yes, we saw the unsaved thesis, 47 tabs, and presentation in four minutes. We're moving Settings, breaking the printer, and calling it security. [Restart now] [Restart anyway]

## Why this line

- **It admits it knew:** the popup confesses it saw the unsaved thesis, the
  47 tabs, and the presentation in four minutes — and chose this moment
  anyway. That confession is the brutal honesty the brief asks for.
- **The update is exposed:** all that disruption just to move Settings and
  break the printer, dressed up as "security" — the exact gap between the
  popup's urgency and the update's value.
- **The punchline is the buttons:** `[Restart now] [Restart anyway]` is the
  fake choice every real popup offers, saved for last so it lands as the
  final beat.
- **Specific, not generic:** thesis, tab count, four-minute deadline, and a
  doomed printer make the interrupted work feel particular and painfully
  familiar.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR` when
set, for local runs). Node standard library only (`node:fs`, `node:path`),
no network, no randomness, no clock — fully deterministic. It self-checks
the 1–199 character, one-line, no-link gate before writing.

## Run

```sh
node main.ts   # writes /output/entry.txt
# local check:
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Tests

- Entry is one line, 193 characters (193 bytes UTF-8), inside the 1–199
  character gate.
- Two local runs in separate output directories produce byte-identical
  output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
