/* ============================================================
   liquid-glass.js — refractive rim runtime
   ------------------------------------------------------------
   Builds a signed-distance-field displacement map for every surface
   marked `data-lg-lens` and hands it to an SVG feDisplacementMap.
   The map is what makes the edge of the glass bend the backdrop the way
   `liquid-glass-react` does; everything else (tint, rim, shadow) is CSS.

   - generated lazily, only for surfaces near the viewport
   - cached by rounded size + radius + strength
   - skipped on low-end devices, data-saver, reduced transparency or
     when backdrop-filter is unavailable
   ============================================================ */
(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var SCALE = 128; // feDisplacementMap scale; map values are px/SCALE

  function roundedRectSDF(x, y, hw, hh, r) {
    var qx = Math.abs(x) - hw + r;
    var qy = Math.abs(y) - hh + r;
    var ax = Math.max(qx, 0);
    var ay = Math.max(qy, 0);
    return Math.min(Math.max(qx, qy), 0) + Math.sqrt(ax * ax + ay * ay) - r;
  }

  function normalAt(x, y, hw, hh, r) {
    var sx = x < 0 ? -1 : 1;
    var sy = y < 0 ? -1 : 1;
    var qx = Math.abs(x) - hw + r;
    var qy = Math.abs(y) - hh + r;
    if (qx > 0 && qy > 0) {
      var len = Math.sqrt(qx * qx + qy * qy) || 1;
      return [sx * (qx / len), sy * (qy / len)];
    }
    return qx > qy ? [sx, 0] : [0, sy];
  }

  /* Draw the edge map: R = x displacement, G/B = y displacement, both in
     pixels scaled by SCALE and offset by 0.5. Displacement is pulled
     towards the interior along the surface normal, peaking mid-band and
     fading to zero at the silhouette so nothing samples outside the
     backdrop. */
  function buildMap(w, h, radius, strength) {
    var band = Math.max(9, Math.min(Math.min(w, h) * 0.17, 38));
    var mw = Math.max(24, Math.min(120, Math.round(w)));
    var mh = Math.max(12, Math.round((mw * h) / w));
    var canvas = document.createElement('canvas');
    canvas.width = mw;
    canvas.height = mh;
    var ctx = canvas.getContext('2d');
    var img = ctx.createImageData(mw, mh);
    var data = img.data;
    var hw = w / 2;
    var hh = h / 2;
    var maxAmp = band * 0.62 * strength;
    var i = 0;

    for (var py = 0; py < mh; py++) {
      var y = ((py + 0.5) / mh) * h - hh;
      for (var px = 0; px < mw; px++) {
        var x = ((px + 0.5) / mw) * w - hw;
        var d = roundedRectSDF(x, y, hw, hh, radius);
        var t = 1 + d / band;
        if (t < 0) t = 0;
        else if (t > 1) t = 1;
        var profile = 4 * t * (1 - t);
        var dx = 0;
        var dy = 0;
        if (profile > 0.001) {
          var n = normalAt(x, y, hw, hh, radius);
          var amp = maxAmp * profile;
          dx = -n[0] * amp;
          dy = -n[1] * amp;
        }
        data[i++] = 128 + (dx / SCALE) * 255;
        data[i++] = 128 + (dy / SCALE) * 255;
        data[i++] = 128 + (dy / SCALE) * 255;
        data[i++] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return canvas.toDataURL('image/png');
  }

  function supportsBackdrop() {
    return (
      window.CSS &&
      (CSS.supports('backdrop-filter', 'blur(1px)') ||
        CSS.supports('-webkit-backdrop-filter', 'blur(1px)'))
    );
  }

  function shouldStayLite() {
    var conn = navigator.connection || {};
    if (conn.saveData) return true;
    if (/[?&]lg=off\b/.test(location.search)) return true;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-transparency: reduce)').matches) return true;
    return false;
  }

  function boot() {
    var enabled = supportsBackdrop();
    var lite = !enabled || shouldStayLite();
    if (lite) document.body.classList.add('lg-lite');

    var targets = [].slice.call(document.querySelectorAll('[data-lg-lens]'));
    if (!targets.length) {
      window.LiquidGlass = { refresh: function () {}, enabled: false };
      return;
    }

    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.setAttribute(
      'style',
      'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none'
    );
    var defs = document.createElementNS(SVG_NS, 'defs');
    svg.appendChild(defs);
    document.body.appendChild(svg);

    var cache = Object.create(null);
    var seq = 0;

    function filterFor(w, h, radius, strength) {
      var rw = Math.round(w / 8) * 8;
      var rh = Math.round(h / 8) * 8;
      var rr = Math.round(radius / 4) * 4;
      var key = rw + 'x' + rh + '@' + rr + '#' + strength;
      if (cache[key]) return cache[key];

      var id = 'lg-f' + ++seq;
      var filter = document.createElementNS(SVG_NS, 'filter');
      filter.setAttribute('id', id);
      filter.setAttribute('x', '0');
      filter.setAttribute('y', '0');
      filter.setAttribute('width', '100%');
      filter.setAttribute('height', '100%');
      filter.setAttribute('color-interpolation-filters', 'sRGB');

      var feImage = document.createElementNS(SVG_NS, 'feImage');
      feImage.setAttribute('href', buildMap(rw, rh, Math.min(rr, Math.min(rw, rh) / 2), strength));
      feImage.setAttribute('x', '0');
      feImage.setAttribute('y', '0');
      feImage.setAttribute('width', '100%');
      feImage.setAttribute('height', '100%');
      feImage.setAttribute('preserveAspectRatio', 'none');
      feImage.setAttribute('result', 'LG_MAP');

      var disp = document.createElementNS(SVG_NS, 'feDisplacementMap');
      disp.setAttribute('in', 'SourceGraphic');
      disp.setAttribute('in2', 'LG_MAP');
      disp.setAttribute('scale', String(SCALE));
      disp.setAttribute('xChannelSelector', 'R');
      disp.setAttribute('yChannelSelector', 'G');

      filter.appendChild(feImage);
      filter.appendChild(disp);
      defs.appendChild(filter);

      cache[key] = id;
      return id;
    }

    function paint(el) {
      if (!el.isConnected) return;
      var rect = el.getBoundingClientRect();
      if (rect.width < 24 || rect.height < 16) return;

      var cs = getComputedStyle(el);
      var radius = parseFloat(cs.borderTopLeftRadius) || 0;
      if (/%$/.test(cs.borderTopLeftRadius)) {
        radius = (Math.min(rect.width, rect.height) * parseFloat(cs.borderTopLeftRadius)) / 100;
      }
      radius = Math.min(radius, Math.min(rect.width, rect.height) / 2);

      var strength = parseFloat(el.getAttribute('data-lg-strength') || '1');
      if (rect.width < 90) strength *= 0.75;

      var id = filterFor(rect.width, rect.height, radius, strength.toFixed(2));
      el.style.setProperty('--lg-r', radius.toFixed(1) + 'px');
      el.style.setProperty('--lg-fx', 'url(#' + id + ')');
      el.setAttribute('data-lg-ready', '1');
    }

    var queue = [];
    var scheduled = false;

    function flush() {
      scheduled = false;
      /* one surface per frame: painting a whole batch in a single frame
         stalls the main thread right after a page change */
      var el = queue.shift();
      if (el) paint(el);
      if (queue.length && !scheduled) {
        scheduled = true;
        if (window.requestAnimationFrame) requestAnimationFrame(flush);
        else setTimeout(flush, 16);
      }
    }

    function schedule(el) {
      if (!el || el.getAttribute('data-lg-ready')) return;
      for (var i = 0; i < queue.length; i++) if (queue[i] === el) return;
      queue.push(el);
      if (!scheduled) {
        scheduled = true;
        if (window.requestAnimationFrame) requestAnimationFrame(flush);
        else setTimeout(flush, 16);
      }
    }

    if (lite) {
      window.LiquidGlass = { refresh: function () {}, enabled: false, lite: true };
      return;
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
              schedule(entries[i].target);
              io.unobserve(entries[i].target);
            }
          }
        },
        { rootMargin: '240px 0px' }
      );
      targets.forEach(function (el) {
        io.observe(el);
      });
    } else {
      targets.forEach(schedule);
    }

    /* re-measure after orientation changes and layout shifts */
    var resizeTimer = null;
    function remeasure() {
      [].slice.call(document.querySelectorAll('[data-lg-lens]')).forEach(function (el) {
        el.removeAttribute('data-lg-ready');
        schedule(el);
      });
    }
    window.addEventListener(
      'resize',
      function () {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(remeasure, 220);
      },
      { passive: true }
    );

    window.LiquidGlass = {
      refresh: remeasure,
      enabled: true,
      lite: false,
      paint: paint
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
