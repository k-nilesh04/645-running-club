export default function MemberCard({ member }) {
  const initials = (member.name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="member-editorial border-y border-[var(--club-line)] py-5 transition-colors hover:border-[var(--club-accent)]">
      <div className="flex items-center gap-3">
        {member.profilePicture ? <img src={member.profilePicture} alt="" className="h-12 w-12 shrink-0 rounded-full object-cover" loading="lazy" /> : <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--club-line)] text-sm font-bold">{initials || "645"}</div>}
        <div className="min-w-0"><h3 className="truncate font-display font-semibold">{member.name}</h3>{member.memberSince && <p className="mt-1 text-xs text-offwhite/45">Member since {member.memberSince}</p>}</div>
      </div>
      {(Number.isFinite(member.runsCompleted) || Number.isFinite(member.distanceKm)) && <div className="mt-5 grid grid-cols-2 border-t border-[var(--club-line)] pt-4">
        {Number.isFinite(member.runsCompleted) && <div><p className="font-display text-xl font-bold">{member.runsCompleted}</p><p className="mt-1 text-xs text-offwhite/45">Runs completed</p></div>}
        {Number.isFinite(member.distanceKm) && <div className="border-l border-[var(--club-line)] pl-4"><p className="font-display text-xl font-bold">{member.distanceKm} <span className="text-xs font-normal text-offwhite/45">km</span></p><p className="mt-1 text-xs text-offwhite/45">Distance covered</p></div>}
      </div>}
    </article>
  );
}