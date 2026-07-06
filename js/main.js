/* ==========================================================================
   FREITAS MARKETING LOCAL — MAIN.JS
   Interações principais: header sticky, menu mobile, accordion, ano do footer
   ========================================================================== */

'use strict';

/* ==========================================================================
   1. HEADER STICKY (fundo, blur e sombra ao rolar)
   ========================================================================== */
(function initStickyHeader() {
  const header = document.getElementById('header');
  if (!header) return;

  const SCROLL_THRESHOLD = 24;

  function updateHeaderState() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  // Estado inicial (caso a página carregue já rolada)
  updateHeaderState();

  window.addEventListener('scroll', updateHeaderState, { passive: true });
})();

/* ==========================================================================
   2. MENU MOBILE (hambúrguer)
   ========================================================================== */
(function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!hamburger || !mobileMenu) return;

  function openMenu() {
    mobileMenu.classList.add('is-open');
    hamburger.classList.add('is-active');
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', 'Fechar menu');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileMenu.classList.remove('is-open');
    hamburger.classList.remove('is-active');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Abrir menu');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    const isOpen = mobileMenu.classList.contains('is-open');
    isOpen ? closeMenu() : openMenu();
  }

  hamburger.addEventListener('click', toggleMenu);

  // Fecha o menu ao clicar em qualquer link interno
  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Fecha o menu com a tecla Esc
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      closeMenu();
      hamburger.focus();
    }
  });
})();

/* ==========================================================================
   3. ACCORDION DO FAQ
   ========================================================================== */
(function initAccordion() {
  const triggers = document.querySelectorAll('.accordion__trigger');
  if (!triggers.length) return;

  triggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const item = trigger.closest('.accordion__item');
      const panel = document.getElementById(trigger.getAttribute('aria-controls'));
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      // Fecha os outros itens (comportamento de accordion único)
      triggers.forEach(function (otherTrigger) {
        if (otherTrigger !== trigger) {
          otherTrigger.setAttribute('aria-expanded', 'false');
          otherTrigger.closest('.accordion__item').classList.remove('is-open');
          const otherPanel = document.getElementById(otherTrigger.getAttribute('aria-controls'));
          if (otherPanel) otherPanel.style.maxHeight = null;
        }
      });

      // Alterna o item clicado
      trigger.setAttribute('aria-expanded', String(!isOpen));
      item.classList.toggle('is-open', !isOpen);
      panel.style.maxHeight = isOpen ? null : panel.scrollHeight + 'px';
    });
  });
})();

/* ==========================================================================
   4. SCROLL SUAVE COM OFFSET DO HEADER (links âncora)
   ========================================================================== */
(function initSmoothAnchorScroll() {
  const links = document.querySelectorAll('a[href^="#"]:not([href="#"])');

  links.forEach(function (link) {
    link.addEventListener('click', function (event) {
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // Move o foco para o alvo, mantendo a navegação acessível por teclado
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });
})();

/* ==========================================================================
   5. ANO DINÂMICO NO RODAPÉ
   ========================================================================== */
(function initFooterYear() {
  const yearEl = document.getElementById('year');
  if (!yearEl) return;
  yearEl.textContent = new Date().getFullYear();
})();

/* ==========================================================================
   6. BOTÕES "VER DEMONSTRAÇÃO" DO PORTFÓLIO
   Redirecionam para o WhatsApp já contextualizados com o nicho escolhido
   ========================================================================== */
(function initPortfolioDemoButtons() {
  const WHATSAPP_NUMBER = '5551999010447';
  const cards = document.querySelectorAll('.portfolio-card');
  if (!cards.length) return;

  cards.forEach(function (card) {
    const button = card.querySelector('button');
    const nicheName = card.querySelector('h3');
    if (!button || !nicheName) return;

    button.addEventListener('click', function () {
      const message = encodeURIComponent(
        'Olá! Vi o exemplo de ' + nicheName.textContent + ' e quero saber mais sobre uma Landing Page assim.'
      );
      window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + message, '_blank', 'noopener,noreferrer');
    });
  });
})();
