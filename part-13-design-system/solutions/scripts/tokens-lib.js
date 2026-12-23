// Shared helpers: read tokens.json, resolve {references}, and work out colour contrast.
import { readFileSync } from "node:fs";

export const TOKENS_FILE = new URL("../tokens/tokens.json", import.meta.url);

export function loadTokens(file = TOKENS_FILE) {
  return JSON.parse(readFileSync(file, "utf8"));
}

// Flattens nested groups into { "color.text.default": "{color.grey.900}", ... }
// Keys starting with $ ($type, $description) describe a group; they aren't tokens.
export function flatten(tree, path = []) {
  const out = {};
  for (const [key, node] of Object.entries(tree)) {
    if (key.startsWith("$")) continue;
    if (node && typeof node === "object" && "$value" in node) out[[...path, key].join(".")] = node.$value;
    else if (node && typeof node === "object") Object.assign(out, flatten(node, [...path, key]));
  }
  return out;
}

// Replaces "{color.grey.900}" with the value it points at, following chains of references.
export function resolve(flat) {
  const resolved = {};
  const lookup = (name, seen = []) => {
    if (seen.includes(name)) throw new Error(`Circular reference: ${[...seen, name].join(" → ")}`);
    if (!(name in flat)) throw new Error(`Unknown token: {${name}}`);
    const value = flat[name];
    const match = typeof value === "string" && value.match(/^\{(.+)\}$/);
    return match ? lookup(match[1], [...seen, name]) : value;
  };
  for (const name of Object.keys(flat)) resolved[name] = lookup(name);
  return resolved;
}

// "color.status.on-track.text" → "--color-status-on-track-text"
export const cssName = (name) => `--${name.replaceAll(".", "-")}`;

// WCAG 2 contrast ratio between two hex colours, from 1 (none) to 21 (black on white)
export function contrast(hexA, hexB) {
  const luminance = (hex) => {
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.replace("#", "").slice(i, i + 2), 16) / 255);
    const channel = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  };
  const [light, dark] = [luminance(hexA), luminance(hexB)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

// WCAG 2.2 AA: normal-size text needs at least 4.5:1 against its background
export const AA_TEXT = 4.5;

// Every text colour and the background it sits on. Add a pair whenever you add a component.
export const CONTRAST_PAIRS = [
  ["color.text.default", "color.surface.card"],
  ["color.text.default", "color.surface.page"],
  ["color.text.muted", "color.surface.card"],
  ["color.text.muted", "color.surface.page"],
  ["color.action.on-primary", "color.action.primary"],
  ["color.action.primary", "color.surface.card"],
  ["color.status.text", "color.status.on-track"],
  ["color.status.text", "color.status.at-risk"],
  ["color.status.text", "color.status.needs-support"],
  ["color.status.text", "color.status.on-a-break"],
  ["color.text.error", "color.surface.error"],
  ["color.text.default", "color.surface.info"],
  ["color.text.default", "color.surface.header"],
];

