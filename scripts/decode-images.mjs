#!/usr/bin/env node
/**
 * The GitHub MCP used to publish this repo can only push text files.
 * Editorial photos are stored as *.webp.b64 and decoded here before
 * `next build` / `next dev`. Already-present WebP files are left alone
 * unless the sibling .b64 is newer.
 */
import { readdir, readFile, writeFile, stat } from "node:fs/promises";
import { join } from "node:path";

const dir = join(process.cwd(), "public", "images");

async function maybeMtime(path) {
  try {
    return (await stat(path)).mtimeMs;
  } catch (err) {
    if (err && err.code === "ENOENT") return 0;
    throw err;
  }
}

const names = (await readdir(dir)).filter((name) => name.endsWith(".webp.b64"));
if (names.length === 0) {
  console.warn("decode-images: no .webp.b64 files in public/images");
  process.exit(0);
}

for (const name of names) {
  const b64Path = join(dir, name);
  const webpPath = join(dir, name.slice(0, -4));
  const [b64Time, webpTime] = await Promise.all([
    maybeMtime(b64Path),
    maybeMtime(webpPath),
  ]);
  if (webpTime !== 0 && webpTime >= b64Time) {
    continue;
  }
  const text = (await readFile(b64Path, "utf8")).replace(/\s+/g, "");
  await writeFile(webpPath, Buffer.from(text, "base64"));
  console.log(`decode-images: wrote ${name.slice(0, -4)}`);
}
