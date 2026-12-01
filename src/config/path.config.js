import path from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = path.dirname(fileURLToPath(import.meta.url));

export const cwd = process.cwd();

export const rootDir = path.resolve(currentDir, "..");

export const distDir = path.resolve(cwd, "dist");

export const indexHtmlFile =
  path.basename(rootDir) === "src"
    ? path.resolve(rootDir, "../index.html")
    : path.join(rootDir, "index.html");

export const docsDir =
  path.basename(rootDir) === "src"
    ? path.resolve(rootDir, "../_docs")
    : path.join(rootDir, "_docs");

export const assetsDir =
  path.basename(rootDir) === "src"
    ? path.resolve(rootDir, "../assets")
    : path.join(rootDir, "assets");

export const distIgnoreFile = path.join(cwd, ".distignore");

export const distIncludeFile = path.join(cwd, ".distinclude");
