// Swap every adjacent pair of characters on each line. Spreading a
// line iterates code points, so characters past U+FFFF stay whole.
const fs = require("node:fs");
const path = require("node:path");

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = fs
  .readdirSync(inputDirectory)
  .find((name) => name.endsWith(".in"));
const text = fs.readFileSync(path.join(inputDirectory, inputName), "utf8");

const swappedLines = [];
for (const line of text.split("\n")) {
  const characters = [...line];
  for (let index = 0; index + 1 < characters.length; index += 2) {
    const first = characters[index];
    characters[index] = characters[index + 1];
    characters[index + 1] = first;
  }
  swappedLines.push(characters.join(""));
}

const outputName = inputName.replace(/\.in$/, ".out");
fs.writeFileSync(
  path.join(outputDirectory, outputName),
  swappedLines.join("\n"),
);
