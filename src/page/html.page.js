import { menuHtml } from "../util/menu-html.util.js";

export const htmlPage = ({ article, docsTree, topicTree }) => `
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Test Docs | Fluoce</title>
    <link rel="stylesheet" href="/assets/index.css" />
    <link rel="icon" href="/assets/favicon.ico" />
    <script src="/assets/index.js"></script>
  </head>
  <body>
    <div class="menuButton">
      <button class="docsTreeButton">Menu</button>
      <div class="logo">
        <a href="/">
          <img class="logoImg" src="/assets/favicon.ico" />
        </a>
        <h1 class="logoText">Docs</h1>
      </div>
      <button class="topicTreeButton">On Page</button>
    </div>
    <main class="layout">
      <aside class="sidebar docsTree">${menuHtml({ tree: docsTree })}</aside>
      <article class="article">${article}</article>
      <aside class="sidebar topicTree">${menuHtml({ tree: topicTree })}</aside>
    </main>
  </body>
</html>

`;
