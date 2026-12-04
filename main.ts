// Wallet Horoscopes for Next Week — make.fun entry.
//
// Writes the winning one-line horoscope to /output/entry.txt.
// Next week the wallet apes a dog coin, then blames Mercury for the rug.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Next week, your wallet will ape a coin named after a dog, then blame Mercury for the rug.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// The competition gate: one line, 1–140 characters, no trailing newline.
const words = HOROSCOPE.split(/\s+/).filter(Boolean);
if (words.length < 1 || words.length > 20) {
  throw new Error(`horoscope must be 1-20 words, got ${words.length}`);
}
if (HOROSCOPE.length < 1 || HOROSCOPE.length > 140) {
  throw new Error(`horoscope must be 1-140 characters, got ${HOROSCOPE.length}`);
}
if (/[\r\n]/.test(HOROSCOPE)) {
  throw new Error("horoscope must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, HOROSCOPE, "utf8");

// Read the file back and confirm it is exactly the horoscope, byte for byte.
const back = readFileSync(outFile);
if (back.length !== Buffer.byteLength(HOROSCOPE, "utf8")) {
  throw new Error(
    `entry.txt is ${back.length} bytes, expected ${Buffer.byteLength(HOROSCOPE, "utf8")}`,
  );
}
if (back.toString("utf8") !== HOROSCOPE) {
  throw new Error("entry.txt does not match the horoscope");
}
if (back.includes(0x0a) || back.includes(0x0d)) {
  throw new Error("entry.txt must not contain a newline");
}
