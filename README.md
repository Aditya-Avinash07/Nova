# Synthra — landing page

A one-page site for Synthra (AI agency), built around a **real-time 3D
extrusion of the logo** rendered with [`3dsvg`](https://3dsvg.design) on top of
React Three Fiber.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

| script | what it does |
| --- | --- |
| `npm run dev` / `build` / `preview` | Vite |
| `npm run logo` | regenerates the logo SVGs from font outlines |
| `npm run fonts` | re-vendors the webfonts into `public/fonts` |

---

## The logo

The source artwork was a raster image, so the wordmark was rebuilt as real
vector outlines: `tools/gen-logo.mjs` uses `opentype.js` (already present as a
`3dsvg` dependency) to convert "synthra" set in Poppins Bold into path data,
then positions the ornaments against **glyph ink bounds** rather than advance
widths — the sparkle is centred in the true gap between the `h` and the `r`, and
the sage dot in the counter of the terminal `a`.

Running `npm run logo` writes four builds into `src/assets/`:

| file | purpose |
| --- | --- |
| `logo.svg` | full-colour lockup — footer, sharing |
| `logo-wordmark.svg` | tight crop, no subtitle — nav and favicon |
| `logo-mark.svg` | solid wordmark on a square canvas |
| `logo-3d.svg` | **the extrusion build** (see below) |

Adjust size, colour or ornament placement at the top of `tools/gen-logo.mjs`
and re-run — every variant stays in sync.

### Why there is a separate `logo-3d.svg`

`3dsvg` treats an SVG's `fill` as a **boolean** — a path either extrudes or it
doesn't. The colour is discarded and the whole mesh is drawn in the single
`color` prop, so a multi-colour logo cannot stay multi-colour in 3D.

So the extrusion build is one path with `fill-rule="evenodd"`: the ellipse is
the outer contour, every wordmark contour nested inside it becomes a **hole**,
and letter counters nest one level deeper and return to solid. The mark reads
correctly in a single colour because the letters are physically cut through the
pill, exactly like a stencil-cut sign — and the page behind shows through them.

### Swapping in different artwork

Point `<SVG3D svg={...}>` at any SVG string (Vite's `?raw` import). For it to
extrude cleanly:

- **Filled, closed paths.** Strokes do get handled (`pointsToStroke`), but fills
  are far more predictable — outline strokes first.
- **Flatten text to paths.** Live text does not extrude.
- **`fill-rule="evenodd"`** for holes.
- A full-bleed background rect is fine — `3dsvg` detects and drops any shape
  matching the viewBox.

---

## Notes on the 3D

Values that are easy to get wrong, confirmed against the library source:

- `depth` is **normalised**, not pixels — `depth/10 × the artwork's largest
  dimension`, so it is resolution-independent. `1` is already a chunky slab.
- Geometry is auto-scaled so its largest dimension is **4 units**. `zoom` is
  camera distance (default `8`); a wide 2.2:1 mark needs roughly `fov 28 /
  zoom 4.6` to fill the frame without perspective distortion.
- `rotationX` / `rotationY` are **radians**.
- `introDuration` and `resetDelay` are **seconds**.
- `introTo.zoom` should match the `zoom` prop or the camera jumps when the
  intro hands off.
- `cursorOrbit` listens on `window`, but dragging listens on the canvas. That's
  why the hero canvas is `pointer-events: none` — the mark still tracks the
  cursor while the buttons underneath stay clickable.
- Metallic presets (`chrome`, `gold`, `holographic`) render dark, because
  `metalness: 1` has no environment map to reflect. They read best on the dark
  section.

Each `<SVG3D>` is its own WebGL context, so the page deliberately uses only
two: the hero and the material switcher.

---

## Design

Warm editorial — cream paper, coral as the loud voice, sage as the quiet one.
Display type is **Fraunces** (its `SOFT` / `WONK` axes are used on the italics),
body is **Hanken Grotesk**, metadata is **JetBrains Mono**.

Fonts are **self-hosted** in `public/fonts` rather than hot-linked, so there's
no third-party origin on the critical path and the page renders correctly on a
restricted network. `npm run fonts` re-fetches and rewrites `src/fonts.css`.

Scroll reveals (`src/hooks/useReveal.js`) pair an `IntersectionObserver` with a
rAF-throttled scroll sweep. The observer alone is not sufficient: its callbacks
are ordinary tasks that get starved when the main thread is busy — two WebGL
canvases will do it — and a fast scroll past a section could leave it blank
until the user scrolled back. The sweep reveals anything past the fold line
regardless. `prefers-reduced-motion` is honoured throughout.
