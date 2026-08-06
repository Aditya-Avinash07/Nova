import { SVG3D } from "3dsvg";
import logo3d from "../assets/logo-3d.svg?raw";
import { BRAND } from "../brand.js";

/**
 * The hero. Two lines of display type sit at z-index 1; the extruded mark sits
 * at z-index 2 and overlaps them, so the headline reads *behind* the object and
 * peeks through the letterforms knocked out of the pill.
 *
 * The canvas is pointer-events:none on purpose — 3dsvg's cursorOrbit listens on
 * `window`, so the mark still tracks the cursor while the CTAs underneath stay
 * clickable.
 */
export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__rings" aria-hidden="true">
        <span className="hero__ring" />
        <span className="hero__ring" />
        <span className="hero__ring" />
        <span className="hero__ring" />
      </div>

      <div className="hero__inner">
        <div className="hero__type">
          <h1 className="hero__headline">
            <span className="hero__line hero__line--a">Intelligence</span>
            {/* Reserved band the mark sits in. Sized just under the mark's
                height so it overlaps the inner edge of each line rather than
                burying either one. */}
            <span className="hero__slot" aria-hidden="true" />
            <span className="hero__line hero__line--b">
              that <em>ships</em>
            </span>
          </h1>

          <div className="hero__stage">
          <SVG3D
            svg={logo3d}
            depth={0.7}
            smoothness={0.45}
            /* Rendered a stop deeper than brand coral: a single directional
               light with no IBL lifts the lit faces, landing the top face on
               #F97F7F rather than blowing past it. */
            color={BRAND.coralDeep}
            material="plastic"
            metalness={0.05}
            roughness={0.46}
            fov={28}
            zoom={4.6}
            /* Enough three-quarter to show the extruded edge, not so much that
               the wordmark foreshortens out of legibility. */
            rotationX={-0.11}
            rotationY={0.2}
            animate="float"
            animateSpeed={0.5}
            intro="zoom"
            introDuration={1.8}
            introFrom={{ zoom: 9, opacity: 0 }}
            introTo={{ zoom: 4.6, opacity: 1 }}
            cursorOrbit
            orbitStrength={0.13}
            draggable={false}
            shadow={false}
            lightPosition={[-4, 6.5, 6]}
            lightIntensity={1.5}
            ambientIntensity={0.5}
            background="transparent"
          />
          </div>
        </div>

        <p className="hero__sub">
          Synthra is an AI agency. We design, build and operate the systems that
          do real work inside your business — not demos that die in a slide deck.
        </p>

        <div className="hero__actions">
          <a className="btn btn--solid" href="#contact">
            <span className="btn__dot" />
            Start a project
          </a>
          <a className="btn btn--ghost" href="#work">
            See how we work
          </a>
        </div>
      </div>

      <div className="hero__foot">
        <span className="label">Est. 2021 — Remote / Bengaluru</span>
        <span className="label">Scroll ↓</span>
      </div>
    </section>
  );
}
