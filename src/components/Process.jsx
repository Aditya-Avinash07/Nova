const STEPS = [
  {
    title: "Scope the loop",
    body: "Two weeks. We find the one workflow where automation compounds, and write the eval that defines done before any model is chosen.",
  },
  {
    title: "Build thin, ship early",
    body: "A narrow slice in production behind a flag, with real users and real telemetry. Opinions lose to traffic.",
  },
  {
    title: "Harden",
    body: "Adversarial evals, fallbacks, cost ceilings, and the boring observability that turns a prototype into something on-call can own.",
  },
  {
    title: "Hand over",
    body: "Documented, tested, and yours. We stay on retainer only if you want us to — never because the system can't run without us.",
  },
];

export default function Process() {
  return (
    <section className="section">
      <div className="shell">
        <div className="section__head">
          <span className="label" data-reveal>
            004 — Method
          </span>
          <h2 className="section__title" data-reveal style={{ "--i": 1 }}>
            Four moves, <em>no</em> theatre.
          </h2>
        </div>

        <div className="process">
          {STEPS.map((step, i) => (
            <article className="step" key={step.title} data-reveal style={{ "--i": i }}>
              <span className="step__num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="step__title">{step.title}</h3>
              <p className="step__body">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
