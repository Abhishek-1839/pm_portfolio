// Next.js builds on Windows can write route prefetch files as nested folders
// (__next.projects/$d$slug/__PAGE__.txt) although the browser asks for a flat name
// (__next.projects.$d$slug.__PAGE__.txt). This flattens them. It does nothing otherwise.
import { readdir, rename, rm } from "node:fs/promises";
import { join, relative, sep } from "node:path";

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const path = join(dir, entry.name);
    if (entry.name.startsWith("__next.")) await flatten(dir, path);
    else if (entry.name !== "_next") await walk(path);
  }
}

async function flatten(parent, folder) {
  for (const file of await readdir(folder, { recursive: true, withFileTypes: true })) {
    if (!file.isFile()) continue;
    const source = join(file.parentPath, file.name);
    await rename(source, join(parent, relative(parent, source).split(sep).join(".")));
  }
  await rm(folder, { recursive: true });
}

await walk("out");
