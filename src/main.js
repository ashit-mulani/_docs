import http from "node:http";
import { env } from "./config/env.config.js";
import { rootDir } from "./config/path.config.js";
import { getMarkdownContent } from "./util/get-markdown-content.util.js";
import { serveStatic } from "./util/serve-static.util.js";
import { mdToHtml } from "./util/md-to-html.util.js";
import { htmlPage } from "./page/html.page.js";
import { buildDocsTree } from "./util/build-docs-tree.util.js";
import { buildTopicTree } from "./util/build-topic-tree.util.js";

const server = http.createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url, `http://${req.headers.host}`);
    if (pathname.startsWith("/assets/") || pathname === "/favicon.ico") {
      const staticPath =
        pathname === "/favicon.ico"
          ? "/favicon.ico"
          : pathname.replace("/assets", "");
      const staticResult = await serveStatic({ pathname: staticPath });
      if (!staticResult.success) {
        res.writeHead(404);
        return res.end("File not found");
      }
      res.writeHead(200, {
        "Content-Type": staticResult.data.contentType,
      });
      return res.end(staticResult.data.content);
    }
    const markdownResult = await getMarkdownContent({
      pathName: pathname,
    });
    if (!markdownResult.success) {
      if (markdownResult.error.code == "ENOENT") {
        res.writeHead(404);
        res.end(`Not Fount: ${pathname}`);
        return;
      }
      res.writeHead(400);
      res.end(`${markdownResult?.error?.message}`);
      return;
    }
    const htmlResult = await mdToHtml({
      markdown: markdownResult.data,
    });
    if (!htmlResult.success) {
      res.writeHead(500);
      res.end(`${htmlResult?.error?.message}`);
      return;
    }
    const headers = {
      "Content-Type": "text/html; charset=utf-8",
    };
    const docsTreeResult = await buildDocsTree();
    if (!docsTreeResult.success) {
      res.writeHead(500);
      res.end(`${docsTreeResult?.error?.message}`);
      return;
    }
    const topicTree = buildTopicTree({
      markdown: markdownResult.data,
    });
    const html = await htmlPage({
      article: htmlResult.data,
      docsTree: docsTreeResult?.data,
      topicTree,
    });
    res.writeHead(200, headers);
    res.end(html);
    return;
  } catch (error) {
    console.error(error);

    if (!res.headersSent) {
      res.writeHead(500, {
        "Content-Type": "text/plain; charset=utf-8",
      });
    }

    if (!res.writableEnded) {
      res.end("Internal Server Error");
    }
  }
});

const port = env.port || 8001;

server.listen(port, () => {
  console.log(`server running at http://localhost:${port} from ${rootDir}`);
});
