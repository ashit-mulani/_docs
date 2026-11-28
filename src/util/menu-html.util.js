export const menuHtml = ({ tree }) => {
  const renderTree = (items) => {
    if (!items || items.length === 0) return "";
    return `
        <ul>
          ${items
            .map(
              (item) => `
            <li>
              <a href="${item.path}">${item.title}</a>
              ${item.children ? renderTree(item.children) : ""}
            </li>
          `,
            )
            .join("")}
        </ul>
      `;
  };

  return `<nav>${renderTree(tree)}</nav>`;
};
