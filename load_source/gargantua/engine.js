// GARGANTUA · shared black-hole backdrop engine
// Trimmed from the original GARGANTUA raytracer for portfolio use:
// no HUD coupling, mobile-aware quality tiers, cinematic camera and presets.

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { RAY_VERT, RAY_FRAG, COMPOSITE_VERT, COMPOSITE_FRAG } from './shaders.js';

const DEG = Math.PI / 180;

const TIERS = {
  standard: { name: 'STANDARD', short: 'STD', steps: 200, dpr: 1 },
  high: { name: 'HIGH', short: 'HIGH', steps: 320, dpr: 1.5 },
  cinematic: { name: 'CINEMATIC', short: 'CINE', steps: 460, dpr: 1.8 },
};
const TIER_ORDER = ['standard', 'high', 'cinematic'];

const PRESETS = {
  poster: { r: 24, inc: 38, az: 30 },
  edge: { r: 26, inc: 6, az: 10 },
  polar: { r: 28, inc: 82, az: 0 },
  close: { r: 9, inc: 14, az: 55 },
};

// Closed cinematic loop: 8 spherical keyframes (r, inclination°, azimuth°).
// The first frame is the iconic poster view so the black hole is visible
// immediately, even before the slow cinematic drift begins.
const CINE_R = [24, 26, 18, 14, 20, 34, 46, 36];
const CINE_INC = [38, 30, 22, 14, 52, 80, 35, 8];
const CINE_AZ = [30, 10, 55, 100, 150, 200, 270, 330];

function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
function easeCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
function sphToVec(r, inc, az, out) {
  const i = inc * DEG, a = az * DEG;
  out.set(r * Math.cos(i) * Math.sin(a), r * Math.sin(i), r * Math.cos(i) * Math.cos(a));
  return out;
}
function cr(p0, p1, p2, p3, t) {
  const t2 = t * t, t3 = t2 * t;
  return 0.5 * (2 * p1 + (-p0 + p2) * t +
    (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
    (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}
function arrAt(arr, j) { const n = arr.length; return arr[((j % n) + n) % n]; }
function unwrapNear(a, ref) {
  while (a - ref > 180) a -= 360;
  while (a - ref < -180) a += 360;
  return a;
}

function pickInitialTier() {
  const w = window.innerWidth;
  const cores = navigator.hardwareConcurrency || 8;
  const mem = navigator.deviceMemory || 8;
  if (w < 768 || cores <= 4 || mem <= 4) return 'standard';
  if (w < 1280) return 'high';
  return 'cinematic';
}

/**
 * Mount the raytracer on a full-screen canvas.
 * @param {HTMLCanvasElement} canvas
 * @param {{onTelemetry?: Function, onFrame?: Function, forceTier?: string, reducedMotion?: boolean}} opts
 */
export function createGargantua(canvas, opts = {}) {
  const reducedMotion = opts.reducedMotion ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const qs = new URLSearchParams(location.search);
  const qTier = (qs.get('q') || '').toLowerCase();
  let tierName = opts.forceTier || (TIERS[qTier] ? qTier : pickInitialTier());
  const urlSteps = (() => {
    if (!qs.has('steps')) return null;
    const v = parseInt(qs.get('steps'), 10);
    if (!Number.isFinite(v)) return null;
    return Math.round(clamp(v, 40, 600));
  })();
  const stillMode = qs.has('still');

  if (qs.has('nogl')) {
    document.body.classList.add('gl-error');
    throw new Error('WebGL disabled by query (?nogl=1)');
  }

  let renderer, fsScene, fsCam, camera, composer, bloomPass, compPass;
  let rayUni, compUni;
  let rafId = 0;
  let active = true;
  let disposed = false;
  let ready = false;
  let contextLost = false;

  // landing view: edge-on. The CINEMA button starts the slow camera drift
  // from here (and reduced-motion users keep the static poster instead).
  let mode = reducedMotion ? 'poster' : 'edge';
  let cineTime = 0;
  let cineBlend = null;
  let flight = null;
  let tShader = 0;
  let scrollDepth = 0;

  const cameraPos = new THREE.Vector3();
  const target = new THREE.Vector3(0, 0, 0);
  const tmpVec = new THREE.Vector3();
  const clock = new THREE.Clock();
  const bufSize = new THREE.Vector2();

  let fpsSmooth = 0;
  let fpsFrames = 0;
  let fpsWindow = 0;
  let fpsWindows = 0;
  let lowTime = 0;
  let lastTierDrop = -1e9;
  let maxFps = stillMode ? 1 : (reducedMotion ? 12 : 60);
  let lastFrame = 0;

  // Phones: the ray-marcher is the heaviest thing on the page. Cap it at a
  // rate that still reads as a smooth slow drift, and hold it while the
  // page is being scrolled (the drift is slow enough that a short pause is
  // invisible) so the GPU is free for scrolling and compositing.
  let coarse = false;
  try { coarse = window.matchMedia('(hover: none) and (pointer: coarse)').matches; } catch (_e) { coarse = false; }
  if (coarse && !stillMode && !reducedMotion) maxFps = 30;
  let lastScrollAt = -1e9;
  const onScroll = () => { lastScrollAt = performance.now(); };
  window.addEventListener('scroll', onScroll, { passive: true });

  let telemetryTimer = 0;
  let resizeTimer = 0;

  function currentDpr() {
    return Math.min(window.devicePixelRatio || 1, TIERS[tierName].dpr);
  }

  function init() {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: 'high-performance',
      alpha: false,
      stencil: false,
    });
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setClearColor(0x000000, 1);

    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      contextLost = true;
      document.body.classList.add('gl-lost', 'gl-error');
    });
    canvas.addEventListener('webglcontextrestored', () => {
      if (!disposed) location.reload();
    });

    const gl = renderer.getContext();
    const halfOK = renderer.capabilities.isWebGL2 &&
      !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));

    fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    fsScene = new THREE.Scene();

    rayUni = {
      uRes: { value: new THREE.Vector2(1, 1) },
      uTime: { value: 0 },
      uCamPos: { value: new THREE.Vector3(4.49, 2.72, 25.46) },
      uCamTarget: { value: new THREE.Vector3(0, 0, 0) },
      uFov: { value: 1 / Math.tan(44 * DEG / 2) },
      uSteps: { value: urlSteps || TIERS[tierName].steps },
      uRotSign: { value: 1 },
      uDebug: { value: 0 },
      uDin: { value: 2.75 },
      uDout: { value: 40 },
      uDopMax: { value: 1.85 },
      uOpNear: { value: 0.90 },
      uOpFar: { value: 0.80 },
      uDiskBright: { value: 1 },
      uStarBright: { value: 1 },
      uSkyFloor: { value: 0.04 },
      uRotSpeed: { value: 1 },
    };

    const rayMat = new THREE.ShaderMaterial({
      vertexShader: RAY_VERT,
      fragmentShader: RAY_FRAG,
      uniforms: rayUni,
      depthTest: false,
      depthWrite: false,
    });
    fsScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), rayMat));

    camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.01, 200);
    camera.position.set(4.49, 2.72, 25.46);

    renderer.getDrawingBufferSize(bufSize);
    const rt = new THREE.WebGLRenderTarget(bufSize.x || 2, bufSize.y || 2, {
      type: halfOK ? THREE.HalfFloatType : THREE.UnsignedByteType,
    });

    composer = new EffectComposer(renderer, rt);
    composer.addPass(new RenderPass(fsScene, fsCam));
    bloomPass = new UnrealBloomPass(new THREE.Vector2(bufSize.x || 2, bufSize.y || 2), 0.55, 0.35, 0.55);
    composer.addPass(bloomPass);

    compUni = {
      tDiffuse: { value: null },
      uRes: { value: new THREE.Vector2(1, 1) },
      uTime: { value: 0 },
      uVignette: { value: 1 },
      uGrain: { value: 0.045 },
      uCA: { value: 0.0028 },
    };
    compPass = new ShaderPass({
      uniforms: compUni,
      vertexShader: COMPOSITE_VERT,
      fragmentShader: COMPOSITE_FRAG,
    });
    composer.addPass(compPass);

    applyInitialCamera();
    resize();
    startLoop();
  }

  function applyInitialCamera() {
    if (mode === 'cine') {
      updateCine(0);
    } else {
      const p = PRESETS[mode] || PRESETS.poster;
      sphToVec(p.r, p.inc, p.az, camera.position);
      camera.lookAt(target);
    }
  }

  function updateCine(dt) {
    if (!camera) return;
    const seg = 11;
    const s = ((cineTime / seg) % 8 + 8) % 8;
    const i = Math.floor(s), t = s - i;
    const r = cr(arrAt(CINE_R, i - 1), arrAt(CINE_R, i), arrAt(CINE_R, i + 1), arrAt(CINE_R, i + 2), t);
    const inc = cr(arrAt(CINE_INC, i - 1), arrAt(CINE_INC, i), arrAt(CINE_INC, i + 1), arrAt(CINE_INC, i + 2), t);
    const a1 = arrAt(CINE_AZ, i);
    const a0 = unwrapNear(arrAt(CINE_AZ, i - 1), a1);
    const a2 = unwrapNear(arrAt(CINE_AZ, i + 1), a1);
    const a3 = unwrapNear(arrAt(CINE_AZ, i + 2), a2);
    const az = cr(a0, a1, a2, a3, t);
    sphToVec(r, inc, az, cameraPos);
    if (cineBlend) {
      cineBlend.t += dt;
      const k = easeCubic(Math.min(cineBlend.t / 1.6, 1));
      cameraPos.lerpVectors(cineBlend.from, cameraPos, k);
      if (cineBlend.t >= 1.6) cineBlend = null;
    }
    camera.position.copy(cameraPos);
    camera.lookAt(target);
  }

  function updateFlight(dt) {
    flight.t += dt;
    const k = easeCubic(Math.min(flight.t / flight.dur, 1));
    camera.position.lerpVectors(flight.from, flight.to, k);
    camera.lookAt(target);
    if (flight.t >= flight.dur) flight = null;
  }

  function startLoop() {
    if (disposed) return;
    clock.getDelta();
    lastFrame = performance.now();
    rafId = requestAnimationFrame(animate);
  }

  function animate(now) {
    if (disposed) return;
    rafId = requestAnimationFrame(animate);
    if (!active || document.hidden || contextLost) return;
    if (now - lastScrollAt < 150) return; // hold while scrolling (GPU goes to the scroller)
    if (maxFps < 60 && now - lastFrame < 1000 / maxFps) return;
    lastFrame = now;

    const dt = Math.min(clock.getDelta(), 0.1);
    tShader += dt;

    if (flight) updateFlight(dt);
    else if (mode === 'cine') { cineTime += dt; updateCine(dt); }

    rayUni.uTime.value = tShader;
    rayUni.uCamPos.value.copy(camera.position);
    rayUni.uCamTarget.value.copy(target);
    // Scroll-driven lens pull: the hole recedes a touch while the hero fades.
    rayUni.uFov.value = 1 / Math.tan((44 + scrollDepth * 7) * DEG / 2);
    compUni.uTime.value = tShader;

    try {
      composer.render();
    } catch (err) {
      cancelAnimationFrame(rafId);
      rafId = 0;
      document.body.classList.add('gl-error');
      return;
    }

    if (!ready) {
      ready = true;
      document.body.classList.add('gl-ready');
    }
    // Same-task hook: the only moment the (preserveDrawingBuffer:false)
    // canvas holds valid pixels — the liquid-glass layer snapshots it here.
    if (opts.onFrame) {
      try { opts.onFrame(now); } catch (_e) { /* glass layer must never break the scene */ }
    }
    trackFps(now);
  }

  // Real-time FPS window (not capped frame dt): a 5 fps device must read 5 fps,
  // or the adaptive tier drop would take 8 real seconds instead of 2.
  function trackFps(now) {
    if (!fpsWindow) { fpsWindow = now; fpsFrames = 0; return; }
    fpsFrames++;
    const span = now - fpsWindow;
    if (span < 1000) return;
    if (span > 2600) { fpsWindow = now; fpsFrames = 0; return; } // resumed after a pause
    const fps = fpsFrames * 1000 / span;
    fpsWindow = now;
    fpsFrames = 0;
    fpsWindows++;
    fpsSmooth = fpsSmooth > 0 ? fpsSmooth * 0.6 + fps * 0.4 : fps;
    updateTelemetry(); // refresh the FPS readout in the HUD

    if (reducedMotion || tierName === 'standard') { lowTime = 0; return; }
    if (fpsWindows < 2) return; // first window only seeds fpsSmooth (startup hitches)
    if (fpsSmooth < 26) {
      lowTime += 1;
      const need = fpsSmooth < 16 ? 2 : 3; // drop sooner when it is really bad
      if (lowTime >= need && now - lastTierDrop > 3200) {
        lastTierDrop = now;
        lowTime = 0;
        fpsSmooth = 0;
        setTier(TIER_ORDER[Math.max(0, TIER_ORDER.indexOf(tierName) - 1)], false);
        document.body.classList.add('gl-adaptive');
      }
    } else {
      lowTime = 0;
    }
  }

  function resize() {
    if (!renderer) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = currentDpr();
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(dpr);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.getDrawingBufferSize(bufSize);
    rayUni.uRes.value.copy(bufSize);
    compUni.uRes.value.copy(bufSize);
  }

  function setTier(name, announce = true) {
    if (!TIERS[name] || name === tierName) {
      if (name === tierName) updateTelemetry(true);
      return;
    }
    tierName = name;
    rayUni.uSteps.value = TIERS[name].steps;
    resize();
    updateTelemetry(true);
    if (announce) {
      document.dispatchEvent(new CustomEvent('gargantua:tier', { detail: { tier: tierName } }));
    }
  }

  function cycleTier() {
    const idx = TIER_ORDER.indexOf(tierName);
    setTier(TIER_ORDER[(idx + 1) % TIER_ORDER.length]);
  }

  function setView(name) {
    if (name === 'cine') {
      if (mode === 'cine') return;
      mode = 'cine';
      cineBlend = { t: 0, from: camera.position.clone() };
      flight = null;
      updateTelemetry();
      return;
    }
    if (!PRESETS[name]) return;
    mode = name;
    cineBlend = null;
    flight = {
      t: 0,
      dur: 2.4,
      from: camera.position.clone(),
      to: sphToVec(PRESETS[name].r, PRESETS[name].inc, PRESETS[name].az, new THREE.Vector3()),
    };
    updateTelemetry();
  }

  function updateTelemetry(force = false) {
    const now = performance.now();
    if (!force && now - telemetryTimer < 250) return;
    telemetryTimer = now;
    if (!opts.onTelemetry || !camera) return;
    const d = camera.position.length();
    opts.onTelemetry({
      distance: d.toFixed(2) + ' RS',
      inclination: (Math.asin(clamp(camera.position.y / d, -1, 1)) / DEG).toFixed(1) + '°',
      steps: String(Math.round(rayUni.uSteps.value)),
      tier: TIERS[tierName].name,
      tierKey: tierName,
      fps: fpsSmooth > 0 ? Math.round(fpsSmooth) + ' FPS' : '— FPS',
      mode: mode,
    });
  }

  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 120);
  }

  function onVisibility() {
    if (!document.hidden) clock.getDelta();
  }

  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', onResize);
  document.addEventListener('visibilitychange', onVisibility);

  try {
    init();
  } catch (err) {
    document.body.classList.add('gl-error');
    throw err;
  }

  updateTelemetry(true);

  return {
    setView,
    setTier,
    cycleTier,
    getTier: () => tierName,
    getMode: () => mode,
    setActive(v) {
      active = !!v;
      if (active) { clock.getDelta(); fpsWindow = 0; }
    },
    setMaxFps(v) { maxFps = clamp(v, 10, 60); },
    setScrollDepth(v) { scrollDepth = clamp(v || 0, 0, 1); },
    dispose() {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('scroll', onScroll);
      if (renderer) renderer.dispose();
    },
  };
}
