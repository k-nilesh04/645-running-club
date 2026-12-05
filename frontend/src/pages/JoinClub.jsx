import SubscriptionCard from "../components/SubscriptionCard";

const benefits = [
  { number: "01", title: "Sunday runs", description: "Make the weekly miles, meet the crew, and keep the Sunday ritual going.", icon: "↗" },
  { number: "02", title: "Fitness tracking", description: "Keep your progress in view and give every kilometre a little more purpose.", icon: "⌁" },
  { number: "03", title: "Weekly challenges", description: "Fresh goals and friendly motivation to help you keep showing up.", icon: "✳" },
  { number: "04", title: "Community support", description: "Back the people, energy, and shared experiences that make this club.", icon: "◎" },
];

const JoinClub = () => (
  <div className="membership-page membership-refresh">
    <section className="membership-hero section">
      <div className="membership-hero-copy">
        <div className="membership-kicker"><span className="membership-kicker-dot" /> THE 645 MEMBERSHIP</div>
        <h1 className="membership-display">More miles.<br /><span>More moments.</span></h1>
        <p className="membership-lede">A little support goes a long way. Back the community that gets you out the door, keeps you moving, and makes every Sunday feel like a fresh start.</p>
        <div className="membership-hero-actions">
          <a href="#membership-plan" className="btn-primary">Explore membership <span aria-hidden="true">↘</span></a>
          <span className="membership-open-note"><span aria-hidden="true">✳</span> Sunday runs are open to everyone</span>
        </div>
      </div>

      <div className="membership-hero-art" aria-label="645 Run Club monthly membership costs 99 rupees">
        <div className="membership-art-orbit membership-art-orbit-one" />
        <div className="membership-art-orbit membership-art-orbit-two" />
        <div className="membership-art-stamp">MOVE<br />TOGETHER</div>
        <div className="membership-price-ticket">
          <span className="membership-ticket-label">OPTIONAL CLUB SUPPORT</span>
          <div className="membership-ticket-price"><span>₹</span>99</div>
          <span className="membership-ticket-period">PER MONTH</span>
          <div className="membership-ticket-rule" />
          <div className="membership-ticket-foot"><span>645 RUN CLUB</span><span>DWARKA · DELHI</span></div>
        </div>
        <span className="membership-art-caption">GOOD PEOPLE. GOOD MILES. GOOD ENERGY.</span>
      </div>
    </section>

    <section className="membership-benefits-section section">
      <div className="membership-section-heading">
        <div><p className="eyebrow">WHAT COMES WITH IT</p><h2 className="membership-section-title">Small plan.<br /><span>Big club energy.</span></h2></div>
        <p>Membership is optional. The welcome is not. Here’s what your support helps you be part of.</p>
      </div>
      <div className="membership-benefit-grid">
        {benefits.map((benefit) => (
          <article className="membership-benefit-card" key={benefit.number}>
            <div className="membership-benefit-top"><span>{benefit.number}</span><span className="membership-benefit-icon" aria-hidden="true">{benefit.icon}</span></div>
            <h3>{benefit.title}</h3>
            <p>{benefit.description}</p>
          </article>
        ))}
      </div>
    </section>

    <section id="membership-plan" className="membership-plan-section section">
      <div className="membership-plan-intro">
        <p className="eyebrow">YOUR NEXT STEP</p>
        <h2 className="membership-section-title">Make it official.<br /><span>Keep it moving.</span></h2>
        <p>Choose your T-shirt size, sign in, and continue to secure checkout. Your membership is just ₹99 per month.</p>
        <div className="membership-swag-note"><span className="membership-swag-icon">✳</span><div><strong>A little club identity.</strong><span>Running T-shirt, wrist band, and more club swag.</span></div></div>
        <div className="membership-trust-line"><span>✓</span> Secure checkout powered by Razorpay</div>
      </div>
      <div className="membership-checkout-wrap">
        <div className="membership-checkout-heading"><span>645 / MEMBERSHIP</span><span className="membership-checkout-status"><i /> MONTHLY PLAN</span></div>
        <SubscriptionCard />
        <p className="membership-checkout-footnote">No membership required to join our regular Sunday runs.</p>
      </div>
    </section>

    <section className="membership-last-call">
      <div><p className="eyebrow">SEE YOU OUT THERE</p><h2>Same city. Same Sunday.<br /><span>More reasons to show up.</span></h2></div>
      <a href="https://instagram.com/645_runclub" target="_blank" rel="noreferrer" className="btn-outline">Follow the crew <span aria-hidden="true">↗</span></a>
    </section>
  </div>
);

export default JoinClub;
