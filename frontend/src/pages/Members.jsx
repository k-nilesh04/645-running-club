import useMembers from "../hooks/useMembers.js";
import MemberCard from "../components/MemberCard.jsx";

export default function Members() {
  const { members, search, setSearch, loading } = useMembers();
  return (
    <section className="section min-h-[60vh]">
      <div className="mb-10 grid gap-8 border-b border-black/15 pb-8 lg:grid-cols-[1fr_320px] lg:items-end">
        <div><p className="eyebrow mb-3">The people behind the miles</p><h1 className="font-display text-6xl font-black uppercase leading-[.85] tracking-tight md:text-8xl">The <span className="text-[#e34f2b]">crew.</span></h1><p className="mt-5 max-w-lg text-sm leading-7 text-[#77786f]">Not a leaderboard. Not a race. Just people who make it easier to keep showing up.</p></div>
        <label className="w-full"><span className="mb-2 block text-[10px] font-bold uppercase tracking-[.18em] text-[#77786f]">Find a runner</span><input type="search" placeholder="Search by name..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full border-0 border-b border-black/25 bg-transparent px-0 py-3 text-sm outline-none focus:border-[#e34f2b]" /></label>
      </div>
      {!loading && <p className="mb-5 text-xs uppercase tracking-[.14em] text-[#77786f]">{members.length} {members.length === 1 ? "member" : "members"}</p>}
      {loading ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{Array.from({length:6}).map((_,i)=><div key={i} className="h-48 animate-pulse border-t-2 border-black/10 bg-black/[.025]"/>)}</div>
      : members.length === 0 ? <div className="border-y border-black/15 py-16 text-center"><p className="font-display text-2xl font-bold uppercase">No runners found</p><p className="mt-2 text-sm text-[#77786f]">Try another name.</p></div>
      : <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">{members.map((member)=><MemberCard key={member._id} member={member}/>)}</div>}
    </section>
  );
}
