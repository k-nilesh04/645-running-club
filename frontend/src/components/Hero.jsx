import { NavLink } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero-shell relative isolate overflow-hidden">
      <div className="hero-photo absolute inset-0 -z-20" aria-hidden="true" />
      <div className="hero-overlay absolute inset-0 -z-10" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-10 right-8 -z-0 hidden font-display text-[11rem] font-black leading-none tracking-[-.1em] text-white/[.08] xl:block" aria-hidden="true">645</div>
      <div className="mx-auto grid min-h-[680px] max-w-7xl items-end gap-12 px-5 pb-16 pt-28 sm:px-7 lg:grid-cols-[1.2fr_.8fr] lg:px-10 lg:pb-20">
        <div className="max-w-4xl">
          <div className="mb-8 flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-[.22em] text-white/85">
            <span className="inline-block h-2 w-2 bg-[#e6532f]" />
            Independent running community
            <span className="hidden h-px w-10 bg-white/45 sm:block" />
            Dwarka · New Delhi
          </div>
          <h1 className="font-display text-6xl font-extrabold leading-[.86] tracking-[-.075em] text-white sm:text-7xl lg:text-[6.8rem] xl:text-[7.6rem]">
            THE CITY<br />IS STILL<br /><span className="text-[#ff9a7d]">SLEEPING.</span>
            <span className="mt-2 block text-[.52em] tracking-[-.045em] text-white">WE’RE ALREADY MOVING.</span>
          </h1>
          <div className="mt-9 flex flex-col gap-6 border-t border-white/35 pt-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-md text-sm leading-7 text-white/80 sm:text-base">Six fifteen. Sunday morning. A few familiar faces, a few new ones, and the kind of start that stays with you all week.</p>
            <div className="flex flex-wrap gap-3">
              <NavLink to="/join" className="btn-primary">Find your Sunday <span aria-hidden="true">↗</span></NavLink>
              <a href="#sunday-run" className="hero-secondary">The ritual <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-8 gap-y-2 text-[10px] font-bold uppercase tracking-[.18em] text-white/65">
            <span>03 / 05 / 10 KM</span><span>Every Sunday</span><span>06:15 AM</span>
          </div>
        </div>
        <aside className="hero-plan-card ml-auto w-full max-w-sm p-6 sm:p-7">
          <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#ff9a7d]">The weekly meet-up</p>
          <p className="mt-5 font-display text-6xl font-extrabold tracking-[-.07em] text-white sm:text-7xl">06:15<span className="ml-2 text-xl font-bold text-[#ff9a7d]">AM</span></p>
          <div className="my-6 h-px bg-white/30" />
          <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 text-sm">
            <span className="text-white/45">WHEN</span><span className="font-semibold text-white">Every Sunday</span>
            <span className="text-white/45">WHERE</span><span className="font-semibold text-white">Sector 19B Park, Dwarka</span>
            <span className="text-white/45">DISTANCE</span><span className="font-semibold text-white">3 / 5 / 10 KM</span>
          </div>
          <p className="mt-6 border-t border-white/25 pt-4 text-xs leading-6 text-white/70">No pace test. No one left behind. Just show up.</p>
        </aside>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#e6532f]" />
    </section>
  );
}