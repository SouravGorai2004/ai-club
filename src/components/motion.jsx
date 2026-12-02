import { motion, useReducedMotion } from "framer-motion";
import { parseRich } from "../utils/helpers.js";

const EASE = [0.25, 0.46, 0.45, 0.94];

/** Fade + rise when scrolled into view. */
export function Reveal({ children, delay = 0, y = 8, as = "div", className = "", ...rest }) {
  const Tag = motion[as] || motion.div;
  const reduce = useReducedMotion();
  const distance = Math.min(Math.max(y, 0), 8);
  const entranceDelay = Math.min(Math.max(delay, 0), 0.18);
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: reduce ? 0 : 0.36, delay: reduce ? 0 : entranceDelay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Render a line of text, turning *wrapped* words into highlighted marks. */
export function Rich({ text }) {
  return parseRich(text).map((s, i) =>
    s.em ? (
      <em key={i} className="mark">
        {s.text}
      </em>
    ) : (
      <span key={i}>{s.text}</span>
    )
  );
}

/**
 * Line-by-line masked reveal (each line slides up from behind a mask).
 * `lines` is an array of strings; *asterisks* mark highlighted words.
 * Set `inView` to trigger on scroll instead of on mount.
 */
export function MaskLines({ lines, as = "h2", className = "", delay = 0, stagger = 0.1, inView = false }) {
  const Tag = as;
  const reduce = useReducedMotion();
  const entranceDelay = Math.min(Math.max(delay, 0), 0.2);
  const lineStagger = Math.min(Math.max(stagger, 0), 0.06);
  const trigger = reduce
    ? { initial: false, animate: "show" }
    : inView
    ? { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } }
    : { initial: "hidden", animate: "show" };
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span className="maskline" key={i}>
          <motion.span
            className="maskline__inner"
            variants={{
              hidden: { y: "100%", opacity: 0 },
              show: { y: "0%", opacity: 1, transition: { duration: reduce ? 0 : 0.4, delay: reduce ? 0 : entranceDelay + i * lineStagger, ease: EASE } },
            }}
            {...trigger}
          >
            <Rich text={line} />
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Word-by-word reveal; used for story titles. Re-triggers when `k` changes. */
export function WordReveal({ text, className = "", delay = 0 }) {
  const reduce = useReducedMotion();
  const words = [];
  parseRich(text).forEach((seg, si) => {
    seg.text
      .split(/(\s+)/)
      .filter((w) => w.length)
      .forEach((w, wi) => words.push({ w, em: seg.em, key: `${si}-${wi}` }));
  });
  let n = 0;
  return (
    <span className={className}>
      {words.map(({ w, em, key }) => {
        if (/^\s+$/.test(w)) return <span key={key}> </span>;
        const i = n++;
        return (
          <span className="wordmask" key={key}>
            <motion.span
              className={`wordmask__inner ${em ? "mark" : ""}`}
              initial={reduce ? false : { y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: reduce ? 0 : 0.38, delay: reduce ? 0 : delay + i * 0.025, ease: EASE }}
            >
              {w}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
