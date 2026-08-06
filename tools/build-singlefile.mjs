/**
 * Bundles the built site into ONE self-contained .html file.
 *
 * Why: a normal Vite build is an HTML file plus separate JS/CSS/font/SVG
 * requests, and browsers block ES-module and font loads over file://. Inlining
 * everything (fonts and SVGs as data: URIs) makes the page openable by
 * double-clicking it, with no server and no network.
 *
 * Run after `npm run build`:  node tools/build-singlefile.mjs
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const OUT = join(ROOT, "dist", "synthra-landing.html");

const b64 = (p) => readFileSync(p).toString("base64");
const svgDataUri = (p) =>
  "data:image/svg+xml;base64," + readFileSync(p).toString("base64");

let html = readFileSync(join(DIST, "index.html"), "utf8");

const assets = readdirSync(join(DIST, "assets"));
const jsName = assets.find((f) => f.endsWith(".js"));
const cssName = assets.find((f) => f.endsWith(".css"));

let js = readFileSync(join(DIST, "assets", jsName), "utf8");
let css = readFileSync(join(DIST, "assets", cssName), "utf8");

// ---------------------------------------------------------------- fonts
// Latin-ext is dropped: the page has no characters that need it, and keeping
// it would add ~250KB of base64 that is never used.
let fontsInlined = 0;
css = css.replace(/@font-face\s*\{[^}]*\}/g, (block) => {
  if (/latin-ext/.test(block)) return "";
  return block.replace(/url\((?:"|')?\/fonts\/([^)"']+)(?:"|')?\)/g, (_, file) => {
    fontsInlined++;
    return `url(data:font/woff2;base64,${b64(join(DIST, "fonts", file))})`;
  });
});

// -------------------------------------------------------- svg references
// Vite rewrites imported SVGs to /assets/<name>-<hash>.svg; swap each for a
// data: URI in both the stylesheet and the JS bundle.
let svgsInlined = 0;
const inlineSvgRefs = (src) =>
  src.replace(/\/assets\/([A-Za-z0-9_-]+\.svg)/g, (match, file) => {
    try {
      const uri = svgDataUri(join(DIST, "assets", file));
      svgsInlined++;
      return uri;
    } catch {
      return match;
    }
  });

css = inlineSvgRefs(css);
js = inlineSvgRefs(js);
html = inlineSvgRefs(html);

// ---------------------------------------------------------------- html
// Preload hints point at files that no longer exist once everything is inline.
html = html.replace(/<link[^>]+rel="preload"[^>]*>\s*/g, "");
html = html.replace(
  new RegExp(`<script[^>]*src="[^"]*${jsName}"[^>]*></script>`),
  () => `<script type="module">\n${js}\n</script>`
);
html = html.replace(
  new RegExp(`<link[^>]*href="[^"]*${cssName}"[^>]*>`),
  () => `<style>\n${css}\n</style>`
);

writeFileSync(OUT, html);

const kb = (n) => `${(n / 1024).toFixed(0)} KB`;
console.log(`inlined ${fontsInlined} fonts, ${svgsInlined} svg refs`);
console.log(`wrote dist/synthra-landing.html  (${kb(Buffer.byteLength(html))})`);

// Fail loudly rather than shipping a file with dangling references.
const dangling = html.match(/(?:src|href|url\()\s*["']?\/(?:assets|fonts)\//g);
if (dangling) {
  console.error(`WARNING: ${dangling.length} unresolved local reference(s) remain`);
  process.exitCode = 1;
}
