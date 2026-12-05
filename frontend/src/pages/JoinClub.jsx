import SubscriptionCard from "../components/SubscriptionCard";

const JoinClub = () => (
  <div className="membership-page">
    <section id="subscribe" className="section">
      <div className="membership-heading mb-12 grid gap-6 border-b border-[var(--club-line)] pb-9 lg:grid-cols-[1fr_.65fr] lg:items-end">
        <div><p className="eyebrow">Support the community</p><h1 className="mt-4 max-w-3xl font-display text-5xl font-black uppercase leading-[.9] tracking-[-.06em] sm:text-7xl">Make room<br />for <span className="text-primary">more.</span></h1></div>
        <p className="max-w-lg text-sm leading-7 text-offwhite/65">Sunday runs are open to everyone. Membership is an optional way to support the club and access the benefits shown below. Review the current plan details before payment.</p>
      </div>
      <SubscriptionCard />
    </section>
  </div>
);

export default JoinClub;
