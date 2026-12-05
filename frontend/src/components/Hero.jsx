import { NavLink } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero-shell relative isolate overflow-hidden">
      <div className="hero-photo absolute inset-0 -z-20" aria-hidden="true" />
      <div className="hero-overlay absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto grid min-h-[660px] max-w-[1400px] items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[1.15fr_.85fr] lg:px-16 lg:py-24">
        <div className="max-w-4xl">
          <p className="mb-7 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-white/80"><span className="h-px w-10 bg-[#ff8b69]" /> Dwarka, New Delhi <span className="text-white/45">/</span> Every Sunday</p>
          <h1 className="font-display text-6xl font-black uppercase leading-[.82] tracking-[-.035em] text-white sm:text-7xl lg:text-8xl xl:text-[8.5rem]">
            The city<br />is still <span className="text-[#ff987a]">sleeping.</span><br />We're already<br /><span className="text-[#ff987a]">moving.</span>
          </h1>
          <p className="mt-8 max-w-lg text-sm leading-7 text-white/80 sm:text-base">Sunday belongs to the people who show up. Find your pace, meet your neighbours and make a little more room for yourself.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <NavLink to="/join" className="btn-primary">Join the club <span aria-hidden="true">↗</span></NavLink>
            <a href="#sunday-run" className="hero-secondary">See the Sunday ritual <span aria-hidden="true">↓</span></a>
          </div>
          <p className="mt-12 border-t border-white/35 pt-5 text-[10px] font-bold uppercase tracking-[.22em] text-white/70">645 Run Club <span className="mx-2 text-[#ff987a]">/</span> Move together. Every week.</p>
        </div>
        <aside className="hero-plan-card ml-auto w-full max-w-sm p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3"><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#ff987a]">The Sunday call</p><span className="text-[9px] uppercase tracking-[.18em] text-white/65">01 / 52</span></div>
          <p className="mt-9 font-display text-7xl font-black tracking-[-.045em] text-white sm:text-8xl">06:15<span className="ml-2 text-xl font-semibold text-[#ff987a]">AM</span></p>
          <p className="mt-2 text-sm text-white/75">Dwarka Sector 19B Park, New Delhi</p>
          <div className="my-7 h-px bg-white/25" />
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[.2em] text-white/65">Pick your distance</p>
          <div className="grid grid-cols-3 gap-3">
            {["03 KM", "05 KM", "10 KM"].map((distance) => <div key={distance} className="border-l-2 border-[#ff8968] pl-3"><p className="font-display text-2xl font-bold text-white">{distance}</p><p className="mt-1 text-[9px] uppercase tracking-wider text-white/65">Your pace</p></div>)}
          </div>
          <p className="mt-8 border-t border-white/25 pt-4 text-xs leading-6 text-white/75">New to running? Start with 3 KM. Walk breaks are always welcome.</p>
        </aside>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#e34f2b]" />
    </section>
  );
}
