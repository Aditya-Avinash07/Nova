const CAPS = [
  {
    name: "Agent systems",
    body: "Tool-using agents that operate real software — ticketing, CRM, internal APIs — with guardrails, audit trails and a human on the escalation path.",
    tags: ["Orchestration", "Tooling", "Evals"],
  },
  {
    name: "Retrieval & knowledge",
    body: "Your documents, contracts and tickets made answerable. Hybrid retrieval, reranking, and citations that survive a compliance review.",
    tags: ["RAG", "Vector search", "Citations"],
  },
  {
    name: "Applied research",
    body: "Fine-tunes, distillation and routing that cut cost per task without giving up quality. We publish the eval, not the vibe.",
    tags: ["Fine-tuning", "Benchmarks"],
  },
  {
    name: "Interfaces",
    body: "The part most teams skip. Streaming UI, latency choreography, and failure states that make a probabilistic system feel dependable.",
    tags: ["Product", "Design", "Frontend"],
  },
];

export default function Capabilities() {
  return (
    <section className="section" id="capabilities">
      <div className="shell">
        <div className="section__head">
          <span className="label" data-reveal>
            001 — Capabilities
          </span>
          <h2 className="section__title" data-reveal style={{ "--i": 1 }}>
            We take the <em>unglamorous</em> half of the problem.
          </h2>
          <p className="section__lede" data-reveal style={{ "--i": 2 }}>
            Anyone can demo a model. The work is everything around it: retrieval
            that stays fresh, evals that catch regressions, and interfaces people
            actually trust on a Tuesday afternoon.
          </p>
        </div>

        <div className="caps">
          {CAPS.map((cap, i) => (
            <article className="cap" key={cap.name} data-reveal style={{ "--i": i }}>
              <span className="cap__num">{String(i + 1).padStart(3, "0")}</span>
              <h3 className="cap__name">{cap.name}</h3>
              <p className="cap__body">{cap.body}</p>
              <div className="cap__tags">
                {cap.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
