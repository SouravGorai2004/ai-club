import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { aiTools, aiToolsIntro } from "../../content/aiTools.js";
import { SectionHead } from "../common.jsx";
import { Reveal } from "../motion.jsx";

export default function ToolsIndex() {
  const [open, setOpen] = useState(aiTools[0]?.id);
  return (
    <section className="section tools" id="tools">
      <div className="container">
        <SectionHead index="03" label={aiToolsIntro.label} title={["Any AI.", "*Your* decisions."]} lede={aiToolsIntro.lede} />
        <ul className="toolist">
          {aiTools.map((t, idx) => {
            const isOpen = open === t.id;
            return (
              <Reveal as="li" key={t.id} className={`toolrow ${isOpen ? "is-open" : ""}`} delay={Math.min(idx, 5) * 0.04} y={14} onMouseEnter={() => setOpen(t.id)}>
                <button type="button" className="toolrow__head" onClick={() => setOpen(isOpen ? null : t.id)} aria-expanded={isOpen}>
                  <span className="toolrow__idx mono">{String(idx + 1).padStart(2, "0")}</span>
                  <span className="toolrow__mono" aria-hidden>{t.mono}</span>
                  <span className="toolrow__name display">{t.name}</span>
                  <span className="toolrow__cat mono">{t.category}</span>
                  <motion.span className="toolrow__plus" animate={{ rotate: isOpen ? 45 : 0 }} aria-hidden>+</motion.span>
                </button>
                <div className="toolrow__panel" aria-hidden={!isOpen}>
                  <div className="toolrow__panelinner">
                    <p className="toolrow__use">{t.use}</p>
                    <a className="toolrow__link mono" href={t.url} target="_blank" rel="noopener noreferrer" tabIndex={isOpen ? 0 : -1}>
                      {t.maker} <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
        <Reveal as="p" className="tools__note mono">+ Any other tool you like. Disclose what you used, and be ready to explain it.</Reveal>
      </div>
    </section>
  );
}
