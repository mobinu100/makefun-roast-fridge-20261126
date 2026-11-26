import { mkdirSync, writeFileSync } from "node:fs";

// Roast the Smart Fridge: One Line, Best Laugh Wins.
// Angle: the fridge as a subscription service — it bills you just to stay cold,
// and cancelling it gets your leftovers evicted by the ice maker.
// The judge compares entries two at a time on humour first, freshness second,
// so the line leans on a billing joke nobody tells about a fridge, not on milk.
const LINE = "My smart fridge now charges a monthly subscription just to stay cold — cancel it and your leftovers get an eviction notice, served by the ice maker.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (LINE.length < 1 || LINE.length > 160) throw new Error("entry must be 1-160 characters");
if (!LINE.trim()) throw new Error("entry must not be only whitespace");
if (LINE.includes("\n")) throw new Error("entry must be a single line");
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
