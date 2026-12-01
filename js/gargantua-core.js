// GARGANTUA · plain-script page chrome.
// Kept free of ES modules so navigation, clock, reveals and the HUD toggle
// still work when WebGL or module/import-map support is unavailable.
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  }

  function setupClock() {
    var els = document.querySelectorAll('[data-clock]');
    if (!els.length) return;
    var t0 = performance.now();
    function tick() {
      var s = Math.floor((performance.now() - t0) / 1000) % 86400;
      var text = [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60]
        .map(function (n) { return String(n).padStart(2, '0'); }).join(':');
      els.forEach(function (el) { el.textContent = text; });
    }
    tick();
    setInterval(tick, 1000);
  }

  function setupMenu() {
    var toggle = document.querySelector('[data-menu-toggle]');
    var panel = document.querySelector('[data-menu]');
    if (!toggle || !panel) return;

    function setOpen(open) {
      document.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      panel.setAttribute('aria-hidden', String(!open));
    }

    toggle.addEventListener('click', function () {
      setOpen(!document.body.classList.contains('menu-open'));
    });
    panel.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('menu-open')) setOpen(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1100) setOpen(false);
    });
  }

  function setupReveals() {
    var items = document.querySelectorAll('.g-reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  function setupHudToggle() {
    var btn = document.querySelector('[data-hud-toggle]');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var off = document.body.classList.toggle('hud-off');
      btn.setAttribute('aria-pressed', String(!off));
      var label = btn.querySelector('[data-hud-label]');
      if (label) label.textContent = off ? 'HUD OFF' : 'HUD ON';
    });
  }

  function setupNavScroll() {
    var nav = document.querySelector('.g-nav');
    if (!nav) return;
    var ticking = false;
    function update() {
      nav.classList.toggle('is-scrolled', window.scrollY > 36);
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  function setupNavDetails() {
    var drops = Array.prototype.slice.call(document.querySelectorAll('details.g-drop'));
    if (!drops.length) return;
    document.addEventListener('pointerdown', function (e) {
      drops.forEach(function (d) {
        if (d.open && !d.contains(e.target)) d.open = false;
      });
    });
  }

  ready(function () {
    setupClock();
    setupMenu();
    setupReveals();
    setupHudToggle();
    setupNavScroll();
    setupNavDetails();
  });
})();
