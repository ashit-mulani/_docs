import fs from "node:fs/promises";
import { tryCatch } from "./trycatch.util.js";

export const readFile = ({ filePath, encoding = "utf-8" }) =>
  tryCatch(() => fs.readFile(filePath, encoding));
