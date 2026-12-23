// npm test – checks the tokens and the dashboard CSS. Some of these fail until you finish Tasks 4 and 5.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadTokens, flatten, resolve, contrast, cssName, CONTRAST_PAIRS, AA_TEXT } from "../scripts/tokens-lib.js";

const tree = loadTokens();
const flat = flatten(tree);
const tokens = resolve(flat);
const SEMANTIC_GROUPS = ["color.text.", "color.surface.", "color.border.", "color.action.", "color.status.", "color.focus"];

test("every {reference} points at a token that exists", () => {
  assert.doesNotThrow(() => resolve(flat));
});

test("every colour resolves to a six-digit hex value", () => {
  for (const [name, value] of Object.entries(tokens)) {
    if (name.startsWith("color.")) assert.match(value, /^#[0-9a-f]{6}$/i, `${name} is ${value}`);
  }
});

test("semantic colours point at a primitive instead of a raw value", () => {
  for (const [name, value] of Object.entries(flat)) {
    if (SEMANTIC_GROUPS.some((group) => name.startsWith(group))) {
      assert.match(String(value), /^\{color\.[a-z]+(\.\d+)?\}$/, `${name} should reference a primitive, not ${value}`);
    }
  }
});

test("every token has a $type, set on it or on a group above it", () => {
  const walk = (node, inherited, path) => {
    for (const [key, child] of Object.entries(node)) {
      if (key.startsWith("$") || typeof child !== "object") continue;
      const type = child.$type ?? inherited;
      if ("$value" in child) assert.ok(type, `${[...path, key].join(".")} has no $type`);
      else walk(child, type, [...path, key]);
    }
  };
  walk(tree, undefined, []);
});

test("text and background pairs meet WCAG 2.2 AA (4.5:1)", () => {
  for (const [fg, bg] of CONTRAST_PAIRS) {
    const ratio = contrast(tokens[fg], tokens[bg]);
    assert.ok(ratio >= AA_TEXT, `${fg} on ${bg} is ${ratio.toFixed(2)}:1`);
  }
});

test("CSS variable names are made from the token path", () => {
  assert.equal(cssName("color.status.at-risk"), "--color-status-at-risk");
});

// Task 4: dashboard.css should get its colours from tokens.css
const css = readFileSync(new URL("../dashboard.css", import.meta.url), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

test("dashboard.css has no hard-coded colours", () => {
  const colours = css.match(/#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?)\(/g) ?? [];
  assert.deepEqual(colours, [], "Swap each colour for a var(--color-…) token");
});

test("every var() in dashboard.css is a real token", () => {
  const known = new Set(Object.keys(tokens).map(cssName));
  const used = [...css.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]);
  const unknown = [...new Set(used.filter((name) => !known.has(name)))];
  assert.deepEqual(unknown, [], "These aren't in build/tokens.css");
});

test("dashboard.css sets one focus style for everything, using the focus tokens", () => {
  const rule = css.match(/:focus-visible\s*\{[^}]*\}/);
  assert.ok(rule, "Add a :focus-visible rule");
  assert.match(rule[0], /var\(--color-focus\)/, "Use the colour-focus token for the outline");
  assert.match(rule[0], /var\(--focus-ring-width\)/, "Use the focus-ring-width token");
});
