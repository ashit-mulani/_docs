import fs from "node:fs/promises";
import path from "node:path";
import { tryCatch } from "./trycatch.util.js";
import { docsDir } from "../config/path.config.js";
import { getTreeOrder } from "./get-tree-order.js";
import { formatDocsTreeTitle } from "./format-docs-tree-title.js";

export const buildDocsTree = (currentDir = docsDir) =>
  tryCatch(async function () {
    async function buildTree(dir) {
      const { data: order } = await getTreeOrder({
        dir,
      });
      const entries = await fs.readdir(dir, {
        withFileTypes: true,
      });
      if (order && order.length) {
        entries.sort((a, b) => {
          const getOrderIndex = (name) => {
            const nameWithoutExtension = path.basename(
              name,
              path.extname(name),
            );
            const index = order.findIndex(
              (item) =>
                item.toLowerCase() === name.toLowerCase() ||
                item.toLowerCase() === nameWithoutExtension.toLowerCase(),
            );
            return index;
          };
          const indexA = getOrderIndex(a.name);
          const indexB = getOrderIndex(b.name);
          if (indexA !== -1 && indexB !== -1) {
            return indexA - indexB;
          }
          if (indexA !== -1) return -1;
          if (indexB !== -1) return 1;
          return a.name.localeCompare(b.name);
        });
      }
      const tree = [];
      for (const entry of entries) {
        if (entry.name.startsWith("_")) {
          continue;
        }
        const fullPath = path.join(dir, entry.name);
        const node = {
          title: formatDocsTreeTitle({
            filename: entry.name,
          }),
          path: `/${path
            .relative(docsDir, fullPath)
            .replaceAll(path.sep, "/")
            .replace(/\.[^.]+$/, "")}`,
        };
        if (entry.isDirectory()) {
          node.children = await buildTree(fullPath);
        }
        tree.push(node);
      }
      return tree;
    }
    return await buildTree(currentDir);
  });
