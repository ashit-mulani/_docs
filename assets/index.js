document.addEventListener("DOMContentLoaded", () => {
  const docsTree = document.querySelector(".docsTree");
  const topicTree = document.querySelector(".topicTree");
  const docsTreeButton = document.querySelector(".docsTreeButton");
  const topicTreeButton = document.querySelector(".topicTreeButton");
  function handleResize() {
    const width = window.innerWidth;
    if (width < 1140) {
      topicTree.hidden = true;
      topicTreeButton.hidden = false;
    } else {
      topicTree.hidden = false;
      topicTreeButton.hidden = true;
      topicTree.classList.remove("show");
    }
    if (width < 860) {
      docsTree.hidden = true;
      docsTreeButton.hidden = false;
    } else {
      docsTree.hidden = false;
      docsTreeButton.hidden = true;
      docsTree.classList.remove("show");
    }
  }
  function toggleTree(name) {
    const tree = document.querySelector("." + name);
    tree.classList.toggle("show");
  }
  docsTreeButton.addEventListener("click", () => {
    toggleTree("docsTree");
  });
  topicTreeButton.addEventListener("click", () => {
    toggleTree("topicTree");
  });
  document.addEventListener("click", (event) => {
    if (
      !docsTree.contains(event.target) &&
      !docsTreeButton.contains(event.target)
    ) {
      docsTree.classList.remove("show");
    }
    if (
      !topicTree.contains(event.target) &&
      !topicTreeButton.contains(event.target)
    ) {
      topicTree.classList.remove("show");
    }
  });
  handleResize();
  window.addEventListener("resize", handleResize);
});
