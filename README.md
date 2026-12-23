[![make.fun · u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/inifikry/jsonl-object-filter-makefun/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/inifikry/jsonl-object-filter-makefun/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

# JSONL object filter

Reads the single `<id>.in` file from the input directory
(`MAKEFUN_INPUT_DIR`, falling back to `/input`) and writes
`<id>.out` to the output directory (`MAKEFUN_OUTPUT_DIR`, falling
back to `/output`).

A line ends only at LF; CR is an ordinary byte of its line, and a
final line without LF still counts. Each line that is exactly one
JSON object (RFC 8259, checked with `JSON.parse`) is written
byte for byte as read, followed by one LF, in input order. Every
other line (arrays, strings, numbers, literals, malformed JSON,
blank lines) is dropped. The output file is always written, even
when empty (including for an empty input file).

Run with Node.js 22 or later:

    node main.ts

No dependencies; Node.js built-in modules only.
