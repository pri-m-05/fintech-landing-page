const stats = [
  { value: "$18B+", label: "processed annually" },
  { value: "99.99%", label: "platform uptime" },
  { value: "150+", label: "countries supported" },
];

const features = [
  {
    title: "Instant global payments",
    description:
      "Move money across borders in seconds with transparent FX, smart routing, and real-time settlement.",
  },
  {
    title: "Built-in risk controls",
    description:
      "Protect every transaction with fraud detection, compliance workflows, and configurable approval rules.",
  },
  {
    title: "Unified financial operations",
    description:
      "Manage treasury, payouts, cards, and reconciliation from one secure platform designed for scale.",
  },
];

export default function HomePage() {
  return (
    <main className="shell">
      <section className="hero">
        <div className="badge">NovaPay • Fintech infrastructure</div>
        <div className="hero-grid">
          <div>
            <h1>Modern financial infrastructure for ambitious businesses.</h1>
            <p className="lede">
              Launch faster with a secure platform for payments, treasury, and
              compliance — built to help you scale globally with confidence.
            </p>

            <div className="cta-row">
              <a className="button button-primary" href="#contact">
                Book a demo
              </a>
              <a className="button button-secondary" href="#features">
                Explore features
              </a>
            </div>

            <div className="stats" aria-label="Key platform metrics">
              {stats.map((stat) => (
                <div className="stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="card dashboard-card" aria-label="Platform preview">
            <div className="card-header">
              <span>Live operations</span>
              <span className="status">All systems operational</span>
            </div>
            <div className="metric">
              <span>Monthly volume</span>
              <strong>$2.4M</strong>
            </div>
            <div className="metric">
              <span>Approval rate</span>
              <strong>98.7%</strong>
            </div>
            <div className="metric">
              <span>Average payout time</span>
              <strong>12 sec</strong>
            </div>
          </aside>
        </div>
      </section>

      <section className="panel" id="features">
        <div className="section-heading">
          <div className="badge">Why teams choose NovaPay</div>
          <h2>Everything you need to move money at scale.</h2>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className="card feature-card" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel contact-panel" id="contact">
        <div>
          <div className="badge">Get started</div>
          <h2>Ready to modernize your financial stack?</h2>
          <p>
            Talk to our team about payments, treasury, and compliance solutions
            tailored to your business.
          </p>
        </div>
        <a className="button button-primary" href="mailto:hello@novapay.com">
          hello@novapay.com
        </a>
      </section>
    </main>
  );
}
