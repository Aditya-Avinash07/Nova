import Sparkle from "./Sparkle.jsx";

const ITEMS = [
  "Applied AI",
  "Agent systems",
  "RAG & retrieval",
  "Evals that mean something",
  "Fine-tuning",
  "Data pipelines",
  "Human-in-the-loop",
];

/** Two identical groups translated -50% — a seamless loop with no JS. */
export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((group) => (
          <div className="marquee__group" key={group}>
            {ITEMS.map((item) => (
              <span className="marquee__item" key={item}>
                {item}
                <Sparkle className="marquee__star" style={{ marginLeft: "1.3rem" }} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
