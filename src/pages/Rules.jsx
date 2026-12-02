import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Minus, Plus, User, X } from "lucide-react";
import { rules } from "../content/rules.js";
import { Btn, PageHero, SectionHead } from "../components/common.jsx";
import { MaskLines, Reveal } from "../components/motion.jsx";
import { getIcon } from "../components/icons.js";
import { usePageTitle } from "../utils/helpers.js";
import { siteConfig } from "../content/siteConfig.js";

const TOC = [
  { id: "glance", label: "Rules at a glance" },
  { id: "demos", label: "See it in action" },
  { id: "handbook", label: "The handbook" },
  { id: "timeline", label: "Competition timeline" },
  { id: "scoring", label: "How you're scored" },
  { id: "dos", label: "Do & don't" },
];

/* ---------- Demo 1: team size ---------- */
function TeamSizeDemo() {
  const { minTeamSize, maxTeamSize } = siteConfig.registration;
  const [n, setN] = useState(3);
  const ok = n >= minTeamSize && n <= maxTeamSize;
  const msg = n < minTeamSize ? `Too small. You need at least ${minTeamSize} members.` : n > maxTeamSize ? `Too large. Maximum is ${maxTeamSize} members.` : "Valid team. Everyone must be able to speak to the work.";
  return (
    <div className="demo">
      <p className="demo__label mono">Demo · Team size</p>
      <div className="demo__people" aria-hidden>
        {Array.from({ length: 6 }, (_, i) => (
          <motion.span key={i} className={`person ${i < n ? "is-on" : ""} ${i < n && !ok ? "is-bad" : ""}`} animate={{ scale: i < n ? 1 : 0.8, opacity: i < n ? 1 : 0.35 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <User size={22} />
          </motion.span>
        ))}
      </div>
      <div className="stepper" role="group" aria-label="Number of members">
        <button type="button" className="icon-btn" onClick={() => setN((v) => Math.max(1, v - 1))} aria-label="Remove member"><Minus size={16} /></button>
        <output className="stepper__val display">{n}</output>
        <button type="button" className="icon-btn" onClick={() => setN((v) => Math.min(6, v + 1))} aria-label="Add member"><Plus size={16} /></button>
      </div>
      <p className={`demo__msg ${ok ? "is-ok" : "is-bad"}`} role="status">
        {ok ? <Check size={16} /> : <X size={16} />} {msg}
      </p>
    </div>
  );
}

/* ---------- Demo 2: understanding check ---------- */
function UnderstandingDemo() {
  const [sid, setSid] = useState(rules.scenarios[0].id);
  const [mode, setMode] = useState("blind");
  const s = rules.scenarios.find((x) => x.id === sid);
  return (
    <div className="demo demo--wide">
      <p className="demo__label mono">Demo · The understanding check</p>
      <div className="demo__tabs" role="tablist" aria-label="Scenarios">
        {rules.scenarios.map((x, i) => (
          <button key={x.id} type="button" role="tab" aria-selected={x.id === sid} className={`chip ${x.id === sid ? "is-on" : ""}`} onClick={() => setSid(x.id)}>
            Scenario {i + 1}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={sid} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <div className="bubble bubble--judge">
            <span className="bubble__who mono">Judge asks</span>
            {s.judge}
          </div>
          <div className="seg" role="group" aria-label="Choose an answer style">
            <button type="button" className={`seg__btn ${mode === "blind" ? "is-on is-bad" : ""}`} onClick={() => setMode("blind")}>Copy-paste answer</button>
            <button type="button" className={`seg__btn ${mode === "owned" ? "is-on is-good" : ""}`} onClick={() => setMode("owned")}>Owned answer</button>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={mode} className={`bubble bubble--team ${mode === "blind" ? "is-bad" : "is-good"}`} initial={{ opacity: 0, x: mode === "blind" ? -14 : 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <span className="bubble__who mono">Your team</span>
              {mode === "blind" ? s.blind : s.owned}
            </motion.div>
          </AnimatePresence>
          <div className="meter" aria-label="Understanding score">
            <span className="mono">Understanding</span>
            <span className="meter__bar"><motion.span animate={{ width: mode === "blind" ? "12%" : "92%" }} transition={{ duration: 0.6 }} className={mode === "blind" ? "is-bad" : "is-good"} /></span>
            <span className="mono">{mode === "blind" ? "Low" : "High"}</span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---------- Accordion ---------- */
function Accordion({ sections }) {
  const [open, setOpen] = useState(() => new Set([sections[0]?.id]));
  const allOpen = open.size === sections.length;
  const toggle = (id) =>
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  return (
    <div>
      <div className="acc__bar">
        <button type="button" className="textbtn mono" onClick={() => setOpen(allOpen ? new Set() : new Set(sections.map((s) => s.id)))}>
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>
      <ul className="acc">
        {sections.map((s, i) => {
          const Icon = getIcon(s.icon);
          const isOpen = open.has(s.id);
          return (
            <li key={s.id} className={`acc__item ${isOpen ? "is-open" : ""}`}>
              <button type="button" className="acc__head" aria-expanded={isOpen} aria-controls={`acc-${s.id}`} onClick={() => toggle(s.id)}>
                <span className="acc__num mono">{String(i + 1).padStart(2, "0")}</span>
                <span className="acc__icon" aria-hidden><Icon size={20} /></span>
                <span className="acc__titlewrap">
                  <span className="acc__title">{s.title}</span>
                  <span className="acc__summary">{s.summary}</span>
                </span>
                <ChevronDown size={20} className="acc__chev" aria-hidden />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div id={`acc-${s.id}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }} style={{ overflow: "hidden" }}>
                    <ul className="acc__points">
                      {s.points.map((p) => (
                        <li key={p}><Check size={16} aria-hidden />{p}</li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Rules() {
  usePageTitle("Rules");
  const [active, setActive] = useState(TOC[0].id);

  useEffect(() => {
    const els = TOC.map((t) => document.getElementById(t.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const totalMax = rules.rubric.reduce((a, r) => a + r.max, 0);

  return (
    <>
      <PageHero index="02" label="Competition handbook" title={["The *rules.*", "Short on purpose."]} lede={rules.intro} />

      <section className="statement statement--page" aria-label="Core rule">
        <div className="container">
          <p className="mono statement__label">Remember this one</p>
          <MaskLines as="p" className="display statement__text" lines={rules.statement} stagger={0.14} inView />
        </div>
      </section>

      <div className="container handbook">
        <aside className="toc" aria-label="On this page">
          <p className="mono toc__label">On this page</p>
          <ul>
            {TOC.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className={active === t.id ? "is-active" : ""} onClick={(e) => { e.preventDefault(); document.getElementById(t.id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <div className="handbook__body">
          <section id="glance" className="hb">
            <SectionHead index="A" label="Rules at a glance" title="Nine rules. One idea." lede="Everything else in this handbook explains these." />
            <ol className="glance">
              {rules.glance.map((g, i) => {
                const Icon = getIcon(g.icon);
                return (
                  <Reveal as="li" key={g.title} className="glance__item" y={18} delay={(i % 3) * 0.05}>
                    <span className="glance__n mono">{String(i + 1).padStart(2, "0")}</span>
                    <Icon size={22} className="glance__icon" aria-hidden />
                    <div>
                      <h3 className="glance__title">{g.title}</h3>
                      <p className="glance__text">{g.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </ol>
          </section>

          <section id="demos" className="hb">
            <SectionHead index="B" label="See it in action" title="Try the rules." lede="Two small interactive demonstrations of what the judges care about." />
            <div className="demos">
              <TeamSizeDemo />
              <UnderstandingDemo />
            </div>
          </section>

          <section id="handbook" className="hb">
            <SectionHead index="C" label="The handbook" title="Every rule, explained." lede="Tap a section to expand it." />
            <Accordion sections={rules.sections} />
          </section>

          <section id="timeline" className="hb">
            <SectionHead index="D" label="Competition timeline" title="How a round runs." lede="From problem drop to feedback. Timings are examples and may vary per challenge." />
            <ol className="tl">
              <motion.span className="tl__line" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, margin: "0px 0px -20% 0px" }} transition={{ duration: 1.6, ease: "easeOut" }} aria-hidden />
              {rules.timeline.map((t, i) => (
                <Reveal as="li" key={t.title} className="tl__item" y={20}>
                  <span className="tl__dot" aria-hidden />
                  <span className="tl__time mono">{t.time}</span>
                  <h3 className="tl__title">{t.title}</h3>
                  <p className="tl__text">{t.text}</p>
                </Reveal>
              ))}
            </ol>
          </section>

          <section id="scoring" className="hb">
            <SectionHead index="E" label="How you're scored" title={`${totalMax} points. Five lenses.`} lede="Understanding carries the most weight on purpose." />
            <ul className="rubric">
              {rules.rubric.map((r, i) => (
                <li key={r.id} className="rubric__row">
                  <div className="rubric__top">
                    <span className="rubric__label">{r.label}</span>
                    <span className="rubric__max display">{r.max}</span>
                  </div>
                  <span className="rubric__bar" aria-hidden>
                    <motion.span initial={{ width: 0 }} whileInView={{ width: `${(r.max / Math.max(...rules.rubric.map((x) => x.max))) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.08, ease: "easeOut" }} />
                  </span>
                  <p className="rubric__text">{r.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="dos" className="hb">
            <SectionHead index="F" label="Do & don't" title="The quick version." />
            <div className="dd">
              <Reveal className="dd__col dd__col--do">
                <h3 className="mono dd__h"><Check size={16} /> Do</h3>
                <ul>{rules.dos.map((d) => <li key={d}>{d}</li>)}</ul>
              </Reveal>
              <Reveal className="dd__col dd__col--dont" delay={0.1}>
                <h3 className="mono dd__h"><X size={16} /> Don't</h3>
                <ul>{rules.donts.map((d) => <li key={d}>{d}</li>)}</ul>
              </Reveal>
            </div>
            <Reveal className="hb__cta">
              <Btn to="/register" size="lg">I've read it. Register my team</Btn>
            </Reveal>
          </section>
        </div>
      </div>
    </>
  );
}
