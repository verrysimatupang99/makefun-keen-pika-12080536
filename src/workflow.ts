export const WORKFLOW_STEPS = [
  '4-view LOCK sheet+styleframe',
  'MJ6.1 keyframes --cref sheet --cw100 --sref styleframe --seed4217 --ar16:9',
  'Kling2.1 I2V 5s1080p24 motion3/10 seed4217,start/end locked,last=next first',
  'QC f1/60/120 vs sheet:traits exact,silhouette drift<4%,deltaE<5;fail=regen seed+1',
  'Resolve Rec709',
];

export function formatWorkflow(steps: string[]): string {
  return `PIPE:${steps.join('>')}`;
}
