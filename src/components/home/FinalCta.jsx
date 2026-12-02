import { siteConfig } from "../../content/siteConfig.js";
import { Btn } from "../common.jsx";
import { MaskLines, Reveal } from "../motion.jsx";

export default function FinalCta() {
  const { finalCta, philosophy } = siteConfig;
  return (
    <section className="section finalcta">
      <div className="container">
        <Reveal as="p" className="mono finalcta__kicker">{finalCta.kicker}</Reveal>
        <MaskLines as="h2" className="display finalcta__title" lines={finalCta.headline} inView stagger={0.12} />
        <Reveal className="finalcta__row" delay={0.2}>
          <Btn to={finalCta.button.to} size="lg">{finalCta.button.label}</Btn>
          <p className="finalcta__phil">{philosophy}</p>
        </Reveal>
      </div>
    </section>
  );
}
