/* ============================================================
   lg-fx.js — ripple-glass effects for every glass surface
   ------------------------------------------------------------
   Two ideas from the ripple-glass skill (ripple-glass-public-v2),
   re-tuned for this site's dark amber / cyan glass:

     • aurora edge  — a 1px conic light band circling the surface.
       The gradient lives on .lg-aurora::before (a square sized to
       the element diagonal); only its transform rotates, so the
       animation is composited and costs no repaint per frame.
       Off-screen rings pause (IntersectionObserver → .is-live).

     • press ripple — a ring that expands from the pointer. On the
       WebGL shader glass (desktop, html.lg-shader) the wave is a
       real refraction ripple inside lg-glass.js instead; phones,
       cards and every CSS-glass fallback use this CSS ring
       (transform + opacity only, removed after ~1.1 s).
   ============================================================ */

const SURFACE = '[data-lg-glass]';
const CARD = '.g-card, .g-download, .tech-card, .info-item';
const RIPPLE_HOST = SURFACE + ', ' + CARD;
const RIPPLE_MS = 1150;

export function initGlassEffects(glass) {
  if (typeof document === 'undefined') return null;
  const docEl = document.documentElement;
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const coarse = !!(window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches);

  /* ------------------------------------------------ aurora edge */
  const rings = new Map(); // host → ring

  function sizeRing(host) {
    const ring = rings.get(host);
    if (!ring) return;
    const w = host.offsetWidth, h = host.offsetHeight;
    if (!w || !h) return;
    const s = Math.ceil(Math.hypot(w, h)) + 2;
    if (ring._s !== s) {
      ring._s = s;
      ring.style.setProperty('--lg-aurora-s', s + 'px');
    }
  }

  function addRing(host, kind) {
    if (rings.has(host) || host.querySelector(':scope > .lg-aurora')) return;
    const ring = document.createElement('span');
    ring.className = 'lg-aurora' + (kind ? ' lg-aurora--' + kind : '');
    // touch devices keep the big section slabs on a static ring (cheap)
    if (!reduce && kind !== 'card' && !(coarse && kind === 'panel')) ring.classList.add('lg-aurora--flow');
    ring.setAttribute('aria-hidden', 'true');
    host.appendChild(ring);
    rings.set(host, ring);
    sizeRing(host);
    if (io) io.observe(ring);
  }

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver((entries) => {
      for (let i = 0; i < entries.length; i++) {
        const entry = entries[i];
        entry.target.classList.toggle('is-live', entry.isIntersecting);
      }
    }, { rootMargin: '48px 0px' });
  } else {
    // no IO: just let every ring run
    const startAll = () => rings.forEach((ring) => ring.classList.add('is-live'));
    setTimeout(startAll, 0);
  }

  const surfaces = Array.prototype.slice.call(document.querySelectorAll(SURFACE));
  surfaces.forEach((el) => {
    const kind = el.getAttribute('data-lg-glass');
    addRing(el, kind === 'panel' ? 'panel' : '');
  });
  Array.prototype.slice.call(document.querySelectorAll(CARD)).forEach((el) => addRing(el, 'card'));

  let ro = null;
  if ('ResizeObserver' in window) {
    ro = new ResizeObserver((entries) => {
      for (let i = 0; i < entries.length; i++) sizeRing(entries[i].target);
    });
    rings.forEach((_ring, host) => ro.observe(host));
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => rings.forEach((_r, host) => sizeRing(host))).catch(() => {});
  }
  window.addEventListener('resize', () => rings.forEach((_r, host) => sizeRing(host)), { passive: true });

  /* ------------------------------------------------ press ripple */
  function cssRipple(host, clientX, clientY) {
    const r = host.getBoundingClientRect();
    if (r.width < 8 || r.height < 8) return;
    const x = clientX - r.left, y = clientY - r.top;
    const reach = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
    const node = document.createElement('span');
    node.className = 'lg-ripple';
    node.setAttribute('aria-hidden', 'true');
    node.style.setProperty('--lg-ripple-x', x.toFixed(1) + 'px');
    node.style.setProperty('--lg-ripple-y', y.toFixed(1) + 'px');
    node.style.setProperty('--lg-ripple-r', Math.max(14, reach).toFixed(1) + 'px');
    host.appendChild(node);
    setTimeout(() => { if (node.parentNode) node.parentNode.removeChild(node); }, RIPPLE_MS);
  }

  function onPointerDown(e) {
    if (!e.isPrimary) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const target = e.target;
    if (!target || target.nodeType !== 1) return;
    const host = target.closest ? target.closest(RIPPLE_HOST) : null;
    if (!host) return;
    // desktop shader glass refracts the wave inside its own fragment shader
    if (host.hasAttribute('data-lg-glass') &&
        docEl.classList.contains('lg-shader') &&
        glass && typeof glass.ripple === 'function' &&
        glass.ripple(e.clientX, e.clientY)) {
      return;
    }
    if (reduce) return;
    cssRipple(host, e.clientX, e.clientY);
  }
  window.addEventListener('pointerdown', onPointerDown, { capture: true, passive: true });

  function dispose() {
    window.removeEventListener('pointerdown', onPointerDown, true);
    if (io) io.disconnect();
    if (ro) ro.disconnect();
    rings.forEach((ring) => { if (ring.parentNode) ring.parentNode.removeChild(ring); });
    rings.clear();
  }

  return { dispose };
}