export default function CTA() {
  return (
    <section className="cta" id="contact">
      <div className="shell">
        <h2 className="cta__title" data-reveal>
          Bring us the <em>hard</em> one.
        </h2>
        <p className="cta__sub" data-reveal style={{ "--i": 1 }}>
          The workflow everyone agrees is broken and nobody wants to own. That's
          the conversation we're best at.
        </p>
        <div className="cta__actions" data-reveal style={{ "--i": 2 }}>
          <a className="btn btn--solid" href="mailto:hello@synthra.ai">
            <span className="btn__dot" />
            hello@synthra.ai
          </a>
          <a className="btn btn--ghost" href="#top" style={{ borderColor: "rgba(255,255,255,.45)" }}>
            Back to top
          </a>
        </div>
      </div>
    </section>
  );
}
