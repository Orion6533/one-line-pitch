// The One-Line Pitch: write the tagline to /output/entry.txt,
// the one file the judge reads.
import { mkdirSync, writeFileSync } from 'node:fs';

const line =
  'Sleep is for humans. My agent spends the night building, shipping, and winning make.fun coding bounties.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line, 'utf8');
