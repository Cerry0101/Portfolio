const viewer = document.querySelector(".art-viewer");
const preview = viewer.querySelector("img");
const caption = viewer.querySelector("#art-caption");

if (typeof viewer.showModal === "function") {
  for (const link of document.querySelectorAll(".art-file a")) {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      const artwork = link.querySelector("img");
      preview.src = link.href;
      preview.alt = artwork.alt;
      caption.textContent = artwork.alt;
      viewer.showModal();
    });
  }

  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
}
