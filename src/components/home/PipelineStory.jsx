import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, HelpCircle, X as XIcon } from "lucide-react";
import { siteConfig } from "../../content/siteConfig.js";

function IdeaScene() {
  const qs = ["Who is affected, exactly?", "What data can we get?", "What would success look like?"];
  return (
    <div className="scene">
      <p className="scene__label mono">01 / Start with the problem</p>
      <p className="scene__big">How might we cut food waste in our canteen?</p>
      <ul className="scene__qs">
        {qs.map((q) => (
          <li key={q}>
            <span className="scene__qmark">?</span>
            {q}
          </li>
        ))}
      </ul>
    </div>
  );
}

function AiScene() {
  const rows = [
    { t: "Use a demand-forecasting model on past orders", s: "ok", l: "Reasonable" },
    { t: "Accuracy on our data will be 99%", s: "no", l: "Unverified claim" },
    { t: "Source: 'Campus Food Study, 2021'", s: "ask", l: "Does this exist?" },
  ];
  const icons = { ok: Check, no: XIcon, ask: HelpCircle };
  return (
    <div className="scene">
      <p className="scene__label mono">02 / Question the output</p>
      <p className="scene__prompt">
        <span className="mono">PROMPT ›</span> Suggest a system to forecast daily canteen demand
      </p>
      <ul className="scene__rows">
        {rows.map((r) => {
          const Icon = icons[r.s];
          return (
            <li key={r.t} className={`scene__row scene__row--${r.s}`}>
              <span className="scene__rowtext">{r.t}</span>
              <span className="scene__chip mono">
                <Icon size={13} /> {r.l}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function CreationScene() {
  const code = [
    ["def forecast(orders):", ""],
    ["    X = features(orders)", "# we chose these inputs"],
    ["    model = fit(X)", "# we can explain why"],
    ["    return model.predict(X)", "# and where it fails"],
  ];
  return (
    <div className="scene scene--split">
      <div>
        <p className="scene__label mono">// build it · understand it</p>
        <pre className="scene__code" aria-label="Sample code">
          {code.map(([c, note], i) => (
            <span key={i} className="scene__codeline">
              <span>{c}</span>
              {note && <span className="scene__note"> {note}</span>}
              {"\n"}
            </span>
          ))}
        </pre>
        <div className="scene__meter">
          <span className="mono">Understood</span>
          <span className="scene__bar">
            <span />
          </span>
          <span className="mono">4/4 files</span>
        </div>
      </div>
      <div className="scene__slide" aria-hidden>
        <i style={{ width: "62%", height: 10 }} />
        <i style={{ width: "40%", height: 6 }} />
        <div className="scene__slideblocks">
          {[0, 1, 2].map((k) => <b key={k} />)}
        </div>
      </div>
    </div>
  );
}

function PresentScene() {
  return (
    <div className="scene">
      <p className="scene__label mono">04 / Present and defend</p>
      <div className="scene__talk">
        <div className="bubble bubble--judge">
          <span className="bubble__who mono">Judge</span>
          Change the threshold live. What happens to the results?
        </div>
        <div className="bubble bubble--team">
          <span className="bubble__who mono">Your team</span>
          Raising it cuts false alarms but misses real cases. Watch: I'll change it and re-run.
        </div>
        <div className="stamp mono">
          <Check size={14} /> Owned
        </div>
      </div>
    </div>
  );
}

const SCENES = [IdeaScene, AiScene, CreationScene, PresentScene];
const FILES = ["01_idea.md", "02_ai_session.log", "03_build/", "04_presentation"];

export default function PipelineStory() {
  const stages = siteConfig.pipeline;
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  const Scene = SCENES[active];

  return (
    <div className="pipe">
      <ol className="pipe__rail" aria-label="From idea to presentation">
        {stages.map((s, i) => (
          <li key={s.key}>
            <button type="button" className={`pipe__step ${i === active ? "is-active" : ""} ${i < active ? "is-done" : ""}`} onClick={() => setActive(i)} aria-current={i === active ? "step" : undefined}>
              <span className="pipe__num mono">{String(i + 1).padStart(2, "0")}</span>
              <span className="pipe__key display">{s.key}</span>
              <span className="pipe__cap">{i === active ? s.caption : s.title}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="pipe__window" aria-live="off">
        <div className="pipe__bar">
          <span className="pipe__dots" aria-hidden>
            <i /><i /><i />
          </span>
          <span className="mono pipe__file">{FILES[active]}</span>
          <span className="mono pipe__count">
            {active + 1}/{stages.length}
          </span>
        </div>
        <div className="pipe__body">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={reduce ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: reduce ? 0 : 0.2, ease: "easeOut" }}
            >
              <Scene />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
