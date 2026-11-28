import { md } from "../lib/md.lib.js";

export const buildTopicTree = ({ markdown }) => {
  const tokens = md.parse(markdown, {});
  const tree = [];
  const stack = [];
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (token.type !== "heading_open") continue;
    const inline = tokens[i + 1];
    const level = Number(token.tag.slice(1));
    const node = {
      title: inline.content,
      path: `#${token.attrGet("id")}`,
    };
    while (stack.length && stack.at(-1).level >= level) {
      stack.pop();
    }
    if (stack.length) {
      stack.at(-1).node.children ??= [];
      stack.at(-1).node.children.push(node);
    } else {
      tree.push(node);
    }
    stack.push({ level, node });
  }
  return tree;
};
