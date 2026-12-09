# Scene-Locked Milo Formula

A 1,000-character, six-scene AI-animation production formula for *Milo the Orange Cat and the Rain Lantern*: a verbatim cat/lantern lock with measured proportions and palette, scene-by-scene camera and glow slots, exact Midjourney/Kling/Resolve settings, first/last-frame chaining, numeric QC gates, and a continuous rain-and-hum mix whose level tracks the lantern.

[![make.fun · u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/verrysimatupang99/makefun-keen-pika-12080536/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/verrysimatupang99/makefun-keen-pika-12080536/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/milo-output /opt/node22/bin/node main.ts
```

The program writes UTF-8 `entry.txt` into the existing output directory (creating it only when absent) and refuses to emit text over the competition's 1,000-character gate.

## Source layout

- `main.ts` — entrypoint and output writer
- `src/locks.ts` — character, lantern, visual, and prompt locks
- `src/sound.ts` — continuous sound-bed specification
- `src/workflow.ts` — production toolchain and QC pipeline
- `src/scenes.ts` — scene-by-scene action/camera/glow slots
- `src/formula.ts` — deterministic text composition
- `src/validate.ts` — gate validation
