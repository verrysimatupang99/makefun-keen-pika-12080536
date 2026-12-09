import { LOCK_LINE, PROMPT_LINE } from './locks.ts';
import { SOUND_LINE } from './sound.ts';
import { formatWorkflow, WORKFLOW_STEPS } from './workflow.ts';
import { formatScenes, SCENES } from './scenes.ts';

export function composeFormula(): string {
  return [
    LOCK_LINE,
    PROMPT_LINE,
    formatScenes(SCENES),
    formatWorkflow(WORKFLOW_STEPS),
    SOUND_LINE,
  ].join('\n');
}
