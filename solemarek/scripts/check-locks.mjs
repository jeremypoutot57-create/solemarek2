// Loud-stop gate: the build fails while any \u005BLOCK \u2014 ...] marker remains in shipped code.
// Bypass for previews only: SKIP_LOCKS=1 npm run build
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = ["content", "app", "components", "lib"];
const hits = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|tsx|css)$/.test(name)) {
      const lines = readFileSync(p, "utf8").split("\n");
      lines.forEach((l, i) => {
        if (/\[LOCK\s+—/.test(l)) hits.push(`${p}:${i + 1}  ${l.trim().slice(0, 90)}`);
      });
    }
  }
}

roots.forEach((r) => { try { walk(r); } catch {} });

if (hits.length) {
  console.error(`\n✗ ${hits.length} [LOCK] marker(s) still in the codebase — supply the data, do not invent it:\n`);
  hits.forEach((h) => console.error("  " + h));
  if (process.env.SKIP_LOCKS === "1") {
    console.error("\n⚠ SKIP_LOCKS=1 — building anyway (preview only, do NOT deploy this).\n");
  } else {
    process.exit(1);
  }
} else {
  console.log("✓ check:locks — zero [LOCK] markers.");
}
