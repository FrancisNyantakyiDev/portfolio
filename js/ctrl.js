// IMAGE VIEWER
const developerImage = document.getElementById("developer-image");
const imageViewer = document.getElementById("image-viewer");

developerImage.addEventListener("click", (e) => {
  e.stopPropagation();

  imageViewer?.classList.replace("image-viewer", "image-viewer-full");
});

document.body?.addEventListener("click", () => {
  imageViewer?.classList.replace("image-viewer-full", "image-viewer");
});

// CURRENT YEAR
document.getElementById("current-year").textContent = new Date().getFullYear();
