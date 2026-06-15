const sections = {
  rfImages: [
    "分支_01.jpg",
    "分支_02.jpg",
    "分支_03.jpg",
    "分支_04.jpg",
    "分支_05.jpg",
  ],
  btImages: [
    "12bt_01.jpg",
  ],
  lfImages: [
    "分支_06.jpg",
    "分支_07.jpg",
    "分支_08.jpg",
  ],
  laozuImages: [
    "姥组事务_01.jpg",
  ],
};

const panels = document.querySelectorAll("[data-view-panel]");
const viewButtons = document.querySelectorAll("[data-view]");

function renderImages(containerId, imageFiles) {
  const container = document.getElementById(containerId);
  container.innerHTML = imageFiles
    .map((file, index) => `<img src="${file}" alt="图片 ${index + 1}" loading="lazy">`)
    .join("");
}

function showView(viewName) {
  panels.forEach((panel) => {
    panel.classList.toggle("is-visible", panel.dataset.viewPanel === viewName);
  });

  viewButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === viewName);
  });

  window.location.hash = viewName === "home" ? "home" : viewName;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

Object.entries(sections).forEach(([containerId, imageFiles]) => {
  renderImages(containerId, imageFiles);
});

viewButtons.forEach((button) => {
  button.addEventListener("click", () => showView(button.dataset.view));
});

showView(window.location.hash.replace("#", "") || "home");
