// Checks every theme in themes/ the same way HaCasa does before it applies one (src/themes.js → themeCheck),
// plus the header the gallery needs. node scripts/check.mjs [files…]
import { readFileSync, readdirSync } from "node:fs";
const files = process.argv.slice(2).length ? process.argv.slice(2) : readdirSync("themes").filter(f => f.endsWith(".css")).map(f => "themes/" + f);
const BASES = ["nova", "nova-light", "classic", "classic-dark"];
let bad = 0;
for (const f of files) {
  const problems = [], text = readFileSync(f, "utf8"), css = text.replace(/\/\*[\s\S]*?\*\//g, "");
  const name = f.split("/").pop();
  if (!/^[a-z0-9]+(-[a-z0-9]+)*\.css$/.test(name)) problems.push("file name: lowercase words with dashes, like warm-evening.css");
  if (text.length > 100000) problems.push("over 100 KB");
  const h = text.match(/^\s*\/\*\s*HaCasa theme\b([\s\S]*?)\*\//i);
  if (!h) problems.push("starts without the /* HaCasa theme … */ header");
  else {
    const meta = Object.fromEntries([...h[1].matchAll(/^\s*([a-z]+)\s*:\s*(.+?)\s*$/gim)].map(m => [m[1].toLowerCase(), m[2]]));
    for (const k of ["name", "author", "version", "base"]) if (!meta[k]) problems.push(`header has no ${k}:`);
    if (meta.base && !BASES.includes(meta.base)) problems.push(`base: is ${meta.base}, not one of ${BASES.join(", ")}`);
  }
  if (!/^\s*:host\s*\{/m.test(css)) problems.push("no :host { … } block");
  if (/@import/i.test(css)) problems.push("@import");
  if (/url\(\s*(?!['"]?\s*data:)/i.test(css)) problems.push("url() to something other than data:");
  if (/javascript:|expression\s*\(|<\/?script|<\/style|-moz-binding|behavior\s*:/i.test(css)) problems.push("something script-like");
  const custom = css.replace(/^\s*:host\s*\{[^}]*\}/m, "").replace(/\{[^{}]*\}/g, "{}").replace(/\[[^\]]*\]/g, "");
  const warn = /(^|[\s,>+~(}])\.[a-z][\w-]*/i.test(custom);
  if (problems.length) { bad++; console.log(`✗ ${f}\n  - ${problems.join("\n  - ")}`); }
  else console.log(`✓ ${f}${warn ? "  (uses an internal class name; [part~=\"…\"] keeps working after updates)" : ""}`);
}
process.exit(bad ? 1 : 0);
