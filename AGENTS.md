# AGENTS.md

## Project Overview

Static personal portfolio website ("麦克斯韦妖 · 极客自我介绍"). No build tools, no package manager, no bundler — just HTML/CSS/JS served directly.

## Critical Load Order

Every HTML page must load assets in this exact order:

1. `css/style.css`
2. `load_source/lib/tailwindcss.js` (before config.js)
3. `load_source/lib/react.development.js`
4. `load_source/lib/react-dom.development.js`
5. `load_source/lib/framer-motion.js` + `window.Motion = window.Motion || window.FramerMotion;`
6. `js/config.js` (must come after Tailwind)
7. `js/common.js`
8. `load_source/lib/babel.min.js` (last)

**Why**: Tailwind config must be applied before React renders. Babel must be last because it compiles `<script type="text/babel">` blocks on load.

## Architecture

- **All libraries are vendored locally** in `load_source/lib/`. Never reference CDN URLs.
- **`js/config.js`**: Defines `window.tailwindConfig`, `window.navItems`, `window.libPath`, `window.videoPath`. Nav items drive the shared Navbar.
- **`js/common.js`**: Shared React components (`Navbar`, `BlurText`, `FadingVideo`, icons) using `React.createElement` syntax (not JSX). These are loaded by all pages.
- **`css/style.css`**: Custom CSS classes — `liquid-glass`, `tech-card`, `code-block`, `section-title`, `formula`, `tag`, `vuln-badge`, `cve-id`, `timeline`, `method-step`. Used across all content pages.
- **`load_source/fonts/`**: Self-hosted Google Fonts (Instrument Serif, Barlow). Import via `google-fonts.css`.
- **`load_source/videos/`**: Background video assets (`hero-bg.mp4`, `capabilities-bg.mp4`).

## Code Conventions

- **Shared components** in `common.js` use `React.createElement` (no JSX, no Babel).
- **Page-specific code** in HTML files uses JSX inside `<script type="text/babel" data-presets="react">` — Babel compiles this at runtime.
- **Framer Motion** is accessed as `window.Motion.motion` (the alias line handles version differences).
- **All state** goes through `window.*` globals — there is no module system.
- **Navigation**: Add new pages by appending to `window.navItems` in `js/config.js`.
- **Tailwind**: Configured via `window.tailwindConfig` in `js/config.js`. Custom fonts: `font-heading` (Instrument Serif), `font-body` (Barlow).

## Adding a New Page

1. Create `<name>.html` in root directory.
2. Copy the `<head>` block from any existing page (same load sequence).
3. Add nav entry in `js/config.js` → `window.navItems`.
4. Use `<script type="text/babel">` for page logic.
5. Access shared components from `window.*` (Navbar, FadeUp, BlurText, FadingVideo, icons).

## Testing

No automated tests. Open HTML files directly in browser. The site is fully client-side — no server required.

## Gotchas

- `common.js` components use `React.createElement`, not JSX — do not switch them to JSX without Babel in the same file.
- Framer Motion warning suppression is intentional (line 47-49 of `index.html`) — the "Each child in a list" console.error filter is needed for the motion.span pattern.
- All background videos autoplay muted — browser autoplay policies require the `muted` attribute.
