const eventPhotos = [
  "DSC_0003",
  "DSC_0021",
  "DSC_0022",
  "DSC_0031",
  "DSC_0038",
  "DSC_0045",
  "DSC_0046",
  "DSC_0047",
  "DSC_0048",
  "DSC_0051",
  "DSC_0056",
  "DSC_0057",
  "DSC_0059",
  "DSC_0060",
  "DSC_0061",
  "DSC_0064",
  "DSC_0066",
  "DSC_0067"
].map(name => ({
  src: `events-web/${name}-1800.jpg`,
  smallSrc: `events-web/${name}-800.jpg`,
  alt: `Entrainement APP — ${name}`
}));

const gallery = document.querySelector("#event-gallery");
const lightbox = document.querySelector("#event-lightbox");
const lightboxImage = lightbox.querySelector("img");
let lightboxIndex = 0;

eventPhotos.forEach((photo, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "event-gallery-card";
  button.dataset.photoIndex = String(index);

  const image = document.createElement("img");
  image.src = photo.smallSrc;
  image.alt = photo.alt;
  image.loading = "lazy";
  button.append(image);
  gallery.append(button);
});

function updateLightbox() {
  lightboxImage.src = eventPhotos[lightboxIndex].src;
  lightboxImage.alt = eventPhotos[lightboxIndex].alt;
}

gallery.addEventListener("click", event => {
  const card = event.target.closest(".event-gallery-card");
  if (!card) return;
  lightboxIndex = Number(card.dataset.photoIndex);
  updateLightbox();
  lightbox.showModal();
});

function moveLightbox(step) {
  lightboxIndex = (lightboxIndex + step + eventPhotos.length) % eventPhotos.length;
  updateLightbox();
}

document.querySelector("#event-lightbox-previous").addEventListener("click", () => moveLightbox(-1));
document.querySelector("#event-lightbox-next").addEventListener("click", () => moveLightbox(1));
document.querySelector("#event-lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") moveLightbox(-1);
  if (event.key === "ArrowRight") moveLightbox(1);
});
