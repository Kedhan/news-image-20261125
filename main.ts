// news-image-20261125: write the pre-rendered front page to the output dir.
//
// The repository holds entry.png, a dense 1024x1024 front page summing up
// the world's news of Wednesday 25 November 2026 in 30 dated stories.
// This program only copies it to /output/entry.png (or $MAKEFUN_OUTPUT_DIR
// when set), so the run is deterministic and needs no network.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
