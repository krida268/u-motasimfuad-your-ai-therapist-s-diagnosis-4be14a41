// Your AI Therapist's Diagnosis — hand-in program (Node 22, standard library only).
// Writes one single-line diagnosis to /output/entry.txt.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const entry =
  'Diagnosis: terminal "I\'m fine." You have said it 214 times this week alone; ' +
  'treatment is one honest sentence, taken nightly before bed — side effects ' +
  'include crying and, eventually, sleep.';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n', 'utf8');
