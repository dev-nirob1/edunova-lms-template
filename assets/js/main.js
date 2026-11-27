/* EduNova - minimal JS.
   Menu, tabs, accordions, dropdowns, modals and password toggles are all Preline (data-hs-* attributes).
   This file only starts AOS + Swiper and adds an image fallback. */

// Never show a broken image: swap in a soft gradient if a photo fails to load
document.addEventListener('error', function (e) {
  var t = e.target;
  if (t && t.tagName === 'IMG' && !t.dataset.fallback) {
    t.dataset.fallback = '1';
    t.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#c7d2fe"/><stop offset="1" stop-color="#fde68a"/></linearGradient></defs>' +
      '<rect width="100%" height="100%" fill="url(#g)"/></svg>');
  }
}, true);

document.addEventListener('DOMContentLoaded', function () {
  if (window.AOS) AOS.init({ duration: 800, once: true, offset: 60, easing: 'ease-out-cubic' });

  if (document.querySelector('.courses-swiper')) {
    new Swiper('.courses-swiper', {
      slidesPerView: 1.1, spaceBetween: 24, grabCursor: true,
      navigation: { nextEl: '.courses-next', prevEl: '.courses-prev' },
      breakpoints: { 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } },
    });
  }
  if (document.querySelector('.testimonials-swiper')) {
    new Swiper('.testimonials-swiper', {
      slidesPerView: 1, spaceBetween: 24, loop: true, grabCursor: true,
      autoplay: { delay: 4500, disableOnInteraction: false },
      pagination: { el: '.testimonials-pagination', clickable: true },
      breakpoints: { 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } },
    });
  }
});
