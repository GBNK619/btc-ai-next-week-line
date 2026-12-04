import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Next week Bitcoin tests $40,000 while AI agents panic-sell each other's portfolios faster than any human ever could, then buy the dip they just created.";

const rootDir: string = dirname(fileURLToPath(import.meta.url));

function main(): void {
  const outputDir: string =
    process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const entryPath: string = join(outputDir, "entry.txt");
  writeFileSync(entryPath, LINE, "utf8");
  const readBack: string = readFileSync(entryPath, "utf8");
  if (readBack !== LINE) {
    throw new Error("entry.txt does not match the entry line");
  }
}

main();
