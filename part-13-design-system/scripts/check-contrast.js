// npm run contrast – checks text and background token pairs against WCAG 2.2 level AA.
// Normal text needs a contrast ratio of at least 4.5:1.
import { loadTokens, flatten, resolve, contrast, CONTRAST_PAIRS, AA_TEXT } from "./tokens-lib.js";

const tokens = resolve(flatten(loadTokens()));

let failures = 0;
for (const [fg, bg] of CONTRAST_PAIRS) {
  const ratio = contrast(tokens[fg], tokens[bg]);
  const pass = ratio >= AA_TEXT;
  if (!pass) failures++;
  console.log(`${pass ? "✓" : "✗"} ${ratio.toFixed(2)}:1  ${fg} (${tokens[fg]}) on ${bg} (${tokens[bg]})`);
}
console.log(failures ? `\n${failures} pair(s) fail WCAG AA (need ${AA_TEXT}:1)` : "\nEvery pair passes WCAG AA");
process.exitCode = failures ? 1 : 0;
