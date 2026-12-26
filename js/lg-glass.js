/* ============================================================
   lg-glass.js — liquid-glass shader layer (WebGL 1)
   ------------------------------------------------------------
   A lightweight re-implementation of the glass shader from
   ybouane/liquidglass (MIT) for this site's black-hole backdrop:

     rounded-rect SDF → circular bevel height field → surface normal
     → biconvex refraction + chromatic dispersion
     → fresnel / multi-light specular / inner stroke / edge highlight
     → soft offset drop shadow

   How it works
   ------------
   • The backdrop is the live GARGANTUA canvas (#view). The scene engine
     calls `onSceneFrame()` right after composer.render() — the only
     moment a preserveDrawingBuffer:false canvas can still be read.
     That frame is copied into ONE shared texture (bgTex) plus ONE
     half-res blurred copy (2 separable gaussian iterations), shared by
     every glass surface — no per-element crop / upload / blur like the
     original library.
   • Every [data-lg-glass] element gets a child <canvas>; a single
     offscreen GL context shades it from those two textures using
     screen-space UVs, so scrolling only samples a different part of
     the same image.
   • The raytracer pauses once the hero leaves the viewport. From then
     on the snapshot is static and surfaces are re-shaded only when
     something moves (scroll / resize / hover) — idle costs zero.
   • Elements keep their CSS glass (glass-surfaces.css) as fallback:
     phones / touch devices, narrow windows, data-saver, reduced
     transparency, low-core devices, ?lg=off or any WebGL failure never
     reach the shader path.

   Performance notes (2026-12)
   ---------------------------
   • Scene-only motion (the slow camera drift) refreshes the glass at
     ~20 fps; scrolling / resizing / pointer input refresh every frame.
   • The 9-tap gaussian is folded into 5 bilinear taps (same kernel,
     44% fewer texture fetches); the snapshot is updated with
     texSubImage2D instead of re-allocating the texture.
   • Each surface remembers what it last drew (rect + upload stamp) and
     is skipped when nothing it depends on changed (e.g. the fixed nav
     while scrolling through a paused scene).
   • Surfaces that are only partly on screen are rendered + copied only
     inside their visible sub-rect (GL scissor).
   • Layout reads are batched before any render work; computed styles
     are never read per frame (radius is cached on resize).

   Ripple-glass optics (2026-12)
   -----------------------------
   • Prismatic rim: a ~3.4 px spectral band along the silhouette, lit
     like a key/bounce light and faded where the backdrop is flat
     (u_prism, tuned per preset).
   • Click ripples (ported from ripple-glass-public-v2): up to four
     screen-space sources; a 340 px/s crest + 255 px/s wake refract the
     backdrop and carry a warm glint for 1.2 s. While a wave is alive
     the glass runs at full frame rate (the scene frame when the
     raytracer is active, its own rAF loop when the scene is paused);
     one clean redraw drops the last wave frame.
   ============================================================ */

const VS_GLASS = `
attribute vec2 a_pos;
uniform vec2 u_center;   // panel centre, viewport CSS px (top-left origin)
uniform vec2 u_size;     // panel size, CSS px
uniform vec2 u_view;     // viewport size, CSS px
uniform float u_pad;     // shadow padding, CSS px
varying vec2 v_localPx;  // CSS px from panel centre (y down)
varying vec2 v_screenUV; // uv into the full-viewport backdrop textures

void main() {
  vec2 total = u_size + vec2(u_pad * 2.0);
  vec2 local = a_pos * total * 0.5;
  v_localPx = local;
  v_screenUV = (u_center + local) / u_view;
  gl_Position = vec4(a_pos.x, -a_pos.y, 0.0, 1.0);
}`;

const FS_GLASS = `
precision highp float;

uniform sampler2D u_bgTex;
uniform sampler2D u_blurTex;
uniform vec2 u_size;           // panel CSS px
uniform vec2 u_view;           // viewport CSS px
uniform float u_radius;        // corner radius, CSS px
uniform float u_aa;            // 1 / device-pixel-ratio

uniform float u_refract;
uniform float u_chroma;
uniform float u_edgeHL;
uniform float u_spec;
uniform float u_fresnel;
uniform float u_distort;
uniform float u_alpha;
uniform float u_sat;
uniform float u_tint;
uniform float u_blur;
uniform float u_zRadius;
uniform float u_brightness;
uniform float u_shadowAlpha;
uniform float u_shadowSpread;
uniform float u_shadowOffY;
uniform float u_bevelMode;
uniform float u_prism;         // prismatic rim dispersion strength (ripple-glass optics)
uniform float u_rippleAmp;     // click-ripple refraction strength
uniform vec4 uRipples[4];      // x,y: local CSS px from centre · z: age s · w: reach

varying vec2 v_localPx;
varying vec2 v_screenUV;

// ── Click ripple (ported from ripple-glass optics) ───────────────────
// A compact polynomial bump returns to zero with a flat slope at both
// edges: a crest travels at 340 px/s, a slower wake at 255 px/s and
// decays exponentially over ~1.2 s.
float rgRing(float offset, out float slope) {
  float x = offset / 2.35;
  float cap = max(1.0 - x * x, 0.0);
  float c2 = cap * cap;
  float c4 = c2 * c2;
  slope = (-10.0 / 2.35) * x * c4;
  return cap * c4;
}

vec3 rgRipple(vec2 point, vec2 lightDir) {
  vec3 effect = vec3(0.0);
  for (int i = 0; i < 4; i++) {
    vec4 rp = uRipples[i];
    if (rp.z < 0.0) continue;
    vec2 radial = point - rp.xy;
    float dist = length(radial);
    vec2 dir = radial / max(dist, 0.01);
    float crestS;
    float wakeS;
    float front = rgRing((dist - rp.z * rp.w * 340.0) / (8.0 + rp.z * 6.0), crestS);
    rgRing((dist - rp.z * rp.w * 255.0) / 12.0, wakeS);
    float slope = crestS + wakeS * 0.31;
    float env = exp(-rp.z * rp.w * 2.7) * smoothstep(0.0, 0.06, rp.z);
    effect.xy += dir * slope * env * 24.0;
    effect.z += (dot(dir, lightDir) * slope * 0.17 + front * 0.025) * env;
  }
  return effect;
}

// Rounded-rect signed distance
float rrSDF(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + vec2(r);
  return min(max(q.x, q.y), 0.0) + length(max(q, vec2(0.0))) - r;
}

// Bevel height field: half-circle profile, smooth peak at the centre,
// steep at the edge. d = distance inside from the silhouette.
float bevelHeight(float d, float zR) {
  if (d <= 0.0) return 0.0;
  if (d >= zR) return zR;
  return sqrt(d * (2.0 * zR - d));
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec2 half_ = u_size * 0.5;
  float r = min(u_radius, min(half_.x, half_.y));
  float sdf = rrSDF(v_localPx, half_, r);

  // ── Shadow (outside the panel, offset by shadowOffY) ──
  if (sdf > 0.0) {
    float sdfShadow = rrSDF(v_localPx - vec2(0.0, u_shadowOffY), half_, r);
    float d = max(sdfShadow - 1.0, 0.0);
    float spread = max(u_shadowSpread, 1.0);
    float falloff = 1.0 / (spread * spread);
    float outerShadow = exp(-d * d * falloff) * 0.65;
    float contactShadow = exp(-d * 0.08 / max(spread * 0.04, 0.01)) * 0.35;
    float shadow = (outerShadow + contactShadow) * u_shadowAlpha;
    gl_FragColor = vec4(0.0, 0.0, 0.0, shadow);
    return;
  }

  // ── Anti-aliased mask ──
  float mask = 1.0 - smoothstep(-1.5 * u_aa, 0.5 * u_aa, sdf);

  float maxD = min(half_.x, half_.y);
  float inside = -sdf;
  float edge = smoothstep(maxD * 0.35, 0.0, inside);

  // ── Surface normal (top surface) from the bevel height field ──
  float zR = max(u_zRadius, 0.001);
  float e = 2.0;
  float dC = inside;
  float dR = -rrSDF(v_localPx + vec2(e, 0.0), half_, r);
  float dL = -rrSDF(v_localPx - vec2(e, 0.0), half_, r);
  float dDn = -rrSDF(v_localPx + vec2(0.0, e), half_, r);
  float dUp = -rrSDF(v_localPx - vec2(0.0, e), half_, r);
  float hC = bevelHeight(dC, zR);
  float hR = bevelHeight(dR, zR);
  float hL = bevelHeight(dL, zR);
  float hDn = bevelHeight(dDn, zR);
  float hUp = bevelHeight(dUp, zR);
  vec2 hGrad = vec2(hR - hL, hDn - hUp) / (2.0 * e);
  vec3 N = normalize(vec3(-hGrad, 1.0));

  float depth = smoothstep(0.0, zR, inside);

  // ── Refraction ──
  vec2 pxToUV = vec2(1.0) / u_view;
  float ior = 1.5;
  float refrPow = 1.0 - 1.0 / ior;
  float thickness = hC * 2.0;
  float thickNorm = thickness / max(zR * 2.0, 1.0);
  vec2 refrPx;
  if (u_bevelMode < 0.5) {
    // Biconvex: dual-surface refraction
    vec2 exitRefr = hGrad * refrPow;
    vec2 entryRefr = hGrad * refrPow;
    vec2 throughRefr = entryRefr * thickNorm * 0.5;
    refrPx = (exitRefr + entryRefr + throughRefr) * u_refract * 30.0;
    vec2 centerDir = -v_localPx / max(half_, vec2(1.0));
    refrPx += centerDir * u_refract * 4.0 * depth;
  } else {
    // Dome (plano-convex): uniform magnification toward the centre
    refrPx = -v_localPx * u_refract * depth * 0.35;
  }
  // ── Click ripple: bend the refraction + carry a travelling glint ──
  vec3 wave = vec3(0.0);
  if (u_rippleAmp > 0.001) {
    wave = rgRipple(v_localPx, vec2(-0.55178, -0.83597));
    refrPx += wave.xy * u_rippleAmp;
  }
  vec2 refr = refrPx * pxToUV;

  vec2 base = v_screenUV + refr;

  // ── Micro-distortion noise (uniform branch: free while u_distort == 0) ──
  if (u_distort > 0.0001) {
    vec2 ns = v_localPx * 0.08;
    base += (vec2(hash(ns), hash(ns + vec2(37.0))) - 0.5) * u_distort * 4.0 * pxToUV;
  }

  // ── Chromatic aberration ──
  float caS = u_chroma * 18.0 * (edge * 0.7 + 0.3) * 2.0;
  vec2 caD = N.xy * caS * pxToUV;

  vec3 sharp = vec3(
    texture2D(u_bgTex, base + caD).r,
    texture2D(u_bgTex, base).g,
    texture2D(u_bgTex, base - caD).b
  );
  vec3 blur = vec3(
    texture2D(u_blurTex, base + caD).r,
    texture2D(u_blurTex, base).g,
    texture2D(u_blurTex, base - caD).b
  );

  // ── Edge-weighted blur mix (centre prefers blur, rim keeps detail) ──
  float edgeMix = (1.0 - edge * 0.15) * u_blur;
  vec3 col = mix(sharp, blur, clamp(edgeMix, 0.0, 1.0));

  // ── Brightness ──
  col *= 1.0 + u_brightness;

  // ── Saturation ──
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(lum), col, 1.0 + u_sat);

  // ── Cool glass tint ──
  col = mix(col, col * vec3(0.92, 0.95, 1.05), u_tint);
  col *= 1.0 + 0.06 * depth;

  // ── Fresnel (pow(·, 4) as two squarings) ──
  float fz = 1.0 - abs(N.z);
  float fz2 = fz * fz;
  float fres = fz2 * fz2 * u_fresnel;

  // ── Specular highlights (multi-light Blinn-Phong) ──
  // Half-vectors are pre-normalised constants of the original lights
  // (L1=(.4,-.7,1) L2=(-.3,.5,1) L3=(.1,-.3,1) L4=(0,-.9,.4), V=+z).
  // The sharp lobes skip pow() wherever their contribution is < 1e-4.
  float n1 = dot(N, vec3(0.16511, -0.28894, 0.94298));
  float sp1 = 0.0;
  if (n1 > 0.90) sp1 = pow(n1, 90.0);
  float n2 = dot(N, vec3(-0.13423, 0.22371, 0.96536));
  float sp2 = 0.0;
  if (n2 > 0.85) sp2 = pow(n2, 50.0) * 0.3;
  float n3 = max(dot(N, vec3(0.09535, -0.28604, 0.95346)), 0.0);
  float spB = pow(n3, 6.0) * 0.1;
  float n4 = dot(N, vec3(0.0, -0.54491, 0.83848));
  float sp4 = 0.0;
  if (n4 > 0.92) sp4 = pow(n4, 120.0) * 0.6;
  float totalSpec = (sp1 + sp2 + spB + sp4) * u_spec;

  // ── Inner border / stroke highlight ──
  float borderWidth = 1.5 * u_aa;
  float innerStroke = smoothstep(-borderWidth - u_aa, -borderWidth, sdf)
                    * (1.0 - smoothstep(-u_aa, 0.0, sdf));
  float topBias = 0.5 + 0.5 * (-v_localPx.y / half_.y);
  innerStroke *= (0.4 + 0.6 * topBias);

  // ── Edge highlight & inner glow ──
  float rim = edge * u_edgeHL * 0.22;
  float innerGlow = smoothstep(5.0, 0.0, -sdf) * u_edgeHL * 0.15;

  // ── Environment-like reflection ──
  float envRefl = (N.y * 0.5 + 0.5) * fres * 0.08;

  // ── Composite ──
  vec3 fin = col;
  fin += vec3(totalSpec);
  fin += vec3(rim + innerGlow);
  fin += vec3(innerStroke * u_edgeHL * 0.55);
  fin += vec3(envRefl);
  fin = mix(fin, vec3(1.0), fres * 0.2);

  // ── Prismatic rim (ripple-glass optics): a ~3.4 px spectrum band hugging
  //    the silhouette, strongest where bright detail sits behind the edge.
  if (u_prism > 0.001) {
    float hLen = length(hGrad);
    vec2 outward = hLen > 0.0001 ? -hGrad / hLen : vec2(0.0);
    float facing = dot(outward, vec2(-0.55178, -0.83597));
    float keyL = pow(max(facing, 0.0), 3.5);
    float bounceL = pow(max(-facing, 0.0), 4.5);
    float cornerP = 2.0 * abs(outward.x * outward.y);
    float pDepth = inside / 3.4;
    float pProfile = smoothstep(0.0, 0.20, pDepth) * (1.0 - smoothstep(0.32, 1.0, pDepth));
    float pHue = atan(v_localPx.y, v_localPx.x + 0.00001) / 6.2831853 + 0.31 + 0.20 * pDepth;
    vec3 hDist = abs(fract(pHue + vec3(0.0, 2.0, 1.0) / 3.0) * 6.0 - 3.0);
    vec3 spectrum = clamp(hDist - 1.0, 0.0, 1.0);
    vec3 chroma = spectrum - vec3(dot(spectrum, vec3(0.2126, 0.7152, 0.0722)));
    float pDetail = smoothstep(0.02, 0.16, abs(sharp.r - sharp.b));
    float pRim = 0.52 + 0.30 * bounceL + 0.12 * keyL + 0.06 * cornerP;
    fin += chroma * (u_prism * pProfile * pRim * mix(0.43, 1.0, pDetail));
  }

  // travelling ripple glint (warm white, same family as the amber accent)
  fin += wave.z * u_rippleAmp * 1.8 * vec3(1.0, 0.87, 0.68);

  gl_FragColor = vec4(fin, mask * u_alpha);
}`;

// full-screen quad (blit / blur)
const VS_QUAD = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FS_BLIT = `
precision mediump float;
uniform sampler2D u_tex;
varying vec2 v_uv;
void main() {
  gl_FragColor = texture2D(u_tex, v_uv);
}`;

// 9-tap gaussian folded into 5 bilinear taps — same kernel, fewer fetches
// (pairs (w1,w2) and (w3,w4) are merged via the hardware linear filter).
const FS_BLUR = `
precision mediump float;
uniform sampler2D u_tex;
uniform vec2 u_dir;
varying vec2 v_uv;
void main() {
  vec4 s  = texture2D(u_tex, v_uv) * 0.227027;
  s += texture2D(u_tex, v_uv + u_dir * 1.384615) * 0.316216;
  s += texture2D(u_tex, v_uv - u_dir * 1.384615) * 0.316216;
  s += texture2D(u_tex, v_uv + u_dir * 3.230769) * 0.070270;
  s += texture2D(u_tex, v_uv - u_dir * 3.230769) * 0.070270;
  gl_FragColor = s;
}`;

/* ------------------------------------------------------------
   Presets — tuned for the black-hole backdrop (values mirror the
   demo site's per-element configs: title pill, video bar, buttons,
   frosted panels …).
   ------------------------------------------------------------ */
const DEFAULTS = {
  blur: 0.6,
  refraction: 0.8,
  chromAberration: 0.07,
  edgeHighlight: 0.07,
  specular: 0.25,
  fresnel: 1.0,
  distortion: 0,
  zRadius: 24,
  opacity: 1.0,
  saturation: 0.1,
  tint: 0.22,
  brightness: 0,
  shadowOpacity: 0.32,
  shadowSpread: 14,
  shadowOffsetY: 4,
  bevelMode: 0,
  prism: 0.30,       // prismatic rim band (ripple-glass optics)
  rippleAmp: 1.0,    // click-ripple refraction strength
  button: false,
  maxDpr: 2,
};

const PRESETS = {
  // top chrome — the wide glass bar (demo: video control bar)
  nav: {
    zRadius: 24, refraction: 1.0, chromAberration: 0.1, edgeHighlight: 0.085,
    specular: 0.3, blur: 0.42, brightness: -0.12, saturation: 0.12, tint: 0.24,
    shadowOpacity: 0.36, shadowSpread: 14, shadowOffsetY: 4, maxDpr: 1.5,
    prism: 0.28,
  },
  // hero stat strip
  stats: {
    zRadius: 24, refraction: 0.95, chromAberration: 0.11, edgeHighlight: 0.08,
    specular: 0.3, blur: 0.55, brightness: -0.14, saturation: 0.12, tint: 0.24,
    shadowOpacity: 0.38, shadowSpread: 18, shadowOffsetY: 6, maxDpr: 1.5,
    prism: 0.32,
  },
  // hero view deck
  deck: {
    zRadius: 20, refraction: 0.95, chromAberration: 0.1, edgeHighlight: 0.08,
    specular: 0.3, blur: 0.62, brightness: -0.1, saturation: 0.12, tint: 0.22,
    shadowOpacity: 0.38, shadowSpread: 16, shadowOffsetY: 6, maxDpr: 1.5,
    prism: 0.30,
  },
  // section panels — big frosted slab (demo: frosted panel)
  panel: {
    zRadius: 28, refraction: 0.62, chromAberration: 0.07, edgeHighlight: 0.06,
    specular: 0.25, fresnel: 0.9, blur: 0.88, brightness: -0.04, saturation: 0.08,
    tint: 0.18, shadowOpacity: 0.34, shadowSpread: 24, shadowOffsetY: 10, maxDpr: 1,
    prism: 0.26,
  },
  // nav CTA pill
  cta: {
    zRadius: 17, refraction: 0.88, chromAberration: 0.08, edgeHighlight: 0.1,
    specular: 0.4, blur: 0.3, brightness: -0.04, saturation: 0.12, tint: 0.2,
    shadowOpacity: 0.3, shadowSpread: 9, shadowOffsetY: 3, button: true, maxDpr: 2,
    prism: 0.32,
  },
  // hero buttons (demo: hero-btn)
  btn: {
    zRadius: 19, refraction: 0.84, chromAberration: 0.08, edgeHighlight: 0.09,
    specular: 0.35, blur: 0.28, brightness: -0.06, saturation: 0.12, tint: 0.2,
    shadowOpacity: 0.3, shadowSpread: 9, shadowOffsetY: 3, button: true, maxDpr: 2,
    prism: 0.30,
  },
  btnPrimary: {
    zRadius: 19, refraction: 0.9, chromAberration: 0.09, edgeHighlight: 0.1,
    specular: 0.45, blur: 0.24, brightness: 0.16, saturation: 0.14, tint: 0.18,
    shadowOpacity: 0.32, shadowSpread: 10, shadowOffsetY: 3, button: true, maxDpr: 2,
    prism: 0.28,
  },
};

const PROF_FINISH = /[?&]lg=prof\b/.test(location.search); // dev: gl.finish() per stage
const BLUR_SIGMA = 14;       // css px, global blur texture
const SCENE_INTERVAL_MS = 48; // glass cadence while only the backdrop drifts (~20 fps)
const INTERACT_MS = 220;      // full-rate window after scroll / resize / pointer input

/* ------------------------------------------------------------ */

function eligible() {
  if (/[?&]lg=off\b/.test(location.search)) return false;
  if (/[?&]lg=force\b/.test(location.search)) return true; // device-heuristics bypass (testing)
  // Shader glass is a desktop-only enhancement. On phones every surface is
  // copied from the WebGL canvas into its own 2D canvas on each refresh:
  // touch browsers stall on that readback / mis-rasterise it, and the CSS
  // backdrop-filter glass they already have looks the same. Touch-primary
  // devices (and narrow windows) therefore keep the original CSS glass.
  try {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return false;
    if (window.matchMedia('(prefers-reduced-transparency: reduce)').matches) return false;
  } catch (_e) { /* no matchMedia: assume desktop */ }
  const conn = navigator.connection || {};
  if (conn.saveData) return false;
  if ((navigator.hardwareConcurrency || 8) < 4) return false;
  if ((navigator.deviceMemory || 8) < 4) return false;
  if ((window.innerWidth || 0) < 1024) return false;
  return true;
}

/**
 * @param {{source: HTMLCanvasElement}} opts  the live GARGANTUA canvas
 * @returns {{onSceneFrame: Function, requestTick: Function, destroy: Function, enabled: boolean}|null}
 */
export function initLiquidGlass(opts) {
  const source = opts && opts.source;
  if (!source || typeof source.getContext !== 'function') return null;
  if (!eligible()) return null;

  const els = Array.prototype.slice.call(document.querySelectorAll('[data-lg-glass]'));
  if (!els.length) return null;

  // ── shared offscreen GL context ──
  let gl = null;
  const glc = document.createElement('canvas');
  glc.width = 2;
  glc.height = 2;
  glc.setAttribute('aria-hidden', 'true');
  glc.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;pointer-events:none';
  try {
    gl = glc.getContext('webgl', {
      alpha: true, premultipliedAlpha: false, antialias: false,
      depth: false, stencil: false, preserveDrawingBuffer: false,
    }) || glc.getContext('experimental-webgl', { alpha: true, premultipliedAlpha: false, antialias: false });
  } catch (_e) { gl = null; }
  if (!gl) return null;
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  gl.disable(gl.BLEND);

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn('[lg-glass] shader compile failed:', gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  }
  function makeProgram(vsSrc, fsSrc, uniformNames) {
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const p = gl.createProgram();
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      console.warn('[lg-glass] program link failed:', gl.getProgramInfoLog(p));
      return null;
    }
    const u = {};
    (uniformNames || []).forEach((n) => { u[n] = gl.getUniformLocation(p, n); });
    return { p, u, a: gl.getAttribLocation(p, 'a_pos') };
  }

  const glassP = makeProgram(VS_GLASS, FS_GLASS, [
    'u_center', 'u_size', 'u_view', 'u_pad', 'u_radius', 'u_aa',
    'u_bgTex', 'u_blurTex', 'u_refract', 'u_chroma', 'u_edgeHL', 'u_spec',
    'u_fresnel', 'u_distort', 'u_alpha', 'u_sat', 'u_tint', 'u_blur',
    'u_zRadius', 'u_brightness', 'u_shadowAlpha', 'u_shadowSpread',
    'u_shadowOffY', 'u_bevelMode', 'u_prism', 'u_rippleAmp', 'uRipples[0]',
  ]);
  const blitP = makeProgram(VS_QUAD, FS_BLIT, ['u_tex']);
  const blurP = makeProgram(VS_QUAD, FS_BLUR, ['u_tex', 'u_dir']);
  if (!glassP || !blitP || !blurP) return null;

  const quadBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  function bindQuad(prog) {
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.enableVertexAttribArray(prog.a);
    gl.vertexAttribPointer(prog.a, 2, gl.FLOAT, false, 0, 0);
  }
  function drawQuad(prog) {
    bindQuad(prog);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  // ── textures ──
  let bgTex = null;
  let bgW = 0, bgH = 0;
  let fboA = null, fboB = null; // half-res blur ping-pong
  let fboW = 0, fboH = 0;

  function makeTarget(w, h) {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return { tex, fbo, w, h };
  }

  let ready = false;
  let destroyed = false;
  let lastUpload = 0;
  let lastDraw = 0;

  // ── click ripples (shared screen-space source, local coords per surface) ──
  const RIPPLE_MS = 1200;          // ripple-glass lifetime
  let ripples = [];                // { x, y: viewport CSS px · started: ms }
  let wasRippling = false;
  const rippleData = new Float32Array(16);
  function activeRipples(now) {
    if (ripples.length) {
      ripples = ripples.filter((r) => now - r.started < RIPPLE_MS);
    }
    return ripples.length ? ripples : null;
  }
  function addRipple(clientX, clientY) {
    if (destroyed || !ready || fellBack) return false;
    const now = performance.now();
    ripples = ripples.filter((r) => now - r.started < RIPPLE_MS).slice(-3);
    ripples.push({ x: clientX, y: clientY, started: now });
    lastInteract = now;
    requestTick();
    return true;
  }
  let lastInteract = 0;
  let uploadStamp = 0;
  let framesSeen = 0;
  let framesDrawn = 0;
  const prof = { upload: 0, blur: 0, glass: 0, copy: 0, frames: 0 };

  // Snapshot the scene canvas into bgTex + a half-res gaussian-blurred copy.
  function uploadSource() {
    const sw = source.width | 0, sh = source.height | 0;
    if (sw < 2 || sh < 2) return false;

    const t0 = performance.now();
    gl.activeTexture(gl.TEXTURE0);
    if (!bgTex) bgTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, bgTex);
    if (bgW !== sw || bgH !== sh) {
      bgW = sw; bgH = sh;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    } else {
      // same size → update in place, no texture re-allocation
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, source);
    }

    const tw = Math.max(2, sw >> 1);
    const th = Math.max(2, sh >> 1);
    if (!fboA || fboW !== tw || fboH !== th) {
      if (fboA) { gl.deleteTexture(fboA.tex); gl.deleteFramebuffer(fboA.fbo); }
      if (fboB) { gl.deleteTexture(fboB.tex); gl.deleteFramebuffer(fboB.fbo); }
      fboA = makeTarget(tw, th);
      fboB = makeTarget(tw, th);
      fboW = tw; fboH = th;
    }

    if (PROF_FINISH) gl.finish();
    const t1 = performance.now();
    prof.upload += t1 - t0;

    gl.disable(gl.BLEND);
    gl.disable(gl.SCISSOR_TEST);

    // downsample bgTex → fboA
    gl.bindFramebuffer(gl.FRAMEBUFFER, fboA.fbo);
    gl.viewport(0, 0, tw, th);
    gl.useProgram(blitP.p);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, bgTex);
    gl.uniform1i(blitP.u.u_tex, 0);
    drawQuad(blitP);

    // 2 separable gaussian iterations at half res
    const cssPerTexel = (window.innerWidth || 1) / tw;
    let spread = (BLUR_SIGMA / cssPerTexel) / 3.38; // → sigma ≈ BLUR_SIGMA css px
    spread = Math.max(0.35, Math.min(4.5, spread));
    gl.useProgram(blurP.p);
    gl.uniform1i(blurP.u.u_tex, 0);
    for (let i = 0; i < 2; i++) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, fboB.fbo);
      gl.viewport(0, 0, tw, th);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, fboA.tex);
      gl.uniform2f(blurP.u.u_dir, spread / tw, 0);
      drawQuad(blurP);

      gl.bindFramebuffer(gl.FRAMEBUFFER, fboA.fbo);
      gl.viewport(0, 0, tw, th);
      gl.bindTexture(gl.TEXTURE_2D, fboB.tex);
      gl.uniform2f(blurP.u.u_dir, 0, spread / th);
      drawQuad(blurP);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    if (PROF_FINISH) gl.finish();
    prof.blur += performance.now() - t1;
    return true;
  }

  // ── per-element state ──
  const items = [];
  const elMap = new Map();

  function readRadius(el, w, h) {
    let raw = '';
    try {
      const cs = getComputedStyle(el);
      raw = cs.borderTopLeftRadius || cs.borderRadius || '0px';
    } catch (_e) { raw = '0px'; }
    let r;
    if (/%$/.test(raw)) r = (parseFloat(raw) / 100) * Math.min(w, h);
    else r = parseFloat(raw) || 0;
    return Math.max(0, Math.min(r, Math.min(w, h) / 2));
  }

  // (re)measure one surface; returns true when its buffer changed.
  // Only called on init / resize / ResizeObserver / font load — never per frame,
  // so scrolling never forces a style recalculation here.
  function measure(st) {
    const el = st.el;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    if (!w || !h) return false;
    const dpr = Math.min(window.devicePixelRatio || 1, st.cfg.maxDpr || 2);
    const pad = st.cfg.pad != null ? st.cfg.pad : Math.ceil(st.cfg.shadowSpread * 1.8) + 4;
    const radius = readRadius(el, w, h);
    const bw = Math.round((w + pad * 2) * dpr);
    const bh = Math.round((h + pad * 2) * dpr);
    if (st.w === w && st.h === h && st.dpr === dpr && st.pad === pad &&
        st.bufW === bw && st.bufH === bh && st.radius === radius) return false;
    st.w = w; st.h = h; st.dpr = dpr; st.pad = pad; st.radius = radius;
    st.bufW = bw; st.bufH = bh;
    st.canvas.width = bw;
    st.canvas.height = bh;
    st.canvas.style.left = -pad + 'px';
    st.canvas.style.top = -pad + 'px';
    st.canvas.style.width = (w + pad * 2) + 'px';
    st.canvas.style.height = (h + pad * 2) + 'px';
    if (st.ctx) st.ctx.imageSmoothingEnabled = false; // 1:1 pixel copies
    if (glc.width < bw || glc.height < bh) {
      glc.width = Math.max(glc.width, bw);
      glc.height = Math.max(glc.height, bh);
    }
    st.drawnSig = '';
    return true;
  }

  function render(st, rect, rip, now) {
    const cw = st.bufW, ch = st.bufH;
    if (!cw || !ch) return;
    if (rect.width < 4 || rect.height < 4) return;
    const vw = window.innerWidth, vh = window.innerHeight;
    const pad = st.pad;
    if (rect.bottom + pad < 0 || rect.top - pad > vh || rect.right + pad < 0 || rect.left - pad > vw) return;

    const cfg = st.cfg;
    // what this surface was last shaded from — skip when unchanged
    const sig = (rect.left + 16384).toFixed(2) + '|' + (rect.top + 16384).toFixed(2) + '|' +
      rect.width.toFixed(1) + '|' + rect.height.toFixed(1) + '|' + cw + 'x' + ch +
      (st.hover ? 'h' : '') + (st.pressed ? 'p' : '');
    // an active ripple always re-shades, even when nothing else moved
    if (!rip && st.drawnUpload === uploadStamp && st.drawnSig === sig) return;

    // visible portion of the padded canvas → scissor + partial copy
    const totalW = st.w + pad * 2, totalH = st.h + pad * 2;
    const ox = rect.left - pad, oy = rect.top - pad;
    let sx = 0, sy = 0, sw = cw, sh = ch, clipped = false;
    const vx0 = Math.max(0, -ox), vx1 = Math.min(totalW, vw - ox);
    const vy0 = Math.max(0, -oy), vy1 = Math.min(totalH, vh - oy);
    if (vx1 - vx0 < 1 || vy1 - vy0 < 1) return;
    if (vx0 > 0.01 || vy0 > 0.01 || vx1 < totalW - 0.01 || vy1 < totalH - 0.01) {
      const fx = cw / totalW, fy = ch / totalH;
      sx = Math.max(0, Math.floor(vx0 * fx));
      sy = Math.max(0, Math.floor(vy0 * fy));
      const ex = Math.min(cw, Math.ceil(vx1 * fx));
      const ey = Math.min(ch, Math.ceil(vy1 * fy));
      sw = ex - sx; sh = ey - sy;
      if (sw <= 0 || sh <= 0) return;
      clipped = true;
    }

    st.drawnUpload = uploadStamp;
    st.drawnSig = sig;

    let zR = cfg.zRadius;
    let bri = cfg.brightness;
    let shSpread = cfg.shadowSpread;
    if (cfg.button) {
      if (st.pressed) { zR *= 0.8; shSpread *= 1.2; }
      else if (st.hover) { bri += 0.2; }
    }

    const t0 = performance.now();
    const U = glassP.u;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.disable(gl.BLEND);
    gl.viewport(0, glc.height - ch, cw, ch);
    if (clipped) {
      gl.enable(gl.SCISSOR_TEST);
      gl.scissor(sx, glc.height - (sy + sh), sw, sh);
    }
    gl.useProgram(glassP.p);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, bgTex);
    gl.uniform1i(U.u_bgTex, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, fboA.tex);
    gl.uniform1i(U.u_blurTex, 1);

    gl.uniform2f(U.u_center, rect.left + rect.width / 2, rect.top + rect.height / 2);
    gl.uniform2f(U.u_size, st.w, st.h);
    gl.uniform2f(U.u_view, vw, vh);
    gl.uniform1f(U.u_pad, pad);
    gl.uniform1f(U.u_radius, st.radius);
    gl.uniform1f(U.u_aa, Math.max(0.5, 1 / st.dpr));
    gl.uniform1f(U.u_refract, cfg.refraction);
    gl.uniform1f(U.u_chroma, cfg.chromAberration);
    gl.uniform1f(U.u_edgeHL, cfg.edgeHighlight);
    gl.uniform1f(U.u_spec, cfg.specular);
    gl.uniform1f(U.u_fresnel, cfg.fresnel);
    gl.uniform1f(U.u_distort, cfg.distortion);
    gl.uniform1f(U.u_alpha, cfg.opacity);
    gl.uniform1f(U.u_sat, cfg.saturation);
    gl.uniform1f(U.u_tint, cfg.tint);
    gl.uniform1f(U.u_blur, cfg.blur);
    gl.uniform1f(U.u_zRadius, zR);
    gl.uniform1f(U.u_brightness, bri);
    gl.uniform1f(U.u_shadowAlpha, cfg.shadowOpacity);
    gl.uniform1f(U.u_shadowSpread, shSpread);
    gl.uniform1f(U.u_shadowOffY, cfg.shadowOffsetY);
    gl.uniform1f(U.u_bevelMode, cfg.bevelMode || 0);
    gl.uniform1f(U.u_prism, cfg.prism == null ? 0 : cfg.prism);
    gl.uniform1f(U.u_rippleAmp, cfg.rippleAmp == null ? 1 : cfg.rippleAmp);

    // ripple wave: same screen point → this surface's centred local px
    rippleData.fill(-1);
    if (rip) {
      const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
      const n = Math.min(rip.length, 4);
      for (let k = 0; k < n; k++) {
        const rp = rip[k];
        const lx = rp.x - cx, ly = rp.y - cy;
        const far = Math.hypot(rect.width / 2 + Math.abs(lx), rect.height / 2 + Math.abs(ly));
        rippleData[k * 4] = lx;
        rippleData[k * 4 + 1] = ly;
        rippleData[k * 4 + 2] = Math.max(0, (now - rp.started) / 1000);
        rippleData[k * 4 + 3] = Math.max(1, far / (340 * (RIPPLE_MS / 1000 - 0.12)));
      }
    }
    gl.uniform4fv(U['uRipples[0]'], rippleData);

    drawQuad(glassP);
    if (clipped) gl.disable(gl.SCISSOR_TEST);
    if (PROF_FINISH) gl.finish();
    const t1 = performance.now();
    prof.glass += t1 - t0;

    // copy the (visible) region 1:1 into the element's 2D canvas
    st.ctx.drawImage(glc, sx, sy, sw, sh, sx, sy, sw, sh);
    prof.copy += performance.now() - t1;
  }

  function drawAll(now) {
    if (!ready || destroyed || document.hidden) return;
    const t = now || performance.now();
    lastDraw = t;
    const rip = activeRipples(t);
    const n = items.length;
    // read phase — one layout flush at most, no DOM writes interleaved
    for (let i = 0; i < n; i++) {
      const st = items[i];
      st._rect = (st.visible && st.bufW) ? st.el.getBoundingClientRect() : null;
    }
    for (let i = 0; i < n; i++) {
      const st = items[i];
      if (!st._rect) continue;
      try { render(st, st._rect, rip, t); } catch (err) { console.warn('[lg-glass] render skipped:', err); }
    }
    // the wave just died out: drop the last ripple frame with one clean redraw
    if (!rip && wasRippling) {
      wasRippling = false;
      for (let i = 0; i < n; i++) items[i].drawnSig = '';
      requestTick();
    }
    if (rip) wasRippling = true;
    prof.frames++;
  }

  // Called by the scene engine inside its rAF, right after composer.render().
  // While only the backdrop drifts the glass refreshes at ~20 fps; scrolling,
  // resizing and pointer input always refresh at full frame rate.
  let lastScrollY = -1;
  function onSceneFrame() {
    if (destroyed) return;
    const now = performance.now();
    framesSeen++;
    const y = window.scrollY | 0;
    const rippling = ripples.length > 0 && now - ripples[ripples.length - 1].started < RIPPLE_MS;
    const interacting = y !== lastScrollY || now - lastInteract < INTERACT_MS || rippling;
    if (ready && !interacting && now - lastUpload < SCENE_INTERVAL_MS) return;
    lastScrollY = y;
    try {
      if (!uploadSource()) return;
    } catch (err) {
      console.warn('[lg-glass] snapshot failed, falling back to CSS glass:', err);
      fallback();
      return;
    }
    lastUpload = now;
    uploadStamp++;
    framesDrawn++;
    if (!ready) {
      ready = true;
      drawAll(now); // first shaded pixels land before the class flips the CSS off
      document.documentElement.classList.add('lg-shader');
    } else {
      drawAll(now);
    }
  }

  // ── idle loop (scene paused: scroll / resize / hover re-shade) ──
  let tickQueued = false;
  function requestTick() {
    if (tickQueued || destroyed) return;
    tickQueued = true;
    requestAnimationFrame(tick);
  }
  function tick() {
    tickQueued = false;
    if (destroyed || !ready || document.hidden) return;
    const now = performance.now();
    const rippling = ripples.some((r) => now - r.started < RIPPLE_MS);
    // while the scene renders, onSceneFrame() already re-shades every frame
    if (!rippling && now - lastUpload < 48) return;
    drawAll(now);
    // keep the wave moving while the black-hole scene itself is paused
    if (rippling) requestTick();
  }

  // ── fallback-out (after ready): strip the shader layer, keep CSS glass ──
  let fellBack = false;
  function fallback() {
    if (fellBack) return;
    fellBack = true;
    document.documentElement.classList.remove('lg-shader');
    document.body.classList.add('lg-shader-fallback');
  }

  // ── wire elements ──
  let io = null, ro = null;
  els.forEach((el) => {
    const kind = el.getAttribute('data-lg-glass') || 'panel';
    const cfg = Object.assign({}, DEFAULTS, PRESETS[kind] || {});
    const canvas = document.createElement('canvas');
    canvas.className = 'lg-glass-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    el.insertBefore(canvas, el.firstChild);
    const st = {
      el, kind, cfg, canvas,
      ctx: canvas.getContext('2d'),
      w: 0, h: 0, dpr: 0, pad: 0, radius: 0, bufW: 0, bufH: 0,
      visible: true, hover: false, pressed: false,
      drawnUpload: -1, drawnSig: '', _rect: null,
    };
    items.push(st);
    elMap.set(el, st);

    if (cfg.button) {
      el.addEventListener('pointerenter', () => { st.hover = true; lastInteract = performance.now(); requestTick(); });
      el.addEventListener('pointerleave', () => { st.hover = false; st.pressed = false; lastInteract = performance.now(); requestTick(); });
      el.addEventListener('pointerdown', () => { st.pressed = true; lastInteract = performance.now(); requestTick(); });
      el.addEventListener('pointerup', () => { st.pressed = false; lastInteract = performance.now(); requestTick(); });
      el.addEventListener('pointercancel', () => { st.pressed = false; lastInteract = performance.now(); requestTick(); });
    }

    if ('IntersectionObserver' in window) {
      if (!io) {
        io = new IntersectionObserver((entries) => {
          let changed = false;
          entries.forEach((entry) => {
            const s = elMap.get(entry.target);
            if (!s) return;
            if (s.visible !== entry.isIntersecting) {
              s.visible = entry.isIntersecting;
              s.drawnSig = '';
              if (s.visible) changed = true;
            }
          });
          if (changed) requestTick();
        }, { rootMargin: '120px 0px' });
      }
      io.observe(el);
    }
    if ('ResizeObserver' in window) {
      if (!ro) {
        ro = new ResizeObserver((entries) => {
          let changed = false;
          for (let i = 0; i < entries.length; i++) {
            const s = elMap.get(entries[i].target);
            if (s && measure(s)) changed = true;
          }
          if (changed) requestTick();
        });
      }
      ro.observe(el);
    }
    measure(st);
  });

  function onScroll() { lastInteract = performance.now(); requestTick(); }
  let resizeTimer = 0;
  function onResize() {
    lastInteract = performance.now();
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      items.forEach((st) => { measure(st); });
      requestTick();
    }, 120);
  }
  function onVisibility() { if (!document.hidden) requestTick(); }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('orientationchange', onResize, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { items.forEach((st) => { measure(st); }); requestTick(); }).catch(() => {});
  }

  glc.addEventListener('webglcontextlost', (e) => { e.preventDefault(); fallback(); });

  function destroy() {
    destroyed = true;
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('orientationchange', onResize);
    document.removeEventListener('visibilitychange', onVisibility);
    if (io) io.disconnect();
    if (ro) ro.disconnect();
    fallback();
    items.forEach((st) => { if (st.canvas.parentNode) st.canvas.parentNode.removeChild(st.canvas); });
    const lose = gl.getExtension && gl.getExtension('WEBGL_lose_context');
    if (lose) { try { lose.loseContext(); } catch (_e) {} }
  }

  const api = {
    onSceneFrame, requestTick, destroy, enabled: true,
    ripple: addRipple, // ripple(clientX, clientY) → true when the wave was accepted
    debug: () => ({
      ready, lastUpload, lastDraw, uploadStamp, items: items.length,
      framesSeen, framesDrawn, frameUploads: framesDrawn,
      frames: prof.frames,
      ms: prof.frames ? {
        upload: +(prof.upload / prof.frames).toFixed(1),
        blur: +(prof.blur / prof.frames).toFixed(1),
        glass: +(prof.glass / prof.frames).toFixed(1),
        copy: +(prof.copy / prof.frames).toFixed(1),
      } : null,
    }),
  };

  // debug hook: lets the console tune presets live (window.__lgGlass.presets.panel.blur = …)
  api.items = items;
  api.presets = PRESETS;
  api._glc = glc; // dev inspection only
  window.__lgGlass = api;

  return api;
}