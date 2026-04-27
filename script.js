const lightbox = document.getElementById("lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const triggerButtons = Array.from(document.querySelectorAll("[data-lightbox-trigger]"));
const closeButtons = document.querySelectorAll("[data-lightbox-close]");
const prevButton = document.querySelector("[data-lightbox-prev]");
const nextButton = document.querySelector("[data-lightbox-next]");
const fadeImages = Array.from(document.querySelectorAll("[data-fade-image]"));

let currentIndex = 0;
let lastFocusedTrigger = null;
let touchStartX = 0;
let touchEndX = 0;

const lightboxItems = triggerButtons.map((button) => ({
  image: button.dataset.image,
  alt: button.dataset.alt || "Photo"
}));

const revealImage = (image) => {
  if (image.complete) {
    image.classList.add("is-visible");
    return;
  }

  image.addEventListener(
    "load",
    () => {
      image.classList.add("is-visible");
    },
    { once: true }
  );
};

fadeImages.forEach(revealImage);

const updateLightbox = (index) => {
  const item = lightboxItems[index];
  if (!item) {
    return;
  }

  currentIndex = index;
  lightboxImage.src = item.image;
  lightboxImage.alt = item.alt;
};

const openLightbox = (index, trigger) => {
  lastFocusedTrigger = trigger;
  updateLightbox(index);
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.querySelector(".lightbox-close").focus();
};

const closeLightbox = () => {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
  lightboxImage.alt = "";
  document.body.style.overflow = "";

  if (lastFocusedTrigger) {
    lastFocusedTrigger.focus();
  }
};

const showNext = () => {
  const nextIndex = (currentIndex + 1) % lightboxItems.length;
  updateLightbox(nextIndex);
};

const showPrevious = () => {
  const previousIndex = (currentIndex - 1 + lightboxItems.length) % lightboxItems.length;
  updateLightbox(previousIndex);
};

triggerButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    openLightbox(index, button);
  });
});

closeButtons.forEach((button) => {
  button.addEventListener("click", closeLightbox);
});

prevButton.addEventListener("click", showPrevious);
nextButton.addEventListener("click", showNext);

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("is-open")) {
    return;
  }

  if (event.key === "Escape") {
    closeLightbox();
  }

  if (event.key === "ArrowRight") {
    showNext();
  }

  if (event.key === "ArrowLeft") {
    showPrevious();
  }
});

lightbox.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].screenX;
});

lightbox.addEventListener("touchend", (event) => {
  touchEndX = event.changedTouches[0].screenX;
  const swipeDistance = touchEndX - touchStartX;

  if (Math.abs(swipeDistance) < 40) {
    return;
  }

  if (swipeDistance < 0) {
    showNext();
    return;
  }

  showPrevious();
});
