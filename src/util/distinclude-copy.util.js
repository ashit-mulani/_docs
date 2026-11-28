import path from "node:path";
import fs from "node:fs/promises";
import { readFile } from "./readfile.util.js";
import { distDir, distIncludeFile, cwd } from "../config/path.config.js";

export async function distIncludeCopy() {
  const content = await readFile({
    filePath: distIncludeFile,
  });
  const distIncludes = content.data
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"));
  for (const distInclude of distIncludes) {
    const src = path.resolve(cwd, distInclude);
    const des = path.resolve(distDir, distInclude);
    await fs.cp(src, des, {
      recursive: true,
    });
  }
}
