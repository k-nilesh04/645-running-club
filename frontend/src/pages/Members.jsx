import useMembers from "../hooks/useMembers.js";
import MemberCard from "../components/MemberCard.jsx";

export default function Members() {
  const { members, search, setSearch, loading } = useMembers();

  return (
    <section className="section min-h-[60vh]">
      <div className="mb-12 grid gap-6 border-b border-[var(--club-line)] pb-8 lg:grid-cols-[1fr_.65fr] lg:items-end">
        <div><p className="eyebrow">The people behind the miles</p><h1 className="mt-4 font-display text-5xl font-black uppercase leading-[.9] tracking-[-.06em] sm:text-7xl">The 645<br /><span className="text-primary">community.</span></h1></div>
        <div><p className="max-w-lg text-sm leading-7 text-offwhite/65">Meet the people who make Sunday mornings worth getting up for. When public profiles are available, you can find runners here.</p>{members.length > 0 && <label className="mt-6 block"><span className="sr-only">Search members</span><input type="search" value={search} onChange={(event)=>setSearch(event.target.value)} placeholder="Search members by name…" className="w-full border border-[var(--club-line)] bg-transparent px-4 py-3 text-sm outline-none focus:border-primary" /></label>}</div>
      </div>
      {loading ? <p className="py-12 text-center text-sm text-offwhite/55">Loading members…</p> : members.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{members.map(member=><MemberCard key={member._id} member={member} />)}</div> : (
        <div className="member-empty py-16 sm:py-24">
          <p className="eyebrow">Directory update</p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold uppercase leading-tight sm:text-5xl">The best way to meet us is still in person.</h2>
          <p className="mt-5 max-w-lg text-sm leading-7 text-offwhite/65">Our online directory is being prepared. You can still meet the community in person — first-timers and every pace are welcome.</p>
          <p className="mt-6 font-display text-xl font-bold">Sunday · 6:15 AM · Dwarka Sector 19B Park</p><div className="mt-7 flex flex-wrap gap-3"><a className="btn-primary" href="/runs">See the Sunday run</a><a className="btn-outline" href="/about">Get to know us</a></div>
        </div>
      )}
    </section>
  );
}