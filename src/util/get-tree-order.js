import path from "node:path";
import { metaFileName } from "../config/file.config.js";
import { readFile } from "./readfile.util.js";
import { tryCatch } from "./trycatch.util.js";

export const getTreeOrder = ({ dir }) =>
  tryCatch(async () => {
    const filePath = path.join(dir, metaFileName);
    const content = await readFile({ filePath });
    if (!content.success || !content.data) {
      return [];
    }
    const meta = JSON.parse(content.data);
    return Array.isArray(meta.order) ? meta.order : [];
  });
