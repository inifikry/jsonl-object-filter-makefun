// JSONL object filter: keep lines that are JSON objects, byte for byte.
//
// A line ends only at LF (0x0A). CR is an ordinary byte of its line.
// The last line may have no LF; a trailing LF does not add an extra line.
// Passing lines are written exactly as read, each followed by one LF.
// The output file is always written, even when it ends up empty.
// Reviser check 26 Dec: LF-only split and byte-exact keep re-verified
// locally against object/array/blank/CRLF/unterminated lines.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir: string = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The single input file is <id>.in; the answer is <id>.out.
const names: string[] = readdirSync(inputDir).filter((n) => n.endsWith(".in"));
names.sort();
const inName: string = names[0];
const id: string = inName.slice(0, -3);

const data: Buffer = readFileSync(join(inputDir, inName));
const kept: Buffer[] = [];
const LF: Buffer = Buffer.from([0x0a]);

// Decide one line, given as the byte range [start, end) of `data`
// with the terminating LF (if any) excluded.
function consider(start: number, end: number): void {
  // Quick reject: after JSON white space (space, tab, CR; LF cannot
  // occur inside a line) an object must begin with '{'. Anything
  // else -- array, string, number, literal, blank, malformed -- is
  // dropped without parsing.
  let i = start;
  while (i < end) {
    const b = data[i];
    if (b === 0x20 || b === 0x09 || b === 0x0d) {
      i++;
    } else {
      break;
    }
  }
  if (i >= end || data[i] !== 0x7b) {
    return;
  }

  // Input is valid UTF-8 and no line starts with a BOM, so decoding
  // this line for JSON.parse is exact. JSON.parse follows the
  // RFC 8259 grammar: it rejects bad numbers, bad escapes, raw
  // control characters in strings, trailing commas, extra values,
  // and non-JSON white space, while accepting duplicate keys,
  // empty keys, __proto__, huge numbers and lone surrogate escapes.
  let value: unknown;
  try {
    value = JSON.parse(data.toString("utf8", start, end));
  } catch {
    return;
  }
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return;
  }

  // Keep the original bytes untouched, plus one LF. A subarray view
  // is enough: `data` outlives the final concat.
  kept.push(data.subarray(start, end));
  kept.push(LF);
}

// Split at LF bytes only. An empty file has no line; a file ending
// in LF has no line after it; a final unterminated chunk is a line.
let start = 0;
for (let i = 0; i < data.length; i++) {
  if (data[i] === 0x0a) {
    consider(start, i);
    start = i + 1;
  }
}
if (start < data.length) {
  consider(start, data.length);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, id + ".out"), Buffer.concat(kept));
