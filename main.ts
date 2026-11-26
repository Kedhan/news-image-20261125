// news-image-20261125: write the pre-rendered front page to the output dir.
//
// The repository holds entry.png, a dense 1024x1024 front page summing up
// the world's news of Wednesday 25 November 2026 in 30 dated stories.
// This program copies it to /output/entry.png (or $MAKEFUN_OUTPUT_DIR
// when set), so the run is deterministic and needs no network.
//
// Before writing, it validates the image against the competition's own
// limits (real PNG, at most 1024x1024, at most 1 MiB) and fails loudly
// instead of handing the grader a broken file. The write goes through a
// temporary file renamed into place, so a failed run never leaves a
// half-written entry.png behind.
import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(here, "entry.png");
const dest = join(outDir, "entry.png");

const bytes = readFileSync(src);
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (bytes.length < 33 || !bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png is not a PNG file");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}
if (bytes.length > 1048576) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
}

mkdirSync(outDir, { recursive: true });
const tmp = join(outDir, `.entry.png.tmp-${process.pid}`);
try {
  writeFileSync(tmp, bytes);
  renameSync(tmp, dest);
} catch (err) {
  rmSync(tmp, { force: true });
  throw err;
}
console.log(`wrote ${dest} (${width}x${height}, ${bytes.length} bytes)`);
