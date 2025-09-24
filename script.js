// script.js

// toggle for hamburger menu (kept global because HTML uses onclick="toggleMenu()")
function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  if (!menu || !icon) return;
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}

// Initialize Swiper after DOM loads (and after Swiper library is available)
document.addEventListener('DOMContentLoaded', function () {
  // Guard: ensure Swiper is loaded
  if (typeof Swiper === 'undefined') {
    console.error('Swiper is not loaded. Make sure the Swiper script tag appears before script.js');
    return;
  }

  const swiper = new Swiper(".mySwiper", {
    loop: true,
    spaceBetween: 30,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    // autoplay: { delay: 6000, disableOnInteraction: false }, // optional
  });
});
