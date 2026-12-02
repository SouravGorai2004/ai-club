import { siteConfig } from "../../content/siteConfig.js";
import { Btn } from "../common.jsx";
import { MaskLines, Reveal } from "../motion.jsx";

/** The big highlighted rule statement. Reused on Home and Rules. */
export default function Statement({ lines = siteConfig.statement, cta = true, label = "The one rule that matters" }) {
  return (
    <section className="statement" aria-label="Core rule">
      <div className="container">
        <p className="mono statement__label">{label}</p>
        <MaskLines as="p" className="display statement__text" lines={lines} stagger={0.14} inView />
        {cta && (
          <Reveal className="statement__cta" delay={0.3}>
            <Btn to="/rules" variant="dark">Read the full rulebook</Btn>
          </Reveal>
        )}
      </div>
    </section>
  );
}
