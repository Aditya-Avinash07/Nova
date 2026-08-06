import { useState } from "react";
import { SVG3D } from "3dsvg";
import logo3d from "../assets/logo-3d.svg?raw";
import { BRAND } from "../brand.js";

/**
 * Live material switcher. Geometry in 3dsvg is memoised on
 * (svgString, depth, smoothness) only, so swapping `material` re-resolves the
 * PBR settings without paying to re-extrude the mesh — the switch is instant.
 */
const MATERIALS = [
  { id: "plastic", label: "Plastic", color: BRAND.coral },
  { id: "chrome", label: "Chrome", color: "#E8E4DF" },
  { id: "gold", label: "Gold", color: "#E8B455" },
  { id: "clay", label: "Clay", color: BRAND.sage },
  { id: "glass", label: "Glass", color: "#CFE0DA" },
  { id: "holographic", label: "Holographic", color: "#F2A5C4" },
];

export default function Showcase() {
  const [active, setActive] = useState(MATERIALS[0]);

  return (
    <section className="section section--ink" id="engine">
      <div className="shell">
        <div className="showcase">
          <div>
            <div className="section__head" style={{ marginBottom: 0 }}>
              <span className="label label--onDark" data-reveal>
                002 — The engine
              </span>
              <h2 className="section__title" data-reveal style={{ "--i": 1 }}>
                One mark, <em>every</em> surface.
              </h2>
              <p className="section__lede" data-reveal style={{ "--i": 2 }}>
                Your identity is not a flat file. We generate real geometry from
                your existing vectors, so the same mark holds up in a keynote, a
                product UI, a title sequence, or a printed spec sheet — without a
                redraw.
              </p>
            </div>

            <div className="showcase__controls" data-reveal style={{ "--i": 3 }}>
              {MATERIALS.map((m) => (
                <button
                  key={m.id}
                  className="chip"
                  aria-pressed={active.id === m.id}
                  onClick={() => setActive(m)}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="showcase__stage" data-reveal="scale">
            <SVG3D
              svg={logo3d}
              depth={0.6}
              smoothness={0.5}
              color={active.color}
              material={active.id}
              fov={30}
              zoom={4.9}
              rotationX={-0.16}
              rotationY={-0.35}
              animate="swing"
              animateSpeed={0.4}
              intro="fade"
              introDuration={1.2}
              cursorOrbit
              orbitStrength={0.1}
              draggable
              resetOnIdle
              resetDelay={2.5}
              shadow={false}
              lightPosition={[4, 6, 6]}
              lightIntensity={1.7}
              ambientIntensity={0.4}
              background="transparent"
            />
            <span className="label label--onDark showcase__hint">
              Drag to orbit — releases back on idle
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
