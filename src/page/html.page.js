import { indexHtmlFile } from "../config/path.config.js";
import { menuHtml } from "../util/menu-html.util.js";
import { readFile } from "../util/readfile.util.js";

export const htmlPage = async ({ article, docsTree, topicTree }) => {
  const htmlContent = await readFile({
    filePath: indexHtmlFile,
  });
  const docsTreeHtml = await menuHtml({ tree: docsTree });
  const topicTreeHtml = await menuHtml({ tree: topicTree });
  if (!htmlContent.success) {
    throw new Error(
      htmlContent?.error?.message || "Failed to build index html",
    );
  }
  const html = htmlContent.data
    .replace("{{ docsTreeHtml }}", docsTreeHtml)
    .replace("{{article}}", article)
    .replace("{{ topicTreeHtml }}", topicTreeHtml);

  return html;
};
