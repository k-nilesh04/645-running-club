import { NavLink } from "react-router-dom";
import PhotoGallery from "../components/PhotoGallery.jsx";
import aboutPhoto from "../clubImage/b.png";

const mission = ["Encourage healthy habits", "Make consistency feel achievable", "Build confidence through movement", "Create friendships across the neighbourhood", "Make room for every pace"];
const vision = ["A stronger running community in Dwarka", "A welcoming place to begin and keep going", "Healthy routines that last beyond Sunday"];

export default function About() {
  return (
    <div className="about-page">
      <section className="about-cover" style={{ "--about-image": `url("${aboutPhoto}")` }}>
        <div className="section relative z-10 py-20 md:py-28">
          <p className="eyebrow">Our story / Dwarka, New Delhi</p>
          <h1 className="about-title mt-6 max-w-5xl font-display font-black uppercase">We run for the<br /><span>feeling.</span> We stay<br />for the people.</h1>
          <p className="mt-8 max-w-xl text-base leading-8 text-white/75">645 Run Club is a community-driven initiative built around a simple Sunday ritual: meet, move, and make a healthier week feel possible.</p>
          <div className="mt-12 flex flex-wrap gap-8 border-t border-white/30 pt-5 text-[10px] font-bold uppercase tracking-[.2em] text-white/65"><span>Every Sunday</span><span>06:15 AM</span><span>Sector 19B Park</span></div>
        </div>
      </section>
      <section id="our-story" className="section">
        <div className="grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="eyebrow">Why we meet</p><h2 className="section-title mt-3">It starts with showing up.</h2></div>
          <div className="max-w-3xl space-y-5 text-sm leading-8 text-offwhite/70">
            <p>Every Sunday morning, runners gather at Dwarka Sector 19B Park to improve their fitness, meet like-minded people and build a routine that lasts. Some arrive with years of running behind them. Others are taking their first steps. Both belong here.</p>
            <p>We keep the format simple: three distance options, one shared meeting point and a community that makes it easier to come back next week.</p>
            <p className="border-l-2 border-primary pl-5 font-display text-2xl font-bold leading-tight text-white">We want to make healthy movement a natural part of everyday life, starting with the neighbourhood around us.</p>
          </div>
        </div>
      </section>
      <section className="about-manifesto">
        <div className="section grid gap-12 lg:grid-cols-2">
          <div><p className="eyebrow">Our vision</p><h2 className="section-title mt-3">A neighbourhood that moves.</h2><ul className="mt-7">{vision.map((item,i)=><li key={item} className="about-list-row"><span>0{i+1}</span>{item}</li>)}</ul></div>
          <div><p className="eyebrow">Our mission</p><h2 className="section-title mt-3">What we practise, every week.</h2><ul className="mt-7">{mission.map((item,i)=><li key={item} className="about-list-row"><span>0{i+1}</span>{item}</li>)}</ul></div>
        </div>
      </section>
      <section className="section !py-8">
        <PhotoGallery />
      </section>
      <section className="section !pt-0">
        <div className="about-invite grid gap-6 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div><p className="eyebrow">There is room beside us</p><h2 className="section-title mt-3 max-w-2xl">Your first run can be this Sunday.</h2><p className="mt-4 max-w-xl text-sm leading-7 text-offwhite/65">Meet at Dwarka Sector 19B Park at 6:15 AM. Choose 3, 5 or 10 kilometres. Start at your own pace.</p></div>
          <NavLink to="/runs" className="btn-primary self-start">Run with 645 ↗</NavLink>
        </div>
      </section>
    </div>
  );
}