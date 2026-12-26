// GARGANTUA · WebGL scene + telemetry wiring.
// Basic page chrome lives in gargantua-core.js (plain script), so it keeps
// working even when this module or WebGL fails.
import { createGargantua } from '../load_source/gargantua/engine.js?v=20261225c';
import { initLiquidGlass } from './lg-glass.js?v=20261226a';
import { initGlassEffects } from './lg-fx.js?v=20261226a';

let glass = null;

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
        // same-task snapshot hook for the liquid-glass layer
        onFrame: () => { if (glass) glass.onSceneFrame(); },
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

  setupViewButtons(scene);
  setupQuality(scene);
  if (!scene) document.body.classList.add('gl-error');

  // Liquid-glass shader layer: shades the [data-lg-glass] surfaces from the
  // live black-hole canvas. Returns null (CSS glass stays) when unsupported.
  if (scene && canvas && !document.body.classList.contains('gl-error')) {
    try {
      glass = initLiquidGlass({ source: canvas });
    } catch (err) {
      console.warn('[lg-glass] init failed, keeping CSS glass:', err);
      glass = null;
    }
  }

  // Ripple-glass effects (aurora edge + press ripples) for every glass
  // surface. Works with the shader glass above or with the CSS glass.
  try {
    initGlassEffects(glass);
  } catch (err) {
    console.warn('[lg-fx] init failed:', err);
  }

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
