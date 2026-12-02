import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "../../content/siteConfig.js";
import { Btn } from "../common.jsx";
import { MaskLines } from "../motion.jsx";
import PipelineStory from "./PipelineStory.jsx";

export default function Hero() {
  const { hero, college } = siteConfig;
  const reduce = useReducedMotion();
  const enter = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.35, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  });

  return (
    <section className="hero">
      <div className="container hero__inner">
        <motion.div className="hero__affiliation" {...enter()}>
          <p className="hero__college">{college.name}</p>
          <p className="hero__department">{college.department}</p>
        </motion.div>
        <MaskLines as="h1" className="display hero__title" lines={hero.headline} delay={0.06} stagger={0.06} />

        <div className="hero__intro">
          <motion.p className="hero__sub" {...enter(0.14)}>
            {hero.sub}
          </motion.p>
          <motion.div {...enter(0.2)}>
            <div className="hero__cta">
              <Btn to={hero.primaryCta.to} size="lg">{hero.primaryCta.label}</Btn>
              <Btn to={hero.secondaryCta.to} variant="ghost" size="lg">{hero.secondaryCta.label}</Btn>
            </div>
          </motion.div>
        </div>

        <motion.div {...enter(0.26)}>
          <PipelineStory />
        </motion.div>
      </div>
    </section>
  );
}
