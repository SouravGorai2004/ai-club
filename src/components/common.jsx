import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { MaskLines, Reveal } from "./motion.jsx";
import { initials, pad2 } from "../utils/helpers.js";
import { useCountdown } from "../hooks/useCountdown.js";

export function Btn({ to, href, children, variant = "primary", size = "md", icon = true, ...rest }) {
  const cls = `btn btn--${variant} btn--${size}`;
  const content = (
    <>
      <span>{children}</span>
      {icon && <ArrowRight size={size === "lg" ? 20 : 17} className="btn__arrow" />}
    </>
  );
  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>;
  return <a href={href} className={cls} {...rest}>{content}</a>;
}

/** Section heading: mono label + big title with masked line reveal. */
export function SectionHead({ index, label, title, lede, align = "left", className = "" }) {
  return (
    <div className={`sechead sechead--${align} ${className}`}>
      <Reveal className="sechead__label mono" y={12}>
        {index && <span className="sechead__idx">{index}</span>}
        <span>{label}</span>
      </Reveal>
      <MaskLines as="h2" className="display sechead__title" lines={Array.isArray(title) ? title : [title]} inView />
      {lede && (
        <Reveal as="p" className="sechead__lede" delay={0.1}>
          {lede}
        </Reveal>
      )}
    </div>
  );
}

/** Inner-page hero. `title` supports *highlight*. */
export function PageHero({ index, label, title, lede, children, className = "" }) {
  return (
    <section className={`pagehero ${className}`}>
      <div className="pagehero__grid" aria-hidden />
      <div className="container pagehero__inner">
        <p className="mono pagehero__label">
          <span className="sechead__idx">{index}</span> {label}
        </p>
        <MaskLines as="h1" className="display pagehero__title" lines={Array.isArray(title) ? title : [title]} />
        {lede && <p className="pagehero__lede">{lede}</p>}
        {children}
      </div>
    </section>
  );
}

export function Tag({ children, tone = "default" }) {
  return <span className={`tag tag--${tone} mono`}>{children}</span>;
}

export function PlaceholderTag({ children = "Placeholder" }) {
  return <span className="tag tag--warn mono">{children}</span>;
}

/** Photo with monogram fallback (if no photo or the file is missing). */
export function Avatar({ name, photo, ratio = "4 / 5", className = "" }) {
  const [failed, setFailed] = useState(false);
  const showImg = photo && !failed;
  return (
    <div className={`avatar ${className}`} style={{ aspectRatio: ratio }}>
      {showImg ? (
        <img src={photo} alt={name} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <div className="avatar__fallback" role="img" aria-label={`${name} (photo placeholder)`}>
          <span className="avatar__initials">{initials(name)}</span>
          <span className="avatar__hint mono">photo</span>
        </div>
      )}
    </div>
  );
}

export function LinkList({ links = [] }) {
  const live = links.filter((l) => l.href);
  if (!live.length) return null;
  return (
    <ul className="linklist">
      {live.map((l) => (
        <li key={l.label}>
          <a href={l.href} target="_blank" rel="noopener noreferrer">
            {l.label} ↗
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Countdown({ target, doneLabel = "Presentation day" }) {
  const c = useCountdown(target);
  if (!c.valid) return null;
  if (c.done) return <p className="countdown countdown--done mono">{doneLabel}</p>;
  const cells = [
    ["Days", c.d],
    ["Hrs", c.h],
    ["Min", c.m],
    ["Sec", c.s],
  ];
  return (
    <div className="countdown" role="timer" aria-label="Time until presentation day">
      {cells.map(([l, v]) => (
        <div className="countdown__cell" key={l}>
          <span className="countdown__num">{pad2(v)}</span>
          <span className="countdown__lab mono">{l}</span>
        </div>
      ))}
    </div>
  );
}

export function Marquee({ items }) {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee__track">
        {[0, 1].map((k) => (
          <div className="marquee__row" key={k}>
            {row.map((t, i) => (
              <span className="marquee__item" key={`${k}-${i}`}>
                {t}
                <span className="marquee__dot" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
