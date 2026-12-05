export default function MemberCard({ member }) {
  const initials = (member.name || "")
    .trim().split(/\s+/).filter(Boolean).map((part) => part[0]).join("").slice(0, 2).toUpperCase();

  return (
    <article className="member-card">
      <div className="flex items-center gap-3">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#e34f2b]/40 bg-[#e34f2b]/10 font-display text-lg font-bold text-[#b9361b]">{initials || "645"}</div>
        <div className="min-w-0"><h3 className="truncate font-display text-xl font-bold uppercase text-[#171916]">{member.name}</h3><p className="mt-1 text-xs text-[#77786f]">Member since {member.memberSince}</p></div>
      </div>
      {(member.runsCompleted !== undefined || member.distanceKm !== undefined) && (
        <div className="mt-5 grid grid-cols-2 border-t border-black/10 pt-4">
          {member.runsCompleted !== undefined && <div><p className="font-display text-3xl font-bold">{member.runsCompleted}</p><p className="mt-1 text-[10px] uppercase tracking-wider text-[#77786f]">Runs completed</p></div>}
          {member.distanceKm !== undefined && <div className="border-l border-black/10 pl-4"><p className="font-display text-3xl font-bold">{member.distanceKm}<span className="ml-1 text-sm">km</span></p><p className="mt-1 text-[10px] uppercase tracking-wider text-[#77786f]">Distance covered</p></div>}
        </div>
      )}
    </article>
  );
}
