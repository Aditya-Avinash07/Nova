/**
 * Generates the Synthra logo as clean vector SVG.
 *
 * Outputs:
 *   logo.svg      - faithful full-colour lockup (nav, footer, favicon)
 *   logo-3d.svg   - monochrome, extrusion-optimised: ellipse with the wordmark
 *                   knocked THROUGH it (fill-rule="evenodd"), so the mark still
 *                   reads when 3dsvg renders every shape in a single colour.
 *   logo-mark.svg - wordmark alone, solid.
 */
import opentype from "opentype.js";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const HERE = dirname(fileURLToPath(import.meta.url));
const FONTS = join(HERE, "fonts");
const OUT = join(HERE, "..", "src", "assets");

const CORAL = "#F97F7F";
const CREAM = "#FFFFFF";
const SAGE = "#B3C5AF";

// ---------------------------------------------------------------- canvas
// Ratios lifted from the source artwork: ellipse ~2.8:1, wordmark ~76% of
// the ellipse width, subtitle ~28%.
const W = 1240;
const H = 560;
const CX = W / 2;
const CY = H / 2;
const RX = 590;
const RY = 212;

const bold = opentype.loadSync(join(FONTS, "Poppins-Bold.ttf"));
const medium = opentype.loadSync(join(FONTS, "Poppins-Medium.ttf"));

const upm = bold.unitsPerEm;
const xHeightUnits = bold.tables.os2.sxHeight ?? 0.548 * upm;

// ---------------------------------------------------------------- wordmark
const WORD = "synthra";
const TARGET_WORD_W = RX * 2 * 0.76;

// Solve the size that hits the target width (advance scales linearly).
const probe = bold.getAdvanceWidth(WORD, 100);
const WORD_SIZE = Math.round((TARGET_WORD_W / probe) * 100);

const wordWidth = bold.getAdvanceWidth(WORD, WORD_SIZE);
const wordX = CX - wordWidth / 2;
const wordBaseline = CY + 52;

const xHeight = (xHeightUnits / upm) * WORD_SIZE;
const midX = wordBaseline - xHeight / 2;

const wordD = bold.getPath(WORD, wordX, wordBaseline, WORD_SIZE).toPathData(2);

// ---------------------------------------------------------------- subtitle
const SUB = "AI AGENCY";
const SUB_SIZE = 48;
const TRACKING = 11;

function trackedPath(font, text, size, tracking, centerX, baseline) {
  let total = 0;
  for (const ch of text) total += font.getAdvanceWidth(ch, size) + tracking;
  total -= tracking;

  let x = centerX - total / 2;
  const parts = [];
  for (const ch of text) {
    if (ch !== " ") parts.push(font.getPath(ch, x, baseline, size).toPathData(2));
    x += font.getAdvanceWidth(ch, size) + tracking;
  }
  return { d: parts.join(" "), width: total };
}

const sub = trackedPath(medium, SUB, SUB_SIZE, TRACKING, CX, CY + 148);

// ------------------------------------------------------- glyph ink bounds
// Walk the word accumulating advances so we can place ornaments against real
// ink extents rather than advance widths (which include side bearings).
function inkBounds(font, text, size, originX) {
  const out = [];
  let x = 0;
  for (const ch of text) {
    const bb = font.getPath(ch, x, 0, size).getBoundingBox();
    out.push({ ch, x1: originX + bb.x1, x2: originX + bb.x2 });
    x += font.getAdvanceWidth(ch, size);
  }
  return out;
}

const ink = inkBounds(bold, WORD, WORD_SIZE, wordX);
const inkOf = (i) => ink[i];

// ---------------------------------------------------------------- sparkle
// Four-point concave star. Deep waist = sharp, star-like points.
function sparkle(cx, cy, r, waist = 0.2) {
  const w = r * waist;
  return [
    `M${cx.toFixed(2)},${(cy - r).toFixed(2)}`,
    `C${(cx + w).toFixed(2)},${(cy - w).toFixed(2)} ${(cx + w).toFixed(2)},${(cy - w).toFixed(2)} ${(cx + r).toFixed(2)},${cy.toFixed(2)}`,
    `C${(cx + w).toFixed(2)},${(cy + w).toFixed(2)} ${(cx + w).toFixed(2)},${(cy + w).toFixed(2)} ${cx.toFixed(2)},${(cy + r).toFixed(2)}`,
    `C${(cx - w).toFixed(2)},${(cy + w).toFixed(2)} ${(cx - w).toFixed(2)},${(cy + w).toFixed(2)} ${(cx - r).toFixed(2)},${cy.toFixed(2)}`,
    `C${(cx - w).toFixed(2)},${(cy - w).toFixed(2)} ${(cx - w).toFixed(2)},${(cy - w).toFixed(2)} ${cx.toFixed(2)},${(cy - r).toFixed(2)}`,
    "Z",
  ].join(" ");
}

// Centred in the true ink gap between the 'h' and the 'r'. A tight waist keeps
// the points thin where they cross the stems, so both letters stay legible.
const hIsland = inkOf(4);
const rIsland = inkOf(5);
const sparkleX = (hIsland.x2 + rIsland.x1) / 2;
const sparkleY = midX;
const sparkleR = xHeight * 0.4;
const sparkleD = sparkle(sparkleX, sparkleY, sparkleR, 0.11);

// ---------------------------------------------------------------- sage dot
// Poppins' 'a' is a bowl with a stem on the right, so the counter sits left of
// the glyph's ink centre.
const aIsland = inkOf(6);
const dotX = aIsland.x1 + (aIsland.x2 - aIsland.x1) * 0.42;
const dotY = midX;
const dotR = xHeight * 0.25;

// ---------------------------------------------------------------- outputs
const ellipseD = [
  `M${CX - RX},${CY}`,
  `a${RX},${RY} 0 1,0 ${RX * 2},0`,
  `a${RX},${RY} 0 1,0 ${-RX * 2},0`,
  "Z",
].join(" ");

const flat = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <title>Synthra — AI Agency</title>
  <path d="${ellipseD}" fill="${CREAM}"/>
  <path d="${wordD}" fill="${CORAL}"/>
  <circle cx="${dotX.toFixed(2)}" cy="${dotY.toFixed(2)}" r="${dotR.toFixed(2)}" fill="${SAGE}"/>
  <path d="${sparkleD}" fill="${CREAM}"/>
  <path d="${sub.d}" fill="${SAGE}"/>
</svg>
`;

// Extrusion build. One path, even-odd: the ellipse is the outer contour and
// every wordmark contour nested inside it becomes a hole. Letter counters nest
// one level deeper and return to solid — exactly how a stencil-cut sign reads.
const stencil = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <title>Synthra — extrusion build</title>
  <path fill="${CORAL}" fill-rule="evenodd" d="${ellipseD} ${wordD} ${sparkleD}"/>
</svg>
`;

const markOnly = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <title>Synthra — wordmark</title>
  <path fill="${CORAL}" fill-rule="evenodd" d="${wordD}"/>
  <path fill="${CORAL}" d="${sparkleD}"/>
</svg>
`;

// Tightly-cropped wordmark. The full lockup goes illegible below ~60px tall
// because the subtitle collapses, so small placements (nav, favicon) get their
// own crop with the ink boxed exactly.
const wordBox = bold.getPath(WORD, wordX, wordBaseline, WORD_SIZE).getBoundingBox();
const PAD = 14;
const cropX = wordBox.x1 - PAD;
const cropY = wordBox.y1 - PAD;
const cropW = wordBox.x2 - wordBox.x1 + PAD * 2;
const cropH = wordBox.y2 - wordBox.y1 + PAD * 2;

const wordmark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${cropX.toFixed(2)} ${cropY.toFixed(2)} ${cropW.toFixed(2)} ${cropH.toFixed(2)}" width="${cropW.toFixed(0)}" height="${cropH.toFixed(0)}">
  <title>Synthra</title>
  <path fill="${CORAL}" fill-rule="evenodd" d="${wordD}"/>
  <circle cx="${dotX.toFixed(2)}" cy="${dotY.toFixed(2)}" r="${dotR.toFixed(2)}" fill="${SAGE}"/>
  <path fill="${CREAM}" d="${sparkleD}"/>
</svg>
`;

writeFileSync(join(OUT, "logo.svg"), flat);
writeFileSync(join(OUT, "logo-3d.svg"), stencil);
writeFileSync(join(OUT, "logo-mark.svg"), markOnly);
writeFileSync(join(OUT, "logo-wordmark.svg"), wordmark);
console.log(`wordmark crop ${cropW.toFixed(0)}x${cropH.toFixed(0)}`);

console.log(`word size ${WORD_SIZE}  width ${wordWidth.toFixed(1)} / ellipse ${(RX * 2).toFixed(0)}`);
console.log(`x-height ${xHeight.toFixed(1)}  midline y ${midX.toFixed(1)}`);
console.log(`subtitle width ${sub.width.toFixed(1)}`);
console.log(`sparkle  (${sparkleX.toFixed(1)}, ${sparkleY.toFixed(1)}) r=${sparkleR.toFixed(1)}`);
console.log(`sage dot (${dotX.toFixed(1)}, ${dotY.toFixed(1)}) r=${dotR.toFixed(1)}`);
