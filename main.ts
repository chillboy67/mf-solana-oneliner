import { mkdirSync, writeFileSync } from "node:fs";

// The pitch names something real the network does well — speed and
// near-zero fees — and says it without a coin, a price or a promise.
const entry =
  "Solana moves at the speed of a thought — thousands of transactions a second, fees smaller than the dust on your screen.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} characters to ${outDir}/entry.txt`);
