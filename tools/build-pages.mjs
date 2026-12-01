#!/usr/bin/env node
/**
 * Precompile the legacy pages' inline JSX.
 *
 * The six React pages used to ship babel.min.js (3.1 MB) and compile
 * `<script type="text/babel">` in the browser on every visit. The sources now
 * live in src/pages/*.jsx and are compiled here into js/pages/*.js.
 *
 *   node tools/build-pages.mjs
 */
import { createRequire } from "node:module";
import { readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { join, basename } from "node:path";

// Babel lives outside the repo: this is a static GitHub Pages site and we do
// not want a node_modules folder in it. Point BABEL_HOME at an install, e.g.
//   npm i --prefix /tmp/babelbuild @babel/core @babel/preset-react
const BABEL_HOME = process.env.BABEL_HOME || "/tmp/babelbuild/node_modules";
const require = createRequire(join(BABEL_HOME, "noop.js"));
const { transformFileSync } = require("@babel/core");

const SRC = "src/pages";
const OUT = "js/pages";
mkdirSync(OUT, { recursive: true });

const files = readdirSync(SRC).filter((f) => f.endsWith(".jsx"));
for (const file of files) {
  const { code } = transformFileSync(join(SRC, file), {
    presets: [["@babel/preset-react", { runtime: "classic" }]],
    babelrc: false,
    configFile: false,
    comments: false,
    compact: false,
  });
  const target = join(OUT, basename(file, ".jsx") + ".js");
  writeFileSync(target, `/* generated from ${SRC}/${file} — do not edit */\n${code}\n`);
  console.log(`${target}  ${(code.length / 1024).toFixed(1)} KB`);
}
