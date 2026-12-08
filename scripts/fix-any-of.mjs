#!/usr/bin/env node
/**
 * After generation: a model the generator merges from `anyOf` variants (`<Model>AnyOf.ts`, `<Model>AnyOf1.ts`, …) gets
 * each enum of its properties from one variant only, so `kind` of an Earn step's `signIntent` (`eip1559` | `eip712`)
 * would be typed `eip712` alone and lose the `Eip1559` key 0.5.x exported. This widens every such enum of the merged
 * model to the values of all its variants (in variant order). Nothing else is changed.
 *
 *   node scripts/fix-any-of.mjs <src/generated/models>
 */
import fs from "node:fs";
import path from "node:path";

const dir = process.argv[2];
if (!dir) {
  console.error("usage: fix-any-of.mjs <models dir>");
  process.exit(2);
}
const files = new Set(fs.readdirSync(dir));
const enumRe = (name) => new RegExp(`export const ${name} = \\{\\n([\\s\\S]*?)\\n\\} as const;`);
const entries = (body) => body.split("\n").map((l) => l.trim()).filter(Boolean);
let widened = 0;
for (const file of [...files].sort()) {
  const model = file.replace(/\.ts$/, "");
  if (!files.has(`${model}AnyOf.ts`)) continue;
  const variants = [];
  for (let i = 0; files.has(`${model}AnyOf${i === 0 ? "" : i}.ts`); i++) variants.push(`${model}AnyOf${i === 0 ? "" : i}`);
  const p = path.join(dir, file);
  let src = fs.readFileSync(p, "utf8");
  const enums = [...src.matchAll(new RegExp(`export const (${model}(\\w+)Enum) = \\{`, "g"))];
  for (const [, name, prop] of enums) {
    const own = src.match(enumRe(name));
    if (!own) continue;
    const merged = [];
    for (const v of variants) {
      const vs = fs.readFileSync(path.join(dir, `${v}.ts`), "utf8").match(enumRe(`${v}${prop}Enum`));
      if (vs) for (const e of entries(vs[1])) if (!merged.includes(e)) merged.push(e);
    }
    for (const e of entries(own[1])) if (!merged.includes(e)) merged.push(e);
    if (merged.length === entries(own[1]).length) continue;
    src = src.replace(own[0], `export const ${name} = {\n${merged.map((e) => `    ${e}`).join("\n")}\n} as const;`);
    widened++;
    console.log(`fix-any-of: ${name} = ${merged.join(" ")}`);
  }
  fs.writeFileSync(p, src);
}
console.log(`fix-any-of: ${widened} enum(s) widened`);
