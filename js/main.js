/* ============================================================
   JSNU Campus Page — Shared Scripts
   - Scroll reveal animations
   - Back-to-top floating button
   ============================================================ */

(function() {
  'use strict';

  /* ========== SCROLL REVEAL ========== */
  var reveals = document.querySelectorAll('.reveal');

  function revealOnScroll() {
    var windowHeight = window.innerHeight;
    var revealPoint = 120;

    reveals.forEach(function(el) {
      var top = el.getBoundingClientRect().top;
      if (top < windowHeight - revealPoint) {
        el.classList.add('visible');
      }
    });
  }

  revealOnScroll();
  window.addEventListener('scroll', revealOnScroll, { passive: true });
  window.addEventListener('resize', revealOnScroll, { passive: true });

  /* ========== BACK-TO-TOP BUTTON ========== */
  var btn = document.createElement('button');
  btn.id = 'backToTopBtn';
  btn.innerHTML = '&#9650;';
  btn.setAttribute('aria-label', '返回顶部');
  btn.title = '返回顶部';
  document.body.appendChild(btn);

  function toggleBackToTop() {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }

  btn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  toggleBackToTop();
})();
