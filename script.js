const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = Array.from(document.querySelectorAll("[data-nav-link]"));
const sections = Array.from(document.querySelectorAll("main section[id]"));
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxCaption = document.querySelector(".lightbox-caption");
const triggerButtons = Array.from(document.querySelectorAll("[data-lightbox-trigger]"));
const closeButtons = document.querySelectorAll("[data-lightbox-close]");
const prevButton = document.querySelector("[data-lightbox-prev]");
const nextButton = document.querySelector("[data-lightbox-next]");
const fadeImages = Array.from(document.querySelectorAll("[data-fade-image]"));

let currentIndex = 0;
let lastFocusedTrigger = null;
let touchStartX = 0;
let touchEndX = 0;

const lightboxItems = [];
const lightboxIndexMap = new Map();

triggerButtons.forEach((button) => {
  const image = button.dataset.image;

  if (lightboxIndexMap.has(image)) {
    return;
  }

  lightboxIndexMap.set(image, lightboxItems.length);
  lightboxItems.push({
    image,
    alt: button.dataset.alt,
    caption: button.dataset.caption || ""
  });
});

const openMenu = () => {
  navToggle.setAttribute("aria-expanded", "true");
  navMenu.classList.add("is-open");
};

const closeMenu = () => {
  navToggle.setAttribute("aria-expanded", "false");
  navMenu.classList.remove("is-open");
};

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    if (expanded) {
      closeMenu();
      return;
    }

    openMenu();
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 760) {
      closeMenu();
    }
  });
});

document.addEventListener("click", (event) => {
  if (!navMenu || !navToggle || window.innerWidth > 760) {
    return;
  }

  const clickedInsideNav = navMenu.contains(event.target) || navToggle.contains(event.target);
  if (!clickedInsideNav) {
    closeMenu();
  }
});

const setActiveNavLink = (id) => {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("is-active", isActive);
  });
};

const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visibleEntry = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (visibleEntry) {
      setActiveNavLink(visibleEntry.target.id);
    }
  },
  {
    rootMargin: "-35% 0px -45% 0px",
    threshold: [0.2, 0.4, 0.7]
  }
);

sections.forEach((section) => sectionObserver.observe(section));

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
  lightboxCaption.textContent = item.caption;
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

triggerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const index = lightboxIndexMap.get(button.dataset.image) ?? 0;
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

if (sections.length > 0) {
  setActiveNavLink(sections[0].id);
}
