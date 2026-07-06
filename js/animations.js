/* ==========================================================================
   FREITAS MARKETING LOCAL — ANIMATIONS.JS
   Scroll reveal (IntersectionObserver), parallax leve e ripple nos botões.
   ========================================================================== */

'use strict';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ==========================================================================
   1. SCROLL REVEAL (fade + slide ao entrar na viewport)
   ========================================================================== */
(function initScrollReveal() {
  if (prefersReducedMotion) return;

  // Grupos de elementos que devem "revelar" com um leve efeito em cascata
  const groups = [
    { selector: '.section-heading', stagger: 0 },
    { selector: '.about__visual', stagger: 0 },
    { selector: '.about__content', stagger: 0 },
    { selector: '.benefit-card', stagger: 90 },
    { selector: '.service-card', stagger: 80 },
    { selector: '.portfolio-card', stagger: 80 },
    { selector: '.timeline__step', stagger: 100 },
    { selector: '.differentials__item', stagger: 50 },
    { selector: '.pricing-card', stagger: 100 },
    { selector: '.accordion__item', stagger: 60 },
    { selector: '.strip__item', stagger: 60 }
  ];

  groups.forEach(function (group) {
    document.querySelectorAll(group.selector).forEach(function (el, index) {
      el.classList.add('reveal');
      el.style.setProperty('--reveal-delay', (index % 6) * group.stagger + 'ms');
    });
  });

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(function (el) {
    observer.observe(el);
  });
})();

/* ==========================================================================
   2. PARALLAX LEVE NA COMPOSIÇÃO DA HERO
   Move notebook, celular e cards flutuantes em velocidades diferentes
   conforme o scroll, criando profundidade sem exagero.
   ========================================================================== */
(function initHeroParallax() {
  if (prefersReducedMotion) return;

  const heroVisual = document.querySelector('.hero__visual');
  if (!heroVisual) return;

  const notebook = heroVisual.querySelector('.hero__notebook');
  const phone = heroVisual.querySelector('.hero__phone');
  const floatCards = heroVisual.querySelectorAll('.float-card');

  let ticking = false;

  function applyParallax() {
    const scrollY = window.scrollY;
    // Limita o efeito à altura aproximada da Hero para não afetar o resto da página
    if (scrollY > 900) {
      ticking = false;
      return;
    }

    if (notebook) notebook.style.transform = 'translateY(' + scrollY * 0.06 + 'px)';
    if (phone) phone.style.transform = 'translateY(' + scrollY * -0.04 + 'px)';

    floatCards.forEach(function (card, index) {
      const factor = index % 2 === 0 ? 0.09 : -0.07;
      card.style.transform = 'translateY(' + scrollY * factor + 'px)';
    });

    ticking = false;
  }

  window.addEventListener(
    'scroll',
    function () {
      if (!ticking) {
        window.requestAnimationFrame(applyParallax);
        ticking = true;
      }
    },
    { passive: true }
  );
})();

/* ==========================================================================
   3. MICRO INTERAÇÃO: EFEITO RIPPLE NOS BOTÕES
   ========================================================================== */
(function initButtonRipple() {
  if (prefersReducedMotion) return;

  document.querySelectorAll('.btn').forEach(function (btn) {
    btn.addEventListener('click', function (event) {
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');

      ripple.className = 'btn__ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = event.clientX - rect.left - size / 2 + 'px';
      ripple.style.top = event.clientY - rect.top - size / 2 + 'px';

      btn.appendChild(ripple);

      window.setTimeout(function () {
        ripple.remove();
      }, 650);
    });
  });
})();
