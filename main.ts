import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir).find((entry) => entry.endsWith(".in"));
const data = readFileSync(join(inputDir, name));

// One true/false per line: only ( ) [ ] { } count, wherever they stand,
// and they must close in reverse order of opening on the same line.
const opening = { 40: 41, 91: 93, 123: 125 };
const answers = [];
let stack = [];
let balanced = true;
let sawAny = false;
for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  if (byte === 10) {
    answers.push(balanced && stack.length === 0 ? "true" : "false");
    stack = [];
    balanced = true;
    sawAny = false;
  } else {
    sawAny = true;
    if (opening[byte]) {
      stack.push(opening[byte]);
    } else if (byte === 41 || byte === 93 || byte === 125) {
      if (stack.pop() !== byte) {
        balanced = false;
      }
    }
  }
}
if (sawAny) {
  answers.push(balanced && stack.length === 0 ? "true" : "false");
}
writeFileSync(
  join(outputDir, name.replace(/\.in$/, ".out")),
  answers.map((word) => word + "\n").join(""),
);
