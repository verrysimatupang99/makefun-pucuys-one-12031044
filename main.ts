import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = "My manager logged the twenty minutes we were stuck in the elevator as our quarterly one-on-one, then asked why I hadn't sent an agenda.";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), entry, { encoding: "utf8" });
