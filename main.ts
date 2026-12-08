import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { composeFormula } from './src/formula.ts';
import { validateFormula } from './src/validate.ts';

const formula = composeFormula();
const { characters, bytes } = validateFormula(formula);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), formula, 'utf8');
console.log(`wrote entry.txt (${characters} characters, ${bytes} bytes)`);
