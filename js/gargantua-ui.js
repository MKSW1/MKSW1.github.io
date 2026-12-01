// GARGANTUA · shared page UI (nav, clock, HUD telemetry, reveals)
import { createGargantua } from '../load_source/gargantua/engine.js';

function ready(fn) {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
  else fn();
}

function setupClock() {
  const els = document.querySelectorAll('[data-clock]');
  if (!els.length) return;
  const t0 = performance.now();
  const tick = () => {
    const s = Math.floor((performance.now() - t0) / 1000) % 86400;
    const text = [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60]
      .map((n) => String(n).padStart(2, '0')).join(':');
    els.forEach((el) => { el.textContent = text; });
  };
  tick();
  setInterval(tick, 1000);
}

function setupMenu() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const panel = document.querySelector('[data-menu]');
  if (!toggle || !panel) return;

  const setOpen = (open) => {
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    panel.setAttribute('aria-hidden', String(!open));
  };

  toggle.addEventListener('click', () => setOpen(!document.body.classList.contains('menu-open')));
  panel.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) setOpen(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) setOpen(false);
  });
}

function setupReveals() {
  const items = document.querySelectorAll('.g-reveal');
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
  items.forEach((el) => io.observe(el));
}

function setupHudToggle() {
  const btn = document.querySelector('[data-hud-toggle]');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const off = document.body.classList.toggle('hud-off');
    btn.setAttribute('aria-pressed', String(!off));
    const label = btn.querySelector('[data-hud-label]');
    if (label) label.textContent = off ? 'HUD OFF' : 'HUD ON';
  });
}

function setupViewButtons(scene) {
  const buttons = Array.from(document.querySelectorAll('[data-view]'));
  const setActive = (view) => {
    buttons.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-view') === view));
  };
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.getAttribute('data-view');
      if (scene) scene.setView(view);
      setActive(view);
    });
  });
}

const TIER_SHORT = { standard: 'STD', high: 'HIGH', cinematic: 'CINE' };

function paintQuality(key) {
  const btn = document.querySelector('[data-quality]');
  if (!btn) return;
  const label = btn.querySelector('[data-quality-label]') || btn;
  const short = TIER_SHORT[key] || 'CINE';
  label.textContent = short;
  btn.setAttribute('data-tier', key || '');
  btn.setAttribute('aria-label', '渲染质量：' + short + '，点击切换');
}

function setupQuality(scene) {
  const btn = document.querySelector('[data-quality]');
  if (!btn) return;
  if (!scene) {
    btn.disabled = true;
    return;
  }
  btn.addEventListener('click', () => scene.cycleTier());
}

/**
 * Mount scene + all page chrome. Safe when WebGL is unavailable.
 * @param {HTMLCanvasElement|null} canvas
 * @param {{forceTier?: string, heroSelector?: string}} opts
 */
export function mountGargantuaPage(canvas, opts = {}) {
  let scene = null;

  if (canvas) {
    try {
      scene = createGargantua(canvas, {
        forceTier: opts.forceTier,
        onTelemetry: (t) => {
          const map = {
            distance: t.distance,
            inclination: t.inclination,
            steps: t.steps,
            tier: t.tier,
            fps: t.fps,
          };
          Object.keys(map).forEach((key) => {
            document.querySelectorAll('[data-tel="' + key + '"]').forEach((el) => {
              el.textContent = map[key];
            });
          });
          paintQuality(t.tierKey);
          document.querySelectorAll('[data-view]').forEach((b) => {
            b.classList.toggle('is-active', b.getAttribute('data-view') === t.mode);
          });
        },
      });
    } catch (err) {
      console.warn('[GARGANTUA] WebGL unavailable:', err);
      document.body.classList.add('gl-error');
    }
  }

  setupClock();
  setupMenu();
  setupReveals();
  setupHudToggle();
  setupViewButtons(scene);
  setupQuality(scene);

  // Pause the raytracer when the hero leaves the viewport (battery / heat).
  const hero = document.querySelector(opts.heroSelector || '#g-hero');
  if (scene && hero && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => scene.setActive(entry.isIntersecting));
    }, { threshold: 0.02 });
    io.observe(hero);
  }

  document.body.classList.add('g-mounted');
  return scene;
}
