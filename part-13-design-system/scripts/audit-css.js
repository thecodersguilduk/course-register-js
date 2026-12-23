// npm run audit (checks dashboard.css), or npm run audit -- <file.css> [more.css] – finds values that should be tokens.
// Lists every hard-coded colour, and counts hard-coded sizes (px and rem) outside var().
import { readFileSync } from "node:fs";

const files = process.argv.slice(2).length ? process.argv.slice(2) : ["dashboard.css"];
const COLOUR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?)\([^)]*\)/g;
const LENGTH = /(?<![\w-])\d*\.?\d+(?:px|rem)\b/g;

let colourCount = 0;
for (const file of files) {
  const lines = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " ")).split("\n");
  const colours = [];
  const lengths = new Map();
  let inRoot = false;
  lines.forEach((line, i) => {
    if (/:root\s*\{/.test(line)) inRoot = true;
    const where = inRoot ? " (in :root)" : "";
    for (const m of line.matchAll(COLOUR)) colours.push(`  line ${i + 1}: ${m[0]}${where}`);
    const outsideVar = line.replace(/var\([^)]*\)/g, "");
    for (const m of outsideVar.matchAll(LENGTH)) lengths.set(m[0], (lengths.get(m[0]) || 0) + 1);
    if (inRoot && line.includes("}")) inRoot = false;
  });
  colourCount += colours.filter((c) => !c.endsWith("(in :root)")).length;

  console.log(`\n${file}`);
  console.log(`Hard-coded colours: ${colours.length}`);
  colours.forEach((c) => console.log(c));
  const sorted = [...lengths].sort((a, b) => b[1] - a[1]);
  const total = sorted.reduce((sum, [, n]) => sum + n, 0);
  console.log(`Hard-coded sizes: ${total} (${sorted.length} different values)`);
  if (sorted.length) console.log("  " + sorted.map(([v, n]) => `${v} ×${n}`).join(", "));
}
process.exitCode = colourCount ? 1 : 0;
