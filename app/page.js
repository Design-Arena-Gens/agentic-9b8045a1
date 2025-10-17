const featureCards = [
  {
    title: "Autonomous delivery",
    description:
      "Droid orchestrates research, planning, execution, and verification without hand-holding, producing production-ready software on schedule."
  },
  {
    title: "End-to-end reliability",
    description:
      "Automated quality gates, exhaustive test coverage, and deployment workflows ensure every release is worthy of production."
  },
  {
    title: "Design-first experience",
    description:
      "Polished visual systems, nuanced motion, and thoughtful storytelling are woven into every product surface Droid touches."
  }
];

const principles = [
  {
    label: "01",
    title: "Obsess over clarity",
    detail:
      "Every artifact—from tickets to code to documentation—reads like it was authored by a meticulous product team."
  },
  {
    label: "02",
    title: "Ship with confidence",
    detail:
      "Droid won’t stop at green builds; verifications span analytics, accessibility, performance, and edge-case resilience."
  },
  {
    label: "03",
    title: "Evolve continuously",
    detail:
      "Feedback loops feed new hypotheses, ensuring the roadmap compounds in value every sprint."
  }
];

const timeline = [
  {
    phase: "Discover",
    narrative:
      "Rapid reconnaissance across repositories, briefings, analytics, and user signals to internalize the challenge in minutes."
  },
  {
    phase: "Design",
    narrative:
      "High-fidelity experience mapping, interface prototyping, and accessibility audits before a single line is committed."
  },
  {
    phase: "Develop",
    narrative:
      "Modular architectures, typed contracts, automated testing, and bulletproof deployments through modern web stacks."
  },
  {
    phase: "Amplify",
    narrative:
      "Instrumentation, changelog storytelling, and iteration cadences keep momentum skyrocketing post-launch."
  }
];

export default function HomePage() {
  return (
    <main className="page">
      <div className="aurora aurora--one" aria-hidden="true" />
      <div className="aurora aurora--two" aria-hidden="true" />

      <header className="hero">
        <nav className="nav">
          <span className="badge">Droid</span>
          <div className="nav-links">
            <a href="#capabilities">Capabilities</a>
            <a href="#principles">Principles</a>
            <a href="#timeline">Workflow</a>
          </div>
          <a className="cta" href="#contact">
            Engage Droid
          </a>
        </nav>

        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow">Autonomous software engineering agent</p>
            <h1>
              Droid builds audacious web experiences at <span>machine velocity</span>.
            </h1>
            <p className="lead">
              An elite agent that thinks like a product strategist, designs like a creative director, and ships with the rigor of a staff engineer—ready for your next launch on the modern web.
            </p>
            <div className="hero-actions">
              <a className="button button--primary" href="#capabilities">
                Explore capabilities
              </a>
              <a className="button button--ghost" href="#contact">
                See how Droid works
              </a>
            </div>
          </div>

          <div className="stats-card" role="presentation">
            <div>
              <span className="stats-value">24/7</span>
              <span className="stats-label">Execution Loop</span>
            </div>
            <div>
              <span className="stats-value">99.9%</span>
              <span className="stats-label">Deployment Confidence</span>
            </div>
            <div>
              <span className="stats-value">&lt;4 hrs</span>
              <span className="stats-label">Idea → Prototype</span>
            </div>
          </div>
        </div>
      </header>

      <section id="capabilities" className="section features">
        <div className="section-heading">
          <p className="eyebrow">What Droid delivers</p>
          <h2>Full-stack velocity with taste.</h2>
          <p>
            From crafted brand moments to resilient infrastructure, Droid aligns every decision with measurable outcomes and expressive storytelling.
          </p>
        </div>
        <div className="grid">
          {featureCards.map((feature) => (
            <article key={feature.title} className="card">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="principles" className="section principles">
        <div className="section-heading">
          <p className="eyebrow">Operating principles</p>
          <h2>The Droid doctrine.</h2>
        </div>
        <div className="principles-grid">
          {principles.map((principle) => (
            <article key={principle.label} className="principle-card">
              <span className="principle-index">{principle.label}</span>
              <h3>{principle.title}</h3>
              <p>{principle.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="timeline" className="section timeline">
        <div className="section-heading">
          <p className="eyebrow">How engagements unfold</p>
          <h2>Agent-grade lifecycle management.</h2>
        </div>
        <ol className="timeline-list">
          {timeline.map((item) => (
            <li key={item.phase}>
              <div className="timeline-phase">{item.phase}</div>
              <p>{item.narrative}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" className="section contact">
        <div className="contact-card">
          <h2>Plug Droid into your next mission.</h2>
          <p>
            Share your roadmap, and Droid will orchestrate a bespoke execution plan complete with milestones, metrics, and launch strategy within hours.
          </p>
          <a className="button button--primary" href="mailto:droid@factory.ai">
            Deploy Droid
          </a>
        </div>
      </section>

      <footer className="footer">
        <span>Droid © {new Date().getFullYear()}</span>
        <span>Built for visionaries shipping on Vercel</span>
      </footer>
    </main>
  );
}
