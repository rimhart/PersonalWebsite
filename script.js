const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const projectFilterButtons = Array.from(document.querySelectorAll(".projects-list .project-filter-btn"));
const projectCards = Array.from(document.querySelectorAll(".projects-list .projects-page-card"));
const emptyProjectsMessage = document.getElementById("projects-empty");
const lightbox = document.getElementById("image-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.getElementById("lightbox-close");

const applyProjectFilter = (filterKey = "all") => {
  if (projectCards.length === 0) {
    return;
  }

  let visibleCount = 0;

  projectCards.forEach((card) => {
    const domainTokens = (card.dataset.domain || "").split(/\s+/).filter(Boolean);
    const shouldShow = filterKey === "all" || domainTokens.includes(filterKey);
    card.hidden = !shouldShow;

    if (shouldShow) {
      visibleCount += 1;
    }
  });

  if (emptyProjectsMessage) {
    emptyProjectsMessage.hidden = visibleCount > 0;
  }
};

if (projectFilterButtons.length > 0) {
  projectFilterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter || "all";

      projectFilterButtons.forEach((item) => {
        item.classList.toggle("is-active", item === button);
      });

      applyProjectFilter(selectedFilter);
    });
  });

  applyProjectFilter("all");
}

if (lightbox && lightboxImage && lightboxClose) {
  const openLightbox = (src, alt) => {
    lightboxImage.src = src;
    lightboxImage.alt = alt || "Expanded project image";
    lightbox.hidden = false;
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    lightboxImage.src = "";
  };

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLImageElement)) {
      return;
    }

    if (!target.closest(".project-media-grid")) {
      return;
    }

    openLightbox(target.currentSrc || target.src, target.alt);
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) {
      closeLightbox();
    }
  });
}
