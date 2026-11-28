import fs from "node:fs/promises";
import path from "node:path";
import { tryCatch } from "./trycatch.util.js";
import { assetsDir } from "../config/path.config.js";

const mimeTypes = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".ico": "image/x-icon",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

export const serveStatic = ({ pathname }) =>
  tryCatch(async () => {
    const filePath = path.resolve(assetsDir, `.${pathname}`);
    const relativePath = path.relative(assetsDir, filePath);
    if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
      throw new Error("Forbidden");
    }
    const content = await fs.readFile(filePath);
    const contentType =
      mimeTypes[path.extname(filePath)] || "application/octet-stream";
    return {
      content,
      contentType,
    };
  });
