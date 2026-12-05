import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "Our story" },
  { to: "/members", label: "Members" },
  { to: "/runs", label: "Sunday runs" },
  { to: "/faq", label: "FAQ" },
  { to: "/join", label: "Membership" },
];

export default function Footer() {
  return (
    <footer className="site-footer mt-16 border-t border-white/10">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.4fr_.7fr_1fr] lg:px-14 lg:py-16">
        <div>
          <NavLink to="/" className="inline-flex items-center gap-3"><span className="brand-mark grid h-12 w-12 place-items-center font-display text-xl font-black">645</span><span className="font-display text-xl font-bold uppercase tracking-wide text-white">Run Club<span className="text-primary">.</span></span></NavLink>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">A community built around movement, meaningful connections and the simple joy of showing up. See you on Sunday.</p>
          <a href="https://instagram.com/645_runclub" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-primary transition hover:opacity-70">Follow our journey <span aria-hidden="true">↗</span></a>
        </div>
        <div>
          <p className="eyebrow">Explore</p>
          <ul className="mt-5 space-y-3">{links.map((link) => <li key={link.to}><NavLink to={link.to} className="text-sm text-white/65 transition hover:text-primary">{link.label}</NavLink></li>)}</ul>
        </div>
        <div className="footer-meet-card p-6">
          <p className="eyebrow">Save your Sunday</p>
          <p className="mt-4 font-display text-3xl font-bold text-white">06:15 AM<span className="text-primary">.</span></p>
          <p className="mt-2 text-sm text-white/65">Dwarka Sector 19B Park</p>
          <p className="mt-5 border-t border-white/15 pt-4 text-xs uppercase tracking-[.16em] text-white/50">3 KM · 5 KM · 10 KM</p>
        </div>
      </div>
      <div className="border-t border-white/15"><div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-14"><p>© {new Date().getFullYear()} 645 Run Club</p><div className="flex flex-wrap gap-x-5 gap-y-2"><NavLink to="/privacy" className="hover:text-primary">Privacy</NavLink><NavLink to="/terms" className="hover:text-primary">Terms</NavLink><p>Move together. Feel better. Keep showing up.</p></div></div></div>
    </footer>
  );
}