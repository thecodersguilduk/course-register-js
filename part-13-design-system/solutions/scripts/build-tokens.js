// npm run tokens – turns tokens/tokens.json into build/tokens.css (CSS custom properties).
// Change a token, run this again, and every component that uses it updates.
import { writeFileSync, mkdirSync } from "node:fs";
import { loadTokens, flatten, resolve, cssName } from "./tokens-lib.js";

const tokens = resolve(flatten(loadTokens()));
const lines = Object.entries(tokens).map(([name, value]) => `  ${cssName(name)}: ${value};`);
const css = `/* Generated from tokens/tokens.json by npm run tokens. Don't edit this file: edit the tokens. */\n:root {\n${lines.join("\n")}\n}\n`;

mkdirSync(new URL("../build/", import.meta.url), { recursive: true });
writeFileSync(new URL("../build/tokens.css", import.meta.url), css);
console.log(`Wrote build/tokens.css with ${lines.length} tokens`);
