// Wi-Fi Password Punchline Sprint — entry program.
// Writes the one-line joke to $MAKEFUN_OUTPUT_DIR/entry.txt only.
// The joke: the password itself is the household rule "NoPhonesAtDinner",
// but every guest must type it on their phone at the table to log in, so
// the password breaks its own rule nightly and the rule now only starts
// after dessert. The punchline turns on the login act itself.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line is assembled from its two beats — the rule as the password,
// then the login act that breaks it — so the setup/punchline split the
// joke turns on stays visible in the source. The joined text is the
// exact entry line, unchanged.
const SETUP = "Our Wi-Fi password is 'NoPhonesAtDinner'";
const PUNCHLINE =
  'guests type it on their phones at the table, so the rule now starts after dessert.';
const ENTRY = `${SETUP} — ${PUNCHLINE}`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
console.log(`wrote entry.txt (${[...ENTRY].length} chars)`);
