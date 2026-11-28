import path from "node:path";
import { readFile } from "./readfile.util.js";
import { distIgnoreFile, rootDir } from "../config/path.config.js";

export async function distIgnoreFilter() {
  const content = await readFile({
    filePath: distIgnoreFile,
  });
  const distIgnores = new Set(
    content.data
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#")),
  );
  return (src) => {
    const relativePath = path.relative(rootDir, src);
    if (!relativePath) return true;
    const pathParts = relativePath.split(path.sep);
    return !pathParts.some((part) => distIgnores.has(part));
  };
}
