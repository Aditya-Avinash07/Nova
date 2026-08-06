import { useRef } from "react";
import { useCountUp } from "../hooks/useReveal.js";

const STATS = [
  { value: 41, suffix: "%", label: "Median reduction in handling time across deployed agents" },
  { value: 12, suffix: "wk", label: "Typical path from kickoff to production traffic" },
  { value: 96, suffix: "%", label: "Answer accuracy held under adversarial eval sets" },
  { value: 30, suffix: "+", label: "Systems shipped and still running in production" },
];

function Stat({ value, suffix, label, index }) {
  const ref = useRef(null);
  useCountUp(ref, value);

  return (
    <div data-reveal style={{ "--i": index }}>
      <div className="stat__value">
        <span ref={ref}>0</span>
        <span className="stat__suffix">{suffix}</span>
      </div>
      <p className="stat__label">{label}</p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="section section--sage" id="work">
      <div className="shell">
        <div className="section__head">
          <span className="label" data-reveal>
            003 — Evidence
          </span>
          <h2 className="section__title" data-reveal style={{ "--i": 1 }}>
            Numbers we'll <em>defend</em> in a room.
          </h2>
        </div>

        <div className="stats">
          {STATS.map((s, i) => (
            <Stat key={s.label} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
