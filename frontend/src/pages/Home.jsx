import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import FAQ from "../components/FAQ.jsx";
import PhotoGallery from "../components/PhotoGallery.jsx";
import { getCommunityHighlights } from "../api/api.js";

const distances = [
  { value: "03", label: "KM", title: "The easy start", note: "Start where you are. A relaxed route to find your stride.", level: "Beginner friendly", className: "distance-start" },
  { value: "05", label: "KM", title: "Find your rhythm", note: "A little more distance, a steady pace, and a good morning.", level: "Steady pace", className: "distance-middle" },
  { value: "10", label: "KM", title: "Push your limits", note: "For runners ready to stretch their distance and challenge.", level: "Longer distance", className: "distance-long" },
];
const reasons = [
  ["01", "A stronger body", "A weekly reason to move, build stamina and look after your health."],
  ["02", "A clearer head", "Fresh air, a change of pace and a little space before the week begins."],
  ["03", "People who show up", "Familiar faces, new friends and encouragement along the route."],
];

function CommunityHighlights() {
  const [data, setData] = useState(null);
  useEffect(() => {
    let active = true;
    getCommunityHighlights()
      .then(({ data: response }) => { if (active && response.success) setData(response); })
      .catch(() => { if (active) setData(null); });
    return () => { active = false; };
  }, []);
  if (!data) return null;
  const stats = [
    { label: "Runs held this month", value: data.monthly.runsHeld },
    { label: "Runner check-ins", value: data.monthly.runnerCheckIns },
    { label: "People who showed up", value: data.monthly.uniqueRunners },
    { label: "Kilometres hosted", value: data.monthly.routeKmHosted },
  ];
  return (
    <section className="section !py-14">
      <div className="stats-panel p-6 sm:p-9">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="eyebrow">The community in motion</p><h2 className="section-title mt-3">Small steps. Real momentum.</h2></div>
          <p className="text-xs text-white/40">{data.month}</p>
        </div>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat) => <div key={stat.label} className="border-l border-white/20 pl-4"><p className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">{stat.value}</p><p className="mt-2 text-xs leading-5 text-white/50">{stat.label}</p></div>)}
        </div>
        {data.weeklySpotlight?.name && <div className="mt-8 flex flex-col gap-2 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between"><div><p className="eyebrow">This week's shout-out</p><p className="mt-2 font-display text-xl font-semibold text-white">{data.weeklySpotlight.name}</p></div><p className="text-xs text-white/55">Attended {data.weeklySpotlight.checkIns} {data.weeklySpotlight.checkIns === 1 ? "run" : "runs"} this week</p></div>}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div>
      <Hero />

      <section id="sunday-run" className="section scroll-mt-24">
        <div className="ritual-heading grid gap-8 lg:grid-cols-[1fr_.7fr] lg:items-end">
          <div><p className="eyebrow">The Sunday ritual / 06:15</p><h2 className="section-title mt-3 max-w-3xl">A better kind of <span className="text-primary">early.</span></h2></div>
          <p className="max-w-lg text-sm leading-7 text-offwhite/65">The sky is still changing colour when we meet. Some come to train. Some come to clear their heads. Most come back for the people. Beginners are welcome; you do not need to arrive with a pace or a plan.</p>
        </div>
        <div className="ritual-strip mt-10 grid gap-0 border-y border-[var(--club-line)] sm:grid-cols-3">
          <div className="ritual-item p-5 sm:p-7"><p className="eyebrow">When</p><p className="mt-3 font-display text-3xl font-bold text-white">Sunday</p><p className="mt-1 text-sm text-offwhite/55">Every week</p></div>
          <div className="ritual-item p-5 sm:p-7"><p className="eyebrow">Meet-up</p><p className="mt-3 font-display text-3xl font-bold text-white">6:15 <span className="text-primary">AM</span></p><p className="mt-1 text-sm text-offwhite/55">The day starts here</p></div>
          <div className="ritual-item p-5 sm:p-7"><p className="eyebrow">Meeting point</p><p className="mt-3 font-display text-2xl font-bold text-white">Sector 19B Park</p><p className="mt-1 text-sm text-offwhite/55">Dwarka, New Delhi</p></div>
        </div>
      </section>

      <section className="distance-section border-y border-[var(--club-line)]">
        <div className="section">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow">Three ways to get moving</p><h2 className="section-title mt-3">Pick your <span className="text-primary">distance.</span></h2></div><p className="max-w-sm text-sm leading-7 text-offwhite/65">No ranking. No pressure. Choose what feels right this Sunday.</p></div>
          <div className="distance-editorial-grid grid gap-0 lg:grid-cols-3">
            {distances.map((run, index) => <article key={run.value} className={`distance-editorial ${run.className} group relative flex min-h-[330px] flex-col justify-between p-6 sm:p-8`}>
              <div className="flex items-start justify-between gap-4"><span className="font-display text-7xl font-black leading-none tracking-[-.08em] sm:text-8xl">{run.value}<span className="ml-1 text-xl">{run.label}</span></span><span className="mt-2 text-[9px] font-bold uppercase tracking-[.17em]">{run.level}</span></div>
              <div><p className="mb-3 text-[10px] font-bold uppercase tracking-[.2em] opacity-65">0{index + 1} / 03</p><h3 className="font-display text-2xl font-bold">{run.title}</h3><p className="mt-3 max-w-xs text-sm leading-6 opacity-75">{run.note}</p><NavLink to="/runs/register" className="mt-7 inline-flex items-center gap-3 border-t border-current/25 pt-4 text-[10px] font-bold uppercase tracking-[.17em]">Choose this distance <span aria-hidden="true">↗</span></NavLink></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="community-story grid gap-9 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div><p className="eyebrow">Not a race. A rendezvous.</p><h2 className="section-title mt-3 max-w-xl">The miles are better <span className="text-primary">together.</span></h2><p className="mt-6 max-w-lg text-sm leading-7 text-offwhite/65">645 is built around a simple idea: make it easier to keep a promise to yourself. Meet neighbours, find a regular rhythm, cheer for the person beside you, and leave Sunday morning feeling glad you came.</p><div className="mt-7 flex flex-wrap gap-3"><NavLink to="/about" className="btn-outline">Read our story <span aria-hidden="true">↗</span></NavLink><NavLink to="/members" className="inline-flex items-center gap-2 px-3 py-3 text-xs font-bold uppercase tracking-[.12em] text-primary">Meet the community <span aria-hidden="true">↗</span></NavLink></div></div>
          <div className="community-values">
            {reasons.map(([number,title,description])=><article key={number} className="value-editorial grid grid-cols-[48px_1fr] gap-4 border-t border-[var(--club-line)] py-5"><span className="font-display text-sm font-bold text-primary">{number}</span><div><h3 className="font-display text-xl font-bold">{title}</h3><p className="mt-2 max-w-md text-sm leading-6 text-offwhite/60">{description}</p></div></article>)}
          </div>
        </div>
      </section>

      <CommunityHighlights />

      <section className="section !pt-4">
        <PhotoGallery />
        <div className="mt-8 flex flex-col gap-3 border-y border-[var(--club-line)] py-5 sm:flex-row sm:items-center sm:justify-between"><p className="max-w-xl text-sm leading-6 text-offwhite/65">The group is made in moments like these. Come make a few with us.</p><a href="https://instagram.com/645_runclub" target="_blank" rel="noreferrer" className="text-xs font-bold uppercase tracking-[.15em] text-primary transition hover:opacity-70">Find us on Instagram ↗</a></div>
      </section>

      <section className="section !pt-0">
        <div className="benefits-panel grid gap-8 p-7 sm:p-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div><p className="eyebrow">What stays with you</p><h2 className="section-title mt-3 max-w-md">A little more than the kilometres.</h2></div>
          <div className="grid gap-0 sm:grid-cols-2">{["A healthier weekly rhythm","A clearer head before Monday","Motivation that comes from people","Friendships beyond the finish"].map((item,index)=><p key={item} className="flex gap-4 border-t border-white/15 py-4 text-sm text-white/75"><span className="font-display text-sm font-bold text-primary">0{index+1}</span>{item}</p>)}</div>
        </div>
      </section>

      <section className="section !pt-0">
        <div className="location-heading mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow">Find the starting point</p><h2 className="section-title mt-3">Sector 19B. <span className="text-primary">Sunday.</span> 6:15.</h2><p className="mt-2 text-sm text-offwhite/65">Dwarka Sector 19B Park, New Delhi.</p></div><a className="btn-outline self-start" href="https://www.google.com/maps/dir/?api=1&destination=Dwarka+Sector+19B+Park,+New+Delhi" target="_blank" rel="noreferrer">Get directions ↗</a></div>
        <div className="overflow-hidden border-y border-[var(--club-line)] py-2"><div className="relative h-[280px] w-full overflow-hidden sm:h-[390px]"><iframe title="Dwarka Sector 19B Park map" src="https://www.google.com/maps?q=Dwarka+Sector+19B+Park,+New+Delhi&output=embed" className="absolute inset-0 h-full w-full border-0" allowFullScreen loading="lazy" /></div></div>
      </section>

      <section className="section !pt-0">
        <div className="mb-7"><p className="eyebrow">Good to know</p><h2 className="section-title mt-3">First time? Start here.</h2></div>
        <FAQ />
      </section>

      <section className="final-invitation mx-5 mb-16 sm:mx-8 lg:mx-14">
        <div className="grid gap-8 p-7 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <div><p className="eyebrow">Next Sunday is closer than you think</p><h2 className="mt-4 max-w-4xl font-display text-4xl font-black uppercase leading-[.9] tracking-[-.06em] sm:text-6xl">Your next Sunday<br />starts <span>here.</span></h2><p className="mt-5 max-w-lg text-sm leading-7">Meet us at Dwarka Sector 19B Park. Bring water, wear what feels comfortable, and bring yourself.</p></div>
          <div className="flex flex-wrap gap-3"><NavLink to="/runs/register" className="btn-primary">Join the next run ↗</NavLink><NavLink to="/about" className="final-secondary">Our story</NavLink></div>
        </div>
        <div className="final-meta flex flex-wrap justify-between gap-2 border-t border-white/20 px-7 py-4 text-[10px] font-bold uppercase tracking-[.18em] sm:px-12"><span>Every Sunday · 6:15 AM</span><span>Dwarka, New Delhi · 645 Run Club</span></div>
      </section>
    </div>
  );
}