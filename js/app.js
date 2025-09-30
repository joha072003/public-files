document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("surpriseBtn");
  const surprise = document.getElementById("surprise");

  // Mostrar/ocultar sorpresa
  btn.addEventListener("click", () => {
    surprise.classList.toggle("hidden");
    if (!surprise.classList.contains("hidden")) {
      btn.textContent = "🎁 Ocultar 🎁";
    } else {
      btn.textContent = "🎁 Apreta aquí 🎁";
    }
  });

  // Carrusel
const slides = document.querySelectorAll(".slide");
let currentIndex = 0;
let autoSlide;

const showSlide = (index) => {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) slide.classList.add("active");
  });
};

// Avanzar automático cada 5s
const startAutoSlide = () => {
  autoSlide = setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }, 3000);
};

// Reiniciar cuando se use un botón
const resetAutoSlide = () => {
  clearInterval(autoSlide);
  startAutoSlide();
};

document.querySelector(".next").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
  resetAutoSlide();
});

document.querySelector(".prev").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(currentIndex);
  resetAutoSlide();
});

showSlide(currentIndex);
startAutoSlide();

});
