import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { vision } from "../../content/vision.js";
import { Rich, WordReveal, Reveal } from "../motion.jsx";

/** Scroll-driven, full-screen storytelling. Falls back to a stacked reading list for reduced motion. */
export default function VisionStory() {
  const reduce = useReducedMotion();
  const { chapters, label } = vision;
  const n = chapters.length;
  const ref = useRef(null);
  const [i, setI] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(n - 1, Math.max(0, Math.floor(v * n * 0.999)));
    setI((p) => (p === idx ? p : idx));
  });

  if (reduce) {
    return (
      <section className="section vision vision--static" id="vision">
        <div className="container">
          <p className="mono sechead__label"><span className="sechead__idx">02</span> {label}</p>
          {chapters.map((c) => (
            <div key={c.kicker} className="vision__static-ch">
              <p className="mono vision__kicker">{c.kicker}</p>
              <h3 className="display vision__title"><Rich text={c.title} /></h3>
              <p className="vision__body">{c.body}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  const ch = chapters[i];
  return (
    <section ref={ref} className="vision" id="vision" style={{ height: `calc(${n} * 70svh + 100svh)` }}>
      <div className="vision__sticky">
        <div className="vision__grid" aria-hidden />

        <div className="container vision__inner">
          <div className="vision__top">
            <p className="mono sechead__label"><span className="sechead__idx">02</span> {label}</p>
            <p className="mono vision__count">
              {String(i + 1).padStart(2, "0")} <span>/ {String(n).padStart(2, "0")}</span>
            </p>
          </div>

          <div className="vision__stage">
            <AnimatePresence mode="wait">
              <motion.div key={i} className={`vision__chapter ${ch.final ? "is-final" : ""}`} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.22 }}>
                <motion.p className="mono vision__kicker" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
                  {ch.kicker}
                </motion.p>
                <h3 className="display vision__title">
                  <WordReveal text={ch.title} delay={0.1} />
                </h3>
                <motion.p className="vision__body" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }}>
                  {ch.body}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="vision__bottom">
            <ol className="vision__ticks" aria-hidden>
              {chapters.map((c, k) => (
                <li key={c.kicker} className={k === i ? "is-active" : k < i ? "is-done" : ""} />
              ))}
            </ol>
            <p className="mono vision__hint">{i === 0 ? "Keep scrolling ↓" : ch.final ? "That's the club." : " "}</p>
          </div>
        </div>

        <svg className="vision__ring" viewBox="0 0 120 120" aria-hidden>
          <circle cx="60" cy="60" r="52" className="vision__ringbg" />
          <motion.circle cx="60" cy="60" r="52" className="vision__ringfg" style={{ pathLength: smooth }} />
        </svg>
        <p className="vision__ghost display" aria-hidden>{String(i + 1).padStart(2, "0")}</p>
      </div>
    </section>
  );
}
