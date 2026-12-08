export const WORKFLOW_STEPS = [
  '3-view sheet+styleframe',
  'ComfyUI Flux.1-dev keyframes 1280x704 steps28 CFG3.5 seed417 IPAdapter(sheet).85',
  'Wan2.2-TI2V-5B 121f 24fps steps20 CFG5 seed417,endframe feeds next',
  'QC 1/61/121 vs sheet;>5% silhouette or any lock drift=regen',
  'Resolve Rec709',
];

export function formatWorkflow(steps: string[]): string {
  return `PIPELINE:${steps.join('>')}.`;
}
