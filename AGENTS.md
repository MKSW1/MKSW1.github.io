# AGENTS.md

## Project Overview

Static personal portfolio website ("麦克斯韦妖 · 极客自我介绍"). No bundler, no runtime build step — HTML/CSS/JS served directly from GitHub Pages.

Two page families share the site:

| family | pages | base CSS | chrome prefix |
| --- | --- | --- | --- |
| mission terminal | `index.html`, `software.html` | `css/gargantua.css` + Three.js black hole | `g-` |
| correspondence | `contact.html` | `css/typewriter.css` | `tw-` |
| legacy React | `profile`, `eternal-blue`, `diffusion-transformer`, `ghost-injection`, `meltdown`, `snapdragon-root` | `css/style.css` + `css/tailwind.css` | `site-` |

## Critical Load Order

CSS, then scripts:

1. page CSS (`gargantua.css` / `typewriter.css` / `style.css`)
2. `css/tailwind.css` — generated, legacy pages only
3. `css/liquid-glass.css` — glass engine (tokens, lens, ambient, fallbacks)
4. `css/glass-surfaces.css` — per-component glass surfaces
5. `js/liquid-glass.js` (defer) — builds the SDF displacement maps
6. `load_source/lib/react.production.min.js` → `react-dom.production.min.js` → `framer-motion.js` (legacy pages only)
7. `js/config.js` → `js/common.js`
8. `js/pages/<name>.js` (defer) — the page's precompiled JSX

**Why**: the glass engine must come after the page CSS so its surfaces win the cascade, and Tailwind's preflight must come before both so it cannot reset the glass.

## Architecture

- **All libraries are vendored locally** in `load_source/lib/`. Never reference CDN URLs.
- **`js/config.js`**: `window.navItems`, `window.libPath`, `window.videoPath` (the old `window.tailwindConfig` is mirrored in `tools/tailwind.config.cjs`).
- **`js/common.js`**: shared React components (`Navbar`, `BlurText`, `FadingVideo`, icons) written with `React.createElement`.
- **`css/liquid-glass.css`**: design tokens (`--lg-*`), the refractive lens (`[data-lg-lens]`), page ambient light, capability fallbacks.
- **`css/glass-surfaces.css`**: the visual layer for every surface (nav, panels, cards, chips, buttons, HUD, footer).
- **`src/pages/*.jsx`**: page sources. Compiled to `js/pages/*.js` by `node tools/build-pages.mjs`; **never edit `js/pages/*.js` by hand**.
- **`load_source/fonts/`**: self-hosted Google Fonts (Instrument Serif, Barlow).
- **`load_source/videos/`**: `hero-bg.mp4` (2 MB) and `capabilities-bg-1400.mp4` (1.9 MB, 1400 px / CRF 25) with `capabilities-bg-1400.jpg` as its first-frame poster. Loaded only when the viewport's short side is ≥760 px and the connection is not saveData/2g/3g; everything smaller gets a CSS gradient instead. `capabilities-bg.mp4` (20 MB) is the untouched master — not referenced by any page.

## Liquid Glass

Modelled on `rdev/liquid-glass-react`: a signed-distance field displacement map bends the backdrop at the rim, with a specular 1 px ring and a floating shadow.

- Mark a surface with `data-lg-lens` (+ optional `data-lg-strength="0.8"`). The runtime writes `--lg-r` and `--lg-fx` onto the element; CSS renders the lens through `[data-lg-lens]::before`.
- A lens surface **must not** set its own `backdrop-filter` — the pseudo-element carries it. Keep its tint alpha under ~0.35 or the refraction disappears behind the background paint.
- The lens `::before` is `position: absolute`, so the host must be `position: relative` (or absolute/fixed). A static host lets the lens escape to the nearest positioned ancestor and blur the whole page.
- Refraction is reserved for chrome that sits over rich content: navs, hero stats, the view-control deck. Cards stay frosted for legibility and cost.
- Fallbacks: no `backdrop-filter` support, `prefers-reduced-transparency`, save-data, or `?lg=off` all degrade to frosted glass; `body.lg-lite` does the same at runtime.

## Code Conventions

- **Shared components** in `common.js` use `React.createElement` (no JSX).
- **Page code** lives in `src/pages/*.jsx`; run `node tools/build-pages.mjs` after editing (`BABEL_HOME` points at a Babel install kept outside the repo). Use **Babel 7** (`npm i --prefix /tmp/babelbuild7 @babel/core@7 @babel/preset-react@7`): Babel 8 changes non-ASCII escaping and rewrites all six bundles for a one-line change.
- **Tailwind** is static: `css/tailwind.css` is generated from `tools/tailwind.config.cjs`. New utility classes need a regeneration (`tailwindcss -c tools/tailwind.config.cjs -i tools/tailwind.src.css -o css/tailwind.css --minify`). Only a handful of utilities are used — prefer the existing `style.css` classes.
- **Framer Motion** is accessed as `window.Motion.motion`.
- **All state** goes through `window.*` globals — there is no module system.
- **Navigation**: add pages to `window.navItems` in `js/config.js` and to the static navs in `index.html` / `software.html` / `contact.html`.

## Adding a New Page

1. Create `<name>.html` in the root and copy the `<head>` from a sibling page (keep the load order above).
2. Add the entry to `window.navItems` and to the static navs.
3. Put the page logic in `src/pages/<name>.jsx`, then run `node tools/build-pages.mjs`.
4. Use the shared surfaces (`liquid-glass`, `tech-card`, `info-item`, `tag`, `formula`) instead of new one-off glass.

## Performance Rules

- Legacy pages load **production** React; never reintroduce `react.development.js`.
- No Babel in the browser. No Tailwind runtime. Both are build-time now.
- Videos: `preload="none"`, playback armed after `load`, `IntersectionObserver` pauses off-screen, and `videoAllowed()` skips the clip entirely below 900 px / on save-data / 2G-3G.
- Images: `loading="lazy" decoding="async"` below the fold.

## Testing

No automated suite. Serve the repo root (`python3 -m http.server 8765`) and check the three breakpoints by hand: 1440×900, 834×1112, 390×844.

## Gotchas

- `common.js` components use `React.createElement`, not JSX.
- Framer Motion warning suppression in the legacy pages is intentional (the "Each child in a list" filter for the `motion.span` pattern).
- Background videos autoplay muted — the `muted` attribute is required by autoplay policies.
- The black-hole hero requires WebGL; `body.gl-error` falls back to a static poster.
