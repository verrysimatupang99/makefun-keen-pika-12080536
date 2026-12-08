import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const formula = `VERBATIM EVERY PROMPT:
MILO={wet orange tabby cat|2.5-head body|cream muzzle/chest/paws|amber eyes|torn left ear|red collar|forehead3+flank4 stripes}
LANTERN={rice-paper orb|amber glow|bamboo ribs|red tassel};g=glow/hum
SOUND LOCK:asphalt/gutter rain,lantern hum 110+220Hz,felt piano Am62bpm,no speech,same close mew;48kHz rain-24,hum-18@g100
LOOK:indigo night,backlit rain,hand-painted 3D,shallow 35mm,24fps
PROMPT=[MILO]+[LANTERN]+[shot]+[LOOK]+continuity
PIPELINE:lock 3-view duo sheet+styleframe;train LoRA r16;ComfyUI stills Flux.1-dev 1024x576 steps28 CFG3.5 seed417 LoRA.85/IPAdapter.75;Wan2.2-5B I2V 720p 121f steps20 CFG5 seeds417-419,endframe>next;QC start/mid/end vs sheet;reject lock/palette drift;Resolve #17263A/#F2A34A grade;1 rain+hum stem all cuts
SCENES 1 rainy street:Milo under fish crate,g10% flicker;2 low track:mirror cobbles,g25%+hum wake;3 gust kills flame+hum,g0%:CU paws cup lantern;4 macro:wick catches,g70%,halo blooms;5 rooftop wide:g100%,lantern leads Milo home in rain`;

const byteLength = Buffer.byteLength(formula, 'utf8');
if (byteLength > 1000) {
  throw new Error(`entry.txt would exceed the 1000-byte gate (${byteLength} bytes)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), formula, 'utf8');
console.log(`wrote entry.txt (${byteLength} bytes)`);
