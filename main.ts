// Wi-Fi Password Punchline Sprint — entry program.
// Writes the one-line joke to $MAKEFUN_OUTPUT_DIR/entry.txt only.
// The joke: the password itself is the household rule "NoPhonesAtDinner",
// but every guest must type it on their phone at the table to log in, so
// the password breaks its own rule nightly and the rule now only starts
// after dessert. The punchline turns on the login act itself.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "Our Wi-Fi password is 'NoPhonesAtDinner' — guests type it on their phones at the table, so the rule now starts after dessert.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
console.log(`wrote entry.txt (${[...ENTRY].length} chars)`);
