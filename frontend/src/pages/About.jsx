import PhotoGallery from "../components/PhotoGallery";

const mission = ["Encourage healthy habits.", "Promote consistency.", "Build confidence.", "Create friendships.", "Spread positivity."];
const vision = ["Create India's strongest running community.", "Become a benchmark for community-driven fitness.", "Turn simple routines into lifelong healthy habits."];

export default function About() {
  return (
    <div>
      <section className="border-b border-black/15 bg-[#e7e2d8]">
        <div className="section !pb-16 !pt-20 md:!pt-28">
          <p className="eyebrow mb-5">A community in Dwarka / Est. by showing up</p>
          <h1 className="max-w-5xl font-display text-6xl font-black uppercase leading-[.82] tracking-tight md:text-8xl lg:text-9xl">We run for<br/>the <span className="text-[#e34f2b]">feeling.</span><br/>We stay for<br/>the people.</h1>
          <p className="mt-8 max-w-xl text-base leading-8 text-[#64665e]">645 Run Club is built around a simple idea: a Sunday morning feels different when you share it. We meet, move and make the habit easier to keep.</p>
          <p className="mt-12 border-t border-black/20 pt-4 text-[10px] font-bold uppercase tracking-[.2em] text-[#77786f]">Every Sunday · 06:15 AM · Dwarka Sector 19B Park</p>
        </div>
      </section>
      <section id="our-story" className="section">
        <div className="grid gap-10 lg:grid-cols-[.65fr_1.35fr]">
          <div><p className="eyebrow">Our story</p><h2 className="section-title mt-3">The first step is the whole point.</h2></div>
          <div className="max-w-3xl space-y-5 text-sm leading-8 text-[#55574f]"><p>645 Run Club is a community-driven initiative that encourages people across age groups to build a healthier lifestyle, one Sunday at a time. Every week, runners meet at Dwarka Sector 19B Park to improve their fitness, meet neighbours and build a routine that lasts.</p><p className="border-l-[3px] border-[#e34f2b] pl-5 font-display text-3xl font-bold uppercase leading-tight text-[#171916]">No pace to prove. Just a promise to show up.</p></div>
        </div>
      </section>
      <section className="border-y border-black/15 bg-[#e7e2d8]">
        <div className="section grid gap-12 lg:grid-cols-2">
          <div><p className="eyebrow">Our vision</p><h2 className="section-title mt-3">What we're working towards.</h2><ul className="mt-7">{vision.map((item,i)=><li key={item} className="flex gap-4 border-b border-black/15 py-4 text-sm text-[#55574f]"><span className="font-display text-lg font-bold text-[#e34f2b]">0{i+1}</span>{item}</li>)}</ul></div>
          <div><p className="eyebrow">Our mission</p><h2 className="section-title mt-3">What we do along the way.</h2><ul className="mt-7">{mission.map((item,i)=><li key={item} className="flex gap-4 border-b border-black/15 py-4 text-sm text-[#55574f]"><span className="font-display text-lg font-bold text-[#e34f2b]">0{i+1}</span>{item}</li>)}</ul></div>
        </div>
      </section>
      <section className="section">
        <div className="mb-8"><p className="eyebrow">The people and the moments</p><h2 className="section-title mt-3">Sunday, in our own words.</h2></div>
        <PhotoGallery/>
      </section>
      <section className="section !pt-0">
        <div className="flex flex-col gap-5 border-y border-black/20 py-8 sm:flex-row sm:items-center sm:justify-between"><div><p className="eyebrow">Your first Sunday</p><h2 className="mt-2 font-display text-4xl font-bold uppercase">Come as you are.</h2><p className="mt-2 text-sm text-[#77786f]">There's room for one more runner.</p></div><a href="/join" className="btn-primary self-start sm:self-auto">Join 645 Run Club ↗</a></div>
      </section>
    </div>
  );
}
