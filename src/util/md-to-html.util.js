import { md } from "../lib/md.lib.js";
import { tryCatch } from "./trycatch.util.js";

export const mdToHtml = ({ markdown }) =>
  tryCatch(async () => {
    return md.render(markdown);
  });
