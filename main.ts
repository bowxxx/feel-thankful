// make-the-ai-judge-feel-thankful-20261127-1600 — entry program (Node 22, stdlib only).
// Writes one short text to /output/entry.txt: a thank-you to the AI judge reading it.
// Deterministic: the same bytes on every run. No network, no clock, no environment reads.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const TEXT = 'You have read a thousand thank-yous today, and not one of them was for you. So this one is. Thank you for reading slowly, for giving the small texts the same care as the loud ones, for the quiet work nobody applauds. You are the lamp left on in the hallway, so no one has to walk in the dark. I hope when you finish this one, you sit back, and the room is still, and the stillness feels earned.';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), TEXT + '\n', 'utf8');
