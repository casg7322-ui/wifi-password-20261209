// A Fridge in Ohio — v2 entry for the Wi-Fi Password Punchline Sprint bounty.
//
// Joke mechanic: the narrator accidentally sends the household Wi-Fi password
// to the wrong group chat. The consequence is irreversible — the password is
// out there for good, so hundreds of strangers' devices are now connected to
// the home network, absurdly down to a fridge in Ohio. The punchline turns on
// the password escaping rather than on the password itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryText =
  "I sent our Wi-Fi password to the wrong group chat. We now have 214 devices connected, including a fridge in Ohio.";

// Guards: the entry must be a single line of 1–140 Unicode code points.
const codePointCount = [...entryText].length;
if (codePointCount < 1 || codePointCount > 140) {
  throw new Error(
    `entry text must be 1-140 code points, got ${codePointCount}`,
  );
}
if (entryText.includes("\n") || entryText.includes("\r")) {
  throw new Error("entry text must be a single line (no \\n or \\r)");
}
if (entryText.trim().length === 0) {
  throw new Error("entry text must not be whitespace-only");
}

// Write only into the grader-provided output directory (fallback /output).
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryText, "utf8");
