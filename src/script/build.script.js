// import fs from "node:fs/promises";
// import { tryCatch } from "../util/trycatch.util.js";
// import { distDir, rootDir } from "../config/path.config.js";
// import { distIgnoreFilter } from "../util/distignore-filter.util.js";
// import { distIncludeCopy } from "../util/distinclude-copy.util.js";

// const buildScript = () =>
//   tryCatch(async function () {
//     await fs.rm(distDir, {
//       recursive: true,
//       force: true,
//     });
//     //TODO: create pure build
//     const filter = await distIgnoreFilter();
//     await fs.cp(rootDir, distDir, {
//       recursive: true,
//       filter,
//     });
//     await distIncludeCopy();
//     return {
//       distDir,
//       rootDir,
//     };
//   });

// buildScript()
//   .then((result) => console.log("Build result:", result))
//   .finally(() => console.log("Build script run finished"));

import fs from "node:fs/promises";
import path from "node:path";
import { docsDir, distDir } from "../config/path.config.js";
import { tryCatch } from "../util/trycatch.util.js";
import { mdToHtml } from "../util/md-to-html.util.js";
import { buildDocsTree } from "../util/build-docs-tree.util.js";
import { buildTopicTree } from "../util/build-topic-tree.util.js";
import { htmlPage } from "../page/html.page.js";
import { distIncludeCopy } from "../util/distinclude-copy.util.js";

export const buildPages = () =>
  tryCatch(async () => {
    const docsTreeResult = await buildDocsTree();
    if (!docsTreeResult.success) {
      throw new Error(docsTreeResult.error.message);
    }
    await fs.rm(distDir, { recursive: true, force: true });
    await fs.mkdir(distDir, { recursive: true });
    async function buildTree(dir) {
      const entries = await fs.readdir(dir, {
        withFileTypes: true,
      });
      for (const entry of entries) {
        if (entry.name.startsWith("_") && entry.name !== "_index.md") {
          continue;
        }
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          await buildTree(fullPath);
          continue;
        }
        if (!entry.isFile() || !entry.name.endsWith(".md")) {
          continue;
        }
        const markdown = await fs.readFile(fullPath, "utf-8");
        const htmlResult = await mdToHtml({ markdown });
        if (!htmlResult.success) {
          throw new Error(htmlResult.error.message);
        }
        const topicTree = buildTopicTree({ markdown });
        const page = await htmlPage({
          article: htmlResult.data,
          docsTree: docsTreeResult.data,
          topicTree,
        });
        const relativePath = path.relative(docsDir, fullPath);
        const parsedPath = path.parse(relativePath);
        const outputDir =
          parsedPath.name === "_index"
            ? parsedPath.dir
            : path.join(parsedPath.dir, parsedPath.name);
        const outputPath = path.join(distDir, outputDir, "index.html");
        await fs.mkdir(path.dirname(outputPath), {
          recursive: true,
        });
        await fs.writeFile(outputPath, page, "utf-8");
        console.log(`Built: ${relativePath}`);
      }
    }
    await buildTree(docsDir);
    await distIncludeCopy();
    return { distDir };
  });

await buildPages().then((data) => console.log("Build Data", data));
