// Lets visitors click an image to enlarge it. You don't need to edit this file.

const viewer = document.getElementById("viewer");
const viewerImage = document.getElementById("viewer-image");
const viewerTitle = document.getElementById("viewer-title");

document.querySelectorAll(".thumb").forEach((button) => {
  const image = button.querySelector("img");

  // If the image file can't be found, say which file is expected
  function showMissing() {
    button.classList.add("missing");
    button.disabled = true;
    button.append("Add your image at " + image.getAttribute("src"));
  }

  if (image.complete && image.naturalWidth === 0) {
    showMissing();
  } else {
    image.addEventListener("error", showMissing, { once: true });
  }

  button.addEventListener("click", () => {
    viewerImage.src = image.src;
    viewerImage.alt = image.alt;
    viewerTitle.textContent = button.closest("article").querySelector("h3").textContent;
    viewer.showModal();
  });
});

document.getElementById("close").addEventListener("click", () => viewer.close());

// Clicking the dark area outside the picture also closes it (so does the Esc key)
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close();
});
