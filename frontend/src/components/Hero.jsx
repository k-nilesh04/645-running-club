import { NavLink } from "react-router-dom";
import heroPhoto from "../clubImage/a.png";

export default function Hero() {
  return (
    <section className="hero-shell relative isolate overflow-hidden">
      <div className="hero-photo absolute inset-0 -z-20" style={{ backgroundImage: `url("${heroPhoto}")` }} aria-hidden="true" />
      <div className="hero-overlay absolute inset-0 -z-10" aria-hidden="true" />
      <div className="hero-edition absolute left-5 top-7 z-10 hidden sm:block lg:left-10">
        <span className="block text-[10px] font-bold uppercase tracking-[.28em] text-white/65">Independent running community</span>
        <span className="mt-2 block text-xs uppercase tracking-[.16em] text-white/45">Dwarka · New Delhi / Sunday edition</span>
      </div>
      <div className="mx-auto grid min-h-[690px] max-w-[1440px] items-end gap-10 px-5 pb-14 pt-28 sm:px-8 sm:pb-20 lg:grid-cols-[1fr_320px] lg:px-14">
        <div className="max-w-5xl">
          <p className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.24em] text-white/80">
            <span className="h-2 w-2 rounded-full bg-[var(--club-accent)]" /> Every Sunday · 6:15 AM · Dwarka
          </p>
          <h1 className="hero-title max-w-5xl font-display font-black uppercase text-white">
            The city is<br />still sleeping<span className="hero-period">.</span><br />
            <span className="hero-title-accent">We're already</span><br />
            <span className="hero-title-accent">moving.</span>
          </h1>
          <div className="mt-8 flex flex-col gap-6 border-t border-white/35 pt-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-md text-sm leading-7 text-white/80 sm:text-base">A Sunday morning running club for the people of Dwarka. Three distances, one meeting point, and a reason to get out the door.</p>
            <div className="flex flex-wrap gap-3">
              <NavLink to="/runs/register" className="btn-primary">Come run with us <span aria-hidden="true">↗</span></NavLink>
              <a href="#sunday-run" className="hero-secondary">Discover 645 <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </div>
        <aside className="hero-plan-card relative ml-auto w-full max-w-sm p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-white/25 pb-4">
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-white/65">The weekly ritual</p>
            <span className="text-xs font-bold text-[var(--club-accent)]">01 / 01</span>
          </div>
          <p className="mt-6 font-display text-6xl font-black tracking-[-.07em] text-white">06:15<span className="ml-2 text-xl font-bold text-[var(--club-accent)]">AM</span></p>
          <p className="mt-1 text-xs uppercase tracking-[.14em] text-white/65">Sunday morning · Sector 19B Park</p>
          <div className="my-6 grid grid-cols-3 border-y border-white/20 py-4">
            {["03 KM","05 KM","10 KM"].map((d,i)=><div key={d} className={i===1?"border-x border-white/20 px-2 text-center":"text-center"}><span className="block font-display text-xl font-bold text-white">{d}</span><span className="mt-1 block text-[9px] uppercase tracking-widest text-white/45">{["Start","Steady","Stretch"][i]}</span></div>)}
          </div>
          <p className="text-xs leading-6 text-white/65">No pace pressure. No one left behind. Just show up and move.</p>
        </aside>
      </div>
      <div className="hero-bottomline absolute bottom-0 left-0 right-0 flex justify-between px-5 py-3 text-[9px] font-bold uppercase tracking-[.2em] text-white/60 sm:px-8 lg:px-14">
        <span>645 Run Club</span><span>Good miles. Better mornings.</span><span>01 — 03</span>
      </div>
    </section>
  );
}