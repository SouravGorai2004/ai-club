import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "../content/siteConfig.js";
import Logo from "./Logo.jsx";

export default function Footer() {
  const { club, college, nav, socials, contactEmail, footerNote } = siteConfig;
  const liveSocials = socials.filter((s) => s.href);
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__wordmark" aria-hidden>
          {club.wordmark}
        </div>

        <div className="footer__grid">
          <div className="footer__brand">
            <Logo size={56} />
            <div>
              <p className="footer__college">{college.name}</p>
              <p className="footer__dept">{college.department}</p>
              <p className="footer__loc mono">{college.location}</p>
            </div>
          </div>

          <div>
            <h3 className="mono footer__h">Explore</h3>
            <ul className="footer__list">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link to={n.to}>{n.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/register">Register</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mono footer__h">Connect</h3>
            <ul className="footer__list">
              {liveSocials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label} <ArrowUpRight size={14} />
                  </a>
                </li>
              ))}
              {contactEmail && (
                <li>
                  <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                </li>
              )}
              {!liveSocials.length && !contactEmail && <li className="footer__muted">Links coming soon. Add them in siteConfig.js.</li>}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>{footerNote}</p>
          <p className="mono">© {new Date().getFullYear()} {club.name} · {college.shortName}</p>
        </div>
      </div>
    </footer>
  );
}
