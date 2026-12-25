// Homepage scroll choreography: hero parallax, depth HUD, nav condensation
// and a subtle FOV pull on the black-hole scene. Plain script on purpose.
(function () {
  'use strict';

  function init() {
    var hero = document.getElementById('g-hero');
    if (!hero) return;

    var progress = document.querySelector('.g-progress');
    var progressLabel = document.querySelector('[data-progress-label]');
    var progressPct = document.querySelector('[data-progress-pct]');
    var sections = Array.prototype.slice.call(document.querySelectorAll('[data-section-label]'));
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var heroH = hero.offsetHeight || window.innerHeight;
    var docH = document.documentElement.scrollHeight;
    var ticking = false;
    var lastY = window.scrollY;
    var scrollTimer = 0;
    var lastHeroP = -1;
    var lastDepth = -1;
    var lastPct = '';

    function measure() {
      heroH = hero.offsetHeight || window.innerHeight;
      docH = document.documentElement.scrollHeight;
    }

    function currentLabel(anchor) {
      var current = sections.length ? sections[0] : null;
      sections.forEach(function (section) {
        if (section.offsetTop <= anchor) current = section;
      });
      return current ? current.getAttribute('data-section-label') : '';
    }

    function update() {
      ticking = false;
      var y = window.scrollY;

      // Hero content drifts up and dissolves while the hole stays in place.
      // Delay the fade slightly and finish it as the hero scrolls away.
      var heroP = Math.min(1, Math.max(0, (y - heroH * 0.05) / Math.max(1, heroH * 1.05)));
      // only touch the DOM when a value actually changes — far below the
      // hero every scroll frame used to rewrite the same custom property
      if (heroP !== lastHeroP) {
        lastHeroP = heroP;
        hero.style.setProperty('--hero-p', heroP.toFixed(4));
        hero.classList.toggle('is-deep', heroP > 0.34);
      }

      if (progress) {
        var max = Math.max(1, docH - window.innerHeight);
        var depth = Math.min(1, Math.max(0, y / max));
        if (depth !== lastDepth) {
          lastDepth = depth;
          progress.style.setProperty('--progress', depth.toFixed(4));
          progress.classList.toggle('is-visible', y > 90);
          if (progressPct) {
            var pct = String(Math.round(depth * 100)).padStart(3, '0') + '%';
            if (pct !== lastPct) { lastPct = pct; progressPct.textContent = pct; }
          }
        }
        var label = currentLabel(y + window.innerHeight * 0.36);
        if (progressLabel && label && progressLabel.textContent !== label) {
          progressLabel.textContent = label;
        }
      }

      // Slight lens widening as the observer “falls” through the hero.
      if (window.__gargantua && window.__gargantua.setScrollDepth) {
        window.__gargantua.setScrollDepth(heroP);
      }

      // A very light scanline pulse while the page is moving.
      if (!reduce) {
        if (Math.abs(y - lastY) > 6) {
          document.body.classList.add('is-scrolling');
          clearTimeout(scrollTimer);
          scrollTimer = setTimeout(function () {
            document.body.classList.remove('is-scrolling');
          }, 150);
        }
      }

      lastY = y;
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () {
      measure();
      onScroll();
    }, { passive: true });

    // The module may mount after this script; keep retrying briefly.
    var tries = 0;
    var sync = window.setInterval(function () {
      if (window.__gargantua && window.__gargantua.setScrollDepth) {
        window.__gargantua.setScrollDepth(
          Math.min(1, Math.max(0, (window.scrollY - heroH * 0.05) / Math.max(1, heroH * 1.05)))
        );
        window.clearInterval(sync);
      }
      tries += 1;
      if (tries > 40) window.clearInterval(sync);
    }, 250);

    measure();
    update();
    setTimeout(measure, 900);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
