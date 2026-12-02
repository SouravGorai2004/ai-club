import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { challengesIntro, currentChallenge as c, previousChallenges, weeklyFlow } from "../content/challenges.js";
import { aiTools } from "../content/aiTools.js";
import { Btn, Countdown, PageHero, PlaceholderTag, SectionHead, Tag } from "../components/common.jsx";
import { Reveal } from "../components/motion.jsx";
import { formatDate, usePageTitle } from "../utils/helpers.js";

export default function Challenges() {
  usePageTitle("Challenges");
  const [openId, setOpenId] = useState(previousChallenges[0]?.id);
  const tools = aiTools.filter((t) => c.suggestedTools.includes(t.name));

  return (
    <>
      <PageHero index="03" label={challengesIntro.label} title={["One problem.", "One *week.*"]} lede={challengesIntro.lede} />

      <section className="section current">
        <div className="container">
          <div className="current__grid">
            <Reveal className="current__main">
              <p className="mono current__kicker">
                <span className="pulse" aria-hidden /> Current challenge · {c.id} · {c.status} {c.isSample && <PlaceholderTag>Sample content</PlaceholderTag>}
              </p>
              <h2 className="display current__title">{c.title}</h2>
              <p className="current__brief">{c.brief}</p>
              <div className="current__cta">
                <Btn to="/register" size="lg">Register your team</Btn>
                <Btn to="/rules" variant="ghost" size="lg">Rules</Btn>
              </div>
            </Reveal>

            <Reveal className="current__side" delay={0.1}>
              <p className="mono current__sidelabel">Presentation day</p>
              <p className="current__date display">{formatDate(c.presentationDate, { weekday: "short", day: "numeric", month: "long" })}</p>
              <Countdown target={c.presentationDate} />
              <dl className="current__facts">
                <div><dt className="mono">Theme</dt><dd>{c.theme}</dd></div>
                <div><dt className="mono">Difficulty</dt><dd>{c.difficulty}</dd></div>
                <div><dt className="mono">Venue</dt><dd>{c.venue}</dd></div>
              </dl>
            </Reveal>
          </div>

          <div className="brief">
            <Reveal className="brief__col"><h3 className="mono brief__h">Constraints</h3><ul>{c.constraints.map((x) => <li key={x}>{x}</li>)}</ul></Reveal>
            <Reveal className="brief__col" delay={0.08}><h3 className="mono brief__h">Deliverables</h3><ul>{c.deliverables.map((x) => <li key={x}>{x}</li>)}</ul></Reveal>
            <Reveal className="brief__col" delay={0.16}>
              <h3 className="mono brief__h">Judges will focus on</h3>
              <ul>{c.focus.map((x) => <li key={x}>{x}</li>)}</ul>
              <h3 className="mono brief__h brief__h--2">Suggested tools</h3>
              <p className="brief__tools">{tools.map((t) => <Tag key={t.id}>{t.name}</Tag>)}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section weeklyflow">
        <div className="container">
          <SectionHead index="A" label="Rhythm" title="How a week works." />
          <ol className="steprow">
            {weeklyFlow.map((s, i) => (
              <Reveal as="li" key={s.step} className="steprow__item" delay={i * 0.06} y={18}>
                <span className="mono steprow__n">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section archive">
        <div className="container">
          <SectionHead index="B" label="Archive" title="Previously, on the club." lede="Past challenges and what teams learned." />
          <ul className="arch">
            {previousChallenges.map((p) => {
              const isOpen = openId === p.id;
              return (
                <li key={p.id} className={`arch__item ${isOpen ? "is-open" : ""}`}>
                  <button type="button" className="arch__head" aria-expanded={isOpen} onClick={() => setOpenId(isOpen ? null : p.id)}>
                    <span className="arch__id mono">{p.id}</span>
                    <span className="arch__title">{p.title}</span>
                    <span className="arch__tag"><Tag>{p.tag}</Tag></span>
                    <span className="arch__date mono">{formatDate(p.date)}</span>
                    <Plus size={20} className="arch__plus" aria-hidden />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} style={{ overflow: "hidden" }}>
                        <div className="arch__body">
                          <p>{p.summary}</p>
                          <p className="arch__learn"><span className="mono">What we learned</span>{p.learnings}</p>
                          <p className="arch__win"><span className="mono">Winner</span>{p.winner} {p.sample && <PlaceholderTag>Demo</PlaceholderTag>}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
