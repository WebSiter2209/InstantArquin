const catalog = [
  {
    category: "Auto",
    group: "Auto",
    src: "Photos-web/Auto/DSC_0015-1800.jpg",
    smallSrc: "Photos-web/Auto/DSC_0015-800.jpg",
    alt: "Détail de la roue et du phare d’une voiture de sport",
    focus: ""
  },
  {
    category: "Auto",
    group: "Auto",
    src: "Photos-web/Auto/DSC_0005-1800.jpg",
    smallSrc: "Photos-web/Auto/DSC_0005-800.jpg",
    alt: "Gros plan sur le phare et la roue d’une voiture classique",
    focus: ""
  },
  {
    category: "Paysages",
    group: "Paysages",
    src: "Photos-web/Paysages/DSC_0013.-1-1800.jpg",
    smallSrc: "Photos-web/Paysages/DSC_0013.-1-800.jpg",
    alt: "Coucher de soleil sur la côte et la mer",
    focus: ""
  },
  {
    category: "Paysages",
    group: "Paysages",
    src: "Photos-web/Paysages/DSC_0006-1-1800.jpg",
    smallSrc: "Photos-web/Paysages/DSC_0006-1-800.jpg",
    alt: "Falaises et mer sous un ciel bleu",
    showInPreview: true,
    focus: ""
  },
  {
    category: "Paysages",
    group: "Paysages",
    src: "Photos-web/Paysages/DSC_0087-1800.jpg",
    smallSrc: "Photos-web/Paysages/DSC_0087-800.jpg",
    alt: "Paysage classé dans la série paysages",
    focus: ""
  },
  {
    category: "Course à pied",
    group: "Mouvement",
    src: "Photos-web/Mouvement/Course%20%C3%A0%20pied/DSC_0036-1800.jpg",
    smallSrc: "Photos-web/Mouvement/Course%20%C3%A0%20pied/DSC_0036-800.jpg",
    alt: "Coureur en plein effort sur la route",
    focus: ""
  },
  {
    category: "Course à pied",
    group: "Mouvement",
    src: "Photos-web/Mouvement/Course%20%C3%A0%20pied/DSC_0733-1800.jpg",
    smallSrc: "Photos-web/Mouvement/Course%20%C3%A0%20pied/DSC_0733-800.jpg",
    alt: "Athlète en action pendant une épreuve sportive",
  },
  {
    category: "Football",
    group: "Mouvement",
    src: "Photos-web/Mouvement/Football/gardien-1800.jpg",
    smallSrc: "Photos-web/Mouvement/Football/gardien-800.jpg",
    alt: "Gardien de but observant le terrain",
    showInPreview: true,
    focus: "haut"
  },
  {
    category: "Football",
    group: "Mouvement",
    src: "Photos-web/Mouvement/Football/foot-1800.jpg",
    smallSrc: "Photos-web/Mouvement/Football/foot-800.jpg",
    alt: "Joueur de football en action",
    focus: "haut"
  },
  {
    category: "Ping-pong",
    group: "Mouvement",
    src: "Photos-web/Mouvement/Ping-pong/DSC_0029%20(1)-1800.jpg",
    smallSrc: "Photos-web/Mouvement/Ping-pong/DSC_0029%20(1)-800.jpg",
    alt: "Échange intense autour de la table de ping-pong",
    showInPreview: true,
    focus: "haut"
  },
  {
    category: "Ping-pong",
    group: "Mouvement",
    src: "Photos-web/Mouvement/Ping-pong/DSC_0008-1800.jpg",
    smallSrc: "Photos-web/Mouvement/Ping-pong/DSC_0008-800.jpg",
    alt: "Joueur de tennis de table en plein match",
    focus: "haut"
  },
  {
    category: "Ping-pong",
    group: "Mouvement",
    src: "Photos-web/Mouvement/Ping-pong/DSC_0046-1800.jpg",
    smallSrc: "Photos-web/Mouvement/Ping-pong/DSC_0046-800.jpg",
    alt: "Joueur de tennis de table en pleine partie",
    showInPreview: true,
  },
  {
    category: "Ping-pong",
    group: "Mouvement",
    src: "Photos-web/Mouvement/Ping-pong/DSC_0056-1800.jpg",
    smallSrc: "Photos-web/Mouvement/Ping-pong/DSC_0056-800.jpg",
    alt: "Joueur de ping-pong pendant un échange",
  },
  {
    category: "Ping-pong",
    group: "Mouvement",
    src: "Photos-web/Mouvement/Ping-pong/DSC_0067-1800.jpg",
    smallSrc: "Photos-web/Mouvement/Ping-pong/DSC_0067-800.jpg",
    alt: "Joueur de tennis de table à la table",
    focus: "haut"
  }
];
const filters = document.querySelector("#filters");
const gallery = document.querySelector("#gallery-grid");
const previewSection = document.querySelector("#apercu");
const previewTrack = document.querySelector("#preview-track");
const previewViewport = previewTrack.parentElement;
const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
document.querySelector("#year").textContent = new Date().getFullYear();

let activeCategory = "Tout";
let visiblePhotos = [];
let lightboxIndex = 0;
let previewIsVisible = true;
let pageIsScrolling = false;
let previewHovered = false;
let previewReady = false;
let previewOffset = 0;
let previewCycleWidth = 0;
let previewAnimationFrame = 0;
let previewLastFrame = 0;
let scrollTimer;
let lastPreviewWidth = 0;
const focusPositions = { "": "50% 50%", haut: "50% 24%", bas: "50% 76%" };

function updatePreviewPlayback() {
  if (previewReady && previewIsVisible && !pageIsScrolling &&
      !previewHovered && !document.hidden && !reducedMotion.matches) {
    if (!previewAnimationFrame) previewAnimationFrame =
      requestAnimationFrame(previewAnimationStep);
  } else if (previewAnimationFrame) {
    cancelAnimationFrame(previewAnimationFrame);
    previewAnimationFrame = 0;
  }
}

function previewAnimationStep(timestamp) {
  if (!previewReady || !previewIsVisible || pageIsScrolling ||
      previewHovered || document.hidden) {
    previewAnimationFrame = 0;
    previewLastFrame = 0;
    return;
  }

  if (previewLastFrame) {
    previewOffset += Math.min(48, Math.max(12, previewCycleWidth / 60)) *
      Math.min((timestamp - previewLastFrame) / 1000, 0.05);
  }
  previewLastFrame = timestamp;

  if (previewOffset >= previewCycleWidth) {
    previewOffset %= previewCycleWidth;
  }
  previewTrack.style.transform = `translate3d(${-previewOffset}px, 0, 0)`;
  previewAnimationFrame = requestAnimationFrame(previewAnimationStep);
}

function categoriesFromPhotos(photos) {
  return [...new Set(photos.map(photo => photo.category))];
}

function photoCard(photo, className) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.dataset.category = photo.category;
  button.dataset.src = photo.src;

  const image = document.createElement("img");
  image.src = photo.smallSrc;
  image.alt = photo.alt;
  image.loading = "lazy";
  const focus = photo.focus || "";
  if (!Object.prototype.hasOwnProperty.call(focusPositions, focus)) {
    throw new Error(`Cadrage invalide pour la photo « ${photo.src} » : ${focus}`);
  }
  image.style.objectPosition = focusPositions[focus];
  button.append(image);

  return button;
}

function renderFilters() {
  filters.replaceChildren();
  for (const category of ["Tout", ...categoriesFromPhotos(catalog)]) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = category;
    button.setAttribute("aria-pressed", String(category === activeCategory));
    button.addEventListener("click", () => selectCategory(category));
    filters.append(button);
  }
}

function renderGallery() {
  visiblePhotos = catalog.filter(photo =>
    activeCategory === "Tout" || photo.category === activeCategory
  );
  gallery.replaceChildren();

  if (!visiblePhotos.length) {
    const message = document.createElement("p");
    message.className = "empty-message";
    message.textContent = "Aucune photo dans cette catégorie pour le moment.";
    gallery.append(message);
    return;
  }

  visiblePhotos.forEach((photo, index) => {
    const button = photoCard(photo, "gallery-card");
    button.dataset.photoIndex = String(index);
    gallery.append(button);
  });
}

function selectCategory(category) {
  activeCategory = category;
  renderFilters();
  renderGallery();
}

function makePreviewCard(photo, repeated) {
  const button = photoCard(photo, "preview-card");
  button.querySelector("img").loading = "eager";
  const title = document.createElement("span");
  title.textContent = photo.category;
  button.append(title);

  if (repeated) {
    button.setAttribute("aria-hidden", "true");
    button.tabIndex = -1;
  }
  return button;
}

function renderPreviewCarousel() {
  const previewPhotos = catalog.filter(photo => photo.showInPreview === true);
  previewTrack.replaceChildren();
  previewSection.hidden = previewPhotos.length === 0;
  if (!previewPhotos.length) return;

  const group = document.createElement("div");
  group.className = "marquee-group";

  for (const photo of previewPhotos) {
    group.append(makePreviewCard(photo, false));
  }

  previewTrack.append(group);
  const firstCardWidth = group.firstElementChild.getBoundingClientRect().width;
  const fillWidth = previewViewport.clientWidth + firstCardWidth;
  while (group.scrollWidth < fillWidth) {
    for (const photo of previewPhotos) {
      group.append(makePreviewCard(photo, true));
    }
  }

  const copy = group.cloneNode(true);
  copy.setAttribute("aria-hidden", "true");
  copy.querySelectorAll("button").forEach(button => {
    button.tabIndex = -1;
  });

  previewTrack.append(copy);
  previewTrack.style.transform = "translate3d(0, 0, 0)";
  previewOffset = 0;
  previewCycleWidth = group.offsetWidth;
  previewReady = false;
  previewLastFrame = 0;
  if (previewAnimationFrame) {
    cancelAnimationFrame(previewAnimationFrame);
    previewAnimationFrame = 0;
  }

  const uniqueImages = [...new Set(previewPhotos.map(photo => photo.smallSrc))]
    .map(src => new Promise(resolve => {
      const image = new Image();
      image.onload = resolve;
      image.onerror = resolve;
      image.src = src;
    }));

  Promise.all(uniqueImages).then(() => {
    previewReady = true;
    updatePreviewPlayback();
  });
}

function updateLightbox() {
  const photo = visiblePhotos[lightboxIndex];
  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.alt;
}

function openLightbox(index) {
  lightboxIndex = index;
  updateLightbox();
  lightbox.showModal();
}

function moveLightbox(step) {
  lightboxIndex = (lightboxIndex + step + visiblePhotos.length) % visiblePhotos.length;
  updateLightbox();
}

previewTrack.addEventListener("click", event => {
  const card = event.target.closest(".preview-card");
  if (!card) return;
  selectCategory(card.dataset.category);
  document.querySelector("#galerie").scrollIntoView({
    behavior: reducedMotion.matches ? "auto" : "smooth"
  });
});

previewViewport.addEventListener("mouseenter", () => {
  previewHovered = true;
  updatePreviewPlayback();
});
previewViewport.addEventListener("mouseleave", () => {
  previewHovered = false;
  updatePreviewPlayback();
});

gallery.addEventListener("click", event => {
  const card = event.target.closest(".gallery-card");
  if (card) openLightbox(Number(card.dataset.photoIndex));
});

document.querySelector("#lightbox-previous").addEventListener("click", () => moveLightbox(-1));
document.querySelector("#lightbox-next").addEventListener("click", () => moveLightbox(1));
document.querySelector("#lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") moveLightbox(-1);
  if (event.key === "ArrowRight") moveLightbox(1);
});
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) lightbox.close();
});

renderFilters();
renderGallery();
renderPreviewCarousel();
lastPreviewWidth = previewViewport.clientWidth;

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    const width = previewViewport.clientWidth;
    if (width === lastPreviewWidth) return;
    lastPreviewWidth = width;
    renderPreviewCarousel();
    updatePreviewPlayback();
  }, 150);
});

if ("IntersectionObserver" in window) {
  const previewObserver = new IntersectionObserver(([entry]) => {
    previewIsVisible = entry.isIntersecting;
    updatePreviewPlayback();
  });
  previewObserver.observe(previewSection);
}

window.addEventListener("scroll", () => {
  pageIsScrolling = true;
  updatePreviewPlayback();
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    pageIsScrolling = false;
    updatePreviewPlayback();
  }, 160);
}, { passive: true });

document.addEventListener("visibilitychange", updatePreviewPlayback);
