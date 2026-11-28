import MarkdownIt from "markdown-it";
import anchor from "markdown-it-anchor";

export const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
}).use(anchor);
