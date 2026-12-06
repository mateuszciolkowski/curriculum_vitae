#!/usr/bin/env node
// Design gate: WCAG AA contrast of text tokens on the canvas (both themes) and
// no raw colors / dark: variants / AI-slop styling left in components.
// Usage: node scripts/check-design.mjs  → exit 0 when clean, 1 otherwise.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert";

const ROOT = new URL("..", import.meta.url).pathname;
const TOKENS = join(ROOT, "src/styles/tokens.css");
const COMPONENTS = join(ROOT, "src/components");
const TEXT_TOKENS = ["fg", "body", "muted", "accent"];
const MIN_CONTRAST = 4.5;
const FORBIDDEN =
  /\bdark:|\b(stone|orange|slate|amber|gray|zinc|neutral)-\d|#[0-9a-fA-F]{3,8}\b|\bshadow-(sm|md|lg|xl|2xl)\b|backdrop-blur|\brounded-(md|lg|xl|2xl|3xl)\b|bg-gradient/;

function luminance(hex) {
  const n = hex.replace("#", "");
  const full = n.length === 3 ? [...n].map((c) => c + c).join("") : n;
  return [0, 2, 4]
    .map((i) => parseInt(full.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((acc, c, i) => acc + c * [0.2126, 0.7152, 0.0722][i], 0);
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function parseBlock(css, selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`));
  if (!match) return null;
  return Object.fromEntries(
    [...match[1].matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{3,8})\s*;/g)].map((m) => [m[1], m[2]]),
  );
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".tsx") ? [p] : [];
  });
}

assert(Math.abs(contrast("#000000", "#ffffff") - 21) < 0.01, "contrast self-check");

const problems = [];

if (!existsSync(TOKENS)) {
  problems.push("missing src/styles/tokens.css");
} else {
  const css = readFileSync(TOKENS, "utf8");
  for (const [theme, selector] of [["light", ":root"], ["dark", ":root.dark"]]) {
    const vars = parseBlock(css, selector);
    if (!vars?.canvas) {
      problems.push(`${theme}: no --canvas in ${selector}`);
      continue;
    }
    for (const token of TEXT_TOKENS) {
      if (!vars[token]) {
        problems.push(`${theme}: missing --${token}`);
        continue;
      }
      const ratio = contrast(vars[token], vars.canvas);
      const line = `${theme}: ${token} ${vars[token]} on ${vars.canvas} = ${ratio.toFixed(2)}`;
      if (ratio < MIN_CONTRAST) problems.push(`${line} (< ${MIN_CONTRAST})`);
      else console.log(`ok  ${line}`);
    }
  }
}

for (const file of walk(COMPONENTS)) {
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((text, i) => {
      if (FORBIDDEN.test(text)) problems.push(`${file.replace(ROOT, "")}:${i + 1}: ${text.trim().slice(0, 120)}`);
    });
}

if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  for (const p of problems) console.error(`  ${p}`);
  process.exit(1);
}
console.log("design check: clean");
