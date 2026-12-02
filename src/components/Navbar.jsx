import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "../content/siteConfig.js";
import Logo from "./Logo.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { club, college, nav } = siteConfig;

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={`nav ${scrolled || open ? "nav--solid" : ""}`}>
      <div className="nav__inner container">
        <Link to="/" className="nav__brand" aria-label={`${club.name} home`}>
          <Logo size={42} />
          <span className="nav__brandtext">
            <span className="nav__college">{college.name}</span>
            <span className="nav__club mono">{club.shortName}</span>
          </span>
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} className={({ isActive }) => `nav__link ${isActive ? "is-active" : ""}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav__actions">
          <ThemeToggle />
          <Link to="/register" className="btn btn--primary btn--sm nav__cta">
            Register <ArrowUpRight size={16} />
          </Link>
          <button type="button" className="icon-btn nav__burger" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <nav className="menu__inner container" aria-label="Mobile">
              {nav.map((item, i) => (
                <motion.div key={item.to} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.045, duration: 0.35 }}>
                  <NavLink to={item.to} end={item.to === "/"} className={({ isActive }) => `menu__link ${isActive ? "is-active" : ""}`}>
                    <span className="mono menu__idx">{String(i + 1).padStart(2, "0")}</span>
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <Link to="/register" className="btn btn--primary btn--lg">
                  Register your team <ArrowUpRight size={18} />
                </Link>
              </motion.div>
              <p className="menu__foot mono">{college.shortName} · {college.departmentShort}</p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
