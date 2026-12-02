import { benefits } from "../../content/benefits.js";
import { SectionHead } from "../common.jsx";
import { Reveal } from "../motion.jsx";

export default function Benefits() {
  return (
    <section className="section benefits" id="benefits">
      <div className="container benefits__grid">
        <div className="benefits__sticky">
          <SectionHead index="04" label={benefits.label} title={["What you", "*take* with you."]} lede={benefits.lede} />
        </div>
        <ol className="benefits__list">
          {benefits.items.map((b, i) => (
            <Reveal as="li" key={b.title} className="benefit" y={30}>
              <span className="benefit__num display" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="benefit__title">{b.title}</h3>
                <p className="benefit__text">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
