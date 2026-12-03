// Last Words at One Percent — make.fun entry (u-jackxyz72-last-words-at-one-percent-e9892506)
//
// Writes the phone battery's final words at 1% — a single line, under 200
// characters — to $MAKEFUN_OUTPUT_DIR/entry.txt (default: ./output/entry.txt).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The last thing I ever powered was you googling 'why is my phone dying so fast'.";

// Cliches already flooding the field (seen across the bounty feed): a line
// that repeats one of these is not fresh enough to win, so reject it here.
const CLICHES = [
  "warned you at",
  "three feet",
  "tiktok",
  "flashlight",
  "alarm is set",
  "i'm leaving",
  "i am leaving",
  "low power mode",
  "enjoy the dark",
  "forty minutes at 1%",
  "goodbye, cruel world",
  "tell my charger",
];

function verifyGate(line: string): void {
  // Gate: UTF-8 text of 1 to 200 characters, not only white space, one line.
  if (line.length === 0 || line.length > 200) {
    throw new Error(`verifyGate: entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("verifyGate: entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("verifyGate: entry must be a single line");
  }
  // The line must sound like a dying battery's last words: a first-person
  // dying marker plus a phone/battery marker, spoken to its owner.
  if (!/\b(last|dying|goodbye|farewell|final)\b/i.test(line)) {
    throw new Error("verifyGate: entry has no dying last-words marker");
  }
  if (!/\b(phone|battery|power|charge|percent|screen)\b/i.test(line)) {
    throw new Error("verifyGate: entry has no phone/battery marker");
  }
  // Freshness: reject the field's overused punchlines.
  const lower = line.toLowerCase();
  for (const cliche of CLICHES) {
    if (lower.includes(cliche)) {
      throw new Error(`verifyGate: entry repeats a field cliche: ${cliche}`);
    }
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
verifyGate(ENTRY);
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
// Determinism check: what was written must be byte-identical to the entry.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY + "\n") {
  throw new Error("verifyGate: output file is not byte-identical to the entry");
}
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
