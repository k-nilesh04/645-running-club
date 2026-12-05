import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { logoutUser } from "../api/api.js";
import { authChangedEvent, clearAuthSession, isLoggedIn } from "../utils/auth.js";
import { useTheme } from "../theme/ThemeProvider.jsx";

const primaryLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "Our story" },
  { to: "/members", label: "Members" },
  { to: "/runs", label: "Sunday runs" },
  { to: "/membership", label: "Membership" },
  { to: "/faq", label: "FAQ" },
];

function ThemeToggle({ compact = false }) {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === "light" ? "dark" : "light";
  return (
    <button type="button" className={`theme-toggle ${compact ? "theme-toggle--compact" : ""}`} onClick={toggleTheme} aria-label={`Switch to ${nextTheme} theme`} aria-pressed={theme === "dark"} title={`Switch to ${nextTheme} theme`}>
      {theme === "light"
        ? <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>
        : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.3 15.3A8.5 8.5 0 0 1 8.7 3.7 8.5 8.5 0 1 0 20.3 15.3Z"/></svg>}
      <span className="theme-toggle__label">{theme === "light" ? "Light" : "Dark"}</span>
    </button>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loggedIn, setLoggedIn] = useState(isLoggedIn());
  const [currentUser, setCurrentUser] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const syncAuth = () => {
      setLoggedIn(isLoggedIn());
      try { setCurrentUser(JSON.parse(localStorage.getItem("user") || "{}")); } catch { setCurrentUser({}); }
    };
    syncAuth();
    window.addEventListener(authChangedEvent, syncAuth);
    window.addEventListener("storage", syncAuth);
    return () => {
      window.removeEventListener(authChangedEvent, syncAuth);
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const userInitial = (currentUser.name || currentUser.email || "U").trim().charAt(0).toUpperCase();
  const handleLogout = async () => {
    try { await logoutUser(); } catch { /* Expired sessions still need local cleanup. */ }
    finally { clearAuthSession(); closeMenu(); navigate("/", { replace: true }); }
  };
  const navClass = ({ isActive }) => `nav-link whitespace-nowrap px-3 py-2 text-xs font-bold uppercase transition-colors ${isActive ? "is-active" : ""}`;

  return (
    <header className={`site-header sticky top-0 z-50 border-b transition-all duration-300 ${scrolled ? "site-header-scrolled" : ""}`}>
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-5 py-3 sm:px-7 lg:gap-5 lg:px-10">
        <NavLink to="/" onClick={closeMenu} className="flex shrink-0 items-center gap-3" aria-label="645 Run Club home">
          <span className="brand-mark grid h-11 w-11 place-items-center font-display text-lg font-black">645</span>
          <span className="leading-tight"><span className="block font-display text-sm font-bold tracking-wide">RUN CLUB</span><span className="nav-location mt-1 block text-[9px] font-medium uppercase tracking-[.16em]">Dwarka · Delhi</span></span>
        </NavLink>
        <div className="hidden min-w-0 flex-1 items-center justify-center gap-1 xl:flex">
          {primaryLinks.map(link => <NavLink key={link.to} to={link.to} end={link.end} className={navClass}>{link.label}</NavLink>)}
          {loggedIn && currentUser.role === "admin" && <NavLink to="/admin" className={navClass}>Admin</NavLink>}
        </div>
        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <ThemeToggle />
          {loggedIn ? <><NavLink to="/profile" className="profile-avatar" aria-label="Open profile">{userInitial}</NavLink><button type="button" onClick={handleLogout} className="nav-utility">Log out</button></> :
            <><NavLink to="/auth" className="nav-utility">Log in</NavLink><NavLink to="/auth" className="btn-primary !px-5 !py-3 !text-[11px] uppercase">Join the club <span aria-hidden="true">↗</span></NavLink></>}
        </div>
        <div className="flex shrink-0 items-center gap-2 xl:hidden">
          <ThemeToggle compact />
          <button type="button" className="mobile-menu-button grid h-10 w-10 shrink-0 place-items-center" onClick={() => setMenuOpen(open => !open)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation"><span className="text-xl leading-none" aria-hidden="true">{menuOpen ? "×" : "≡"}</span></button>
        </div>
      </nav>
      {menuOpen && <div id="mobile-navigation" className="mobile-menu border-t px-5 pb-5 pt-3 xl:hidden">
        <div className="mx-auto flex max-w-6xl flex-col">
          {primaryLinks.map(link => <NavLink key={link.to} to={link.to} end={link.end} onClick={closeMenu} className={({ isActive }) => `mobile-nav-link border-b py-3 text-sm font-semibold ${isActive ? "is-active" : ""}`}>{link.label}</NavLink>)}
          {loggedIn && currentUser.role === "admin" && <NavLink to="/admin" onClick={closeMenu} className="mobile-nav-link border-b py-3 text-sm">Admin</NavLink>}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
            {loggedIn ? <><NavLink to="/profile" onClick={closeMenu} className="mobile-nav-link">My profile</NavLink><button type="button" onClick={handleLogout} className="nav-utility">Log out</button></> : <><NavLink to="/auth" onClick={closeMenu} className="mobile-nav-link">Log in</NavLink><NavLink to="/auth" onClick={closeMenu} className="mobile-join-link">Join the club →</NavLink></>}
          </div>
        </div>
      </div>}
    </header>
  );
}