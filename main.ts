// news-image-20261127: copies the bundled front-page image (entry.png, a
// one-page summary of Friday 27 November 2026's world news) to the output dir.
// The grader runs this program twice with no network; both runs must write
// identical bytes, so this is a plain deterministic file copy.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the image relative to this program file, never the caller's CWD,
// so the copy works from any working directory.
const programDir = dirname(fileURLToPath(import.meta.url));
const imagePath = join(programDir, "entry.png");

// The grader provides /output; MAKEFUN_OUTPUT_DIR overrides it for local runs.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

copyFileSync(imagePath, join(outputDir, "entry.png"));
