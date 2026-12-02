import { weeklyFlow, currentChallenge, challengesIntro } from "../../content/challenges.js";
import { Btn, Countdown, SectionHead, Tag } from "../common.jsx";
import { Reveal } from "../motion.jsx";
import { formatDate } from "../../utils/helpers.js";

export default function WeeklyIntro() {
  const c = currentChallenge;
  return (
    <section className="section weekly" id="weekly">
      <div className="container">
        <SectionHead index="01" label={challengesIntro.label} title={["One problem. One week.", "One *stage.*"]} lede="Every week a new real-world challenge. Form a team, solve it with any AI, and present to judges who will push you to understand what you built." />

        <div className="flow">
          <ol className="flow__steps">
            {weeklyFlow.map((s, i) => (
              <Reveal as="li" key={s.step} className="flow__step" delay={0.1 + i * 0.08}>
                <span className="flow__num mono">STEP {s.step}</span>
                <h3 className="flow__title">{s.title}</h3>
                <p className="flow__text">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="spotlight">
          <div className="spotlight__main">
            <div className="spotlight__eyebrow">
              <p className="mono spotlight__kicker">This week · Week {String(c.week).padStart(2, "0")}</p>
              <span className={`spotlight__status ${c.status.toLowerCase()}`}>{c.status}</span>
              {c.isSample && <Tag tone="warn">Sample content</Tag>}
            </div>
            <h3 className="display spotlight__title">{c.title}</h3>
            <p className="spotlight__brief">{c.brief}</p>
            <div className="spotlight__cta">
              <Btn to="/register">Register your team</Btn>
              <Btn to="/challenges" variant="ghost">Challenge details</Btn>
            </div>
          </div>
          <aside className="spotlight__aside" aria-label="Challenge schedule and details">
            <div className="spotlight__date">
              <p className="mono">Presentation date</p>
              <p className="spotlight__date-value">{formatDate(c.presentationDate, { weekday: "short", day: "numeric", month: "long" })}</p>
              <div className="spotlight__countdown">
                <span className="mono">Time remaining</span>
                <Countdown target={c.presentationDate} />
              </div>
            </div>
            <dl className="spotlight__meta">
              <div>
                <dt className="mono">Theme</dt>
                <dd>{c.theme}</dd>
              </div>
              <div>
                <dt className="mono">Level</dt>
                <dd>{c.difficulty}</dd>
              </div>
            </dl>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
