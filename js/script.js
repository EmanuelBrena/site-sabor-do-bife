// Menu mobile: abre e fecha a navegação em telas pequenas.
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
    });
  });
}

// Links que levam ao início: rolagem suave explícita.
document.querySelectorAll('a[href="#inicio"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", "#inicio");
  });
});

// Carrossel da galeria: aceita imagens e vídeos como slides.

// Carrossel da galeria: exibe uma imagem por vez.
const galleryTrack = document.querySelector(".gallery-track");
const galleryPrev = document.querySelector(".gallery-prev");
const galleryNext = document.querySelector(".gallery-next");

const gallerySlides = galleryTrack
  ? Array.from(galleryTrack.querySelectorAll(".gallery-slide"))
  : [];

let galleryIndex = 0;

function updateGallery() {
  if (!galleryTrack || !gallerySlides.length) return;

  const maxIndex = gallerySlides.length - 1;

  // Move a galeria para a imagem selecionada.
  galleryTrack.style.transform = `translateX(-${galleryIndex * 100}%)`;

  // Controla os botões.
  if (galleryPrev) {
    galleryPrev.disabled = galleryIndex === 0;
  }

  if (galleryNext) {
    galleryNext.disabled = galleryIndex === maxIndex;
  }
}

if (galleryTrack && gallerySlides.length) {
  galleryPrev?.addEventListener("click", () => {
    galleryIndex = Math.max(0, galleryIndex - 1);
    updateGallery();
  });

  galleryNext?.addEventListener("click", () => {
    galleryIndex = Math.min(gallerySlides.length - 1, galleryIndex + 1);
    updateGallery();
  });

  updateGallery();
}

