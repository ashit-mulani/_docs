import path from "node:path";
import fs from "node:fs/promises";
import { docsDir } from "../config/path.config.js";
import { readFile } from "./readfile.util.js";
import { indexFileName } from "../config/file.config.js";
import { tryCatch } from "./trycatch.util.js";

export const getMarkdownContent = ({ pathName }) =>
  tryCatch(async () => {
    let filePath = path.join(docsDir, pathName);
    try {
      const state = await fs.stat(filePath);
      if (state.isDirectory()) {
        filePath = path.join(filePath, indexFileName);
      } else {
        filePath += ".md";
      }
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
      filePath += ".md";
    }
    const fileResult = await readFile({ filePath });
    if (!fileResult.success) {
      const error = new Error(fileResult.error.message);
      error.code = fileResult.error.code;
      throw error;
    }
    return fileResult.data;
  });
