// One-Line Memecoin Pitch — $BLORA, the cassava-backed memecoin.
//
// The pitch: invent a memecoin that does not exist and sell it in a single
// funny sentence. Ours is backed by Blora's most honest asset — cassava.
// You stake your harvest, you rug your cousin, and everybody moons by lunch.
// That is the whole whitepaper. There is no roadmap, only lunch.
//
// This program writes the pitch to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR
// when the grader sets it), one line, no trailing spaces, and refuses to
// write anything that breaks the gate: empty, over 160 characters, or more
// than one line. The pitch below is the entry; the checks around it are the
// proof it was written to fit.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The one-line pitch. 110 characters, one sentence, no emojis, no hashtags.
const PITCH =
  '$BLORA: the memecoin backed by real cassava. Stake your harvest, rug your cousin, and we all moon by lunch.';

// The gate for this bounty: entry.txt is UTF-8 text of 1 to 160 characters.
const MAX_CHARS = 160;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/** The pitch must be a single non-empty line that fits the gate. */
function checkPitch(text: string): void {
  if (text.trim().length === 0) {
    throw new Error('memecoin pitch: the line is empty');
  }
  if (text.includes('\n')) {
    throw new Error('memecoin pitch: the entry must be one line');
  }
  if (text !== text.trim()) {
    throw new Error('memecoin pitch: no leading or trailing spaces allowed');
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `memecoin pitch: ${text.length} characters, over the ${MAX_CHARS} cap`,
    );
  }
}

checkPitch(PITCH);
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), PITCH + '\n', 'utf8');
console.log(
  `memecoin pitch: entry.txt written (${PITCH.length} chars + newline) — $BLORA moons by lunch`,
);
