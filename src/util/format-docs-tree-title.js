import path from "node:path";
import { allowFormatDocsTreeTitle } from "../config/file.config.js";

export function formatDocsTreeTitle({ filename }) {
  if (allowFormatDocsTreeTitle) {
    return path
      .basename(filename, path.extname(filename))
      .replace(/[-_.]+/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  } else {
    return path.basename(filename, path.extname(filename));
  }
}
