import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { judges, judgesIntro } from "../content/judges.js";
import { Avatar, LinkList, PageHero, PlaceholderTag, Tag } from "../components/common.jsx";
import { usePageTitle } from "../utils/helpers.js";

const FILTERS = ["All", "Judge", "Mentor"];

export default function Judges() {
  usePageTitle("Judges & Mentors");
  const [filter, setFilter] = useState("All");
  const list = judges.filter((j) => filter === "All" || j.type === filter);

  return (
    <>
      <PageHero index="05" label={judgesIntro.label} title={["People who ask", "the *hard* questions."]} lede={judgesIntro.lede} />

      <section className="section">
        <div className="container">
          <div className="filters" role="tablist" aria-label="Filter panel">
            {FILTERS.map((f) => (
              <button key={f} type="button" role="tab" aria-selected={filter === f} className={`chip ${filter === f ? "is-on" : ""}`} onClick={() => setFilter(f)}>
                {f === "All" ? "Everyone" : f + "s"}
              </button>
            ))}
          </div>

          <ul className="panel">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((j, i) => (
                <motion.li key={j.name} layout className="judge" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45 }}>
                  <div className="judge__photo"><Avatar name={j.name} photo={j.photo} ratio="1 / 1" /></div>
                  <div className="judge__id">
                    <p className="judge__type mono">{j.type} {j.placeholder && <PlaceholderTag />}</p>
                    <h3 className="judge__name">{j.name}</h3>
                    <p className="judge__desig">{j.designation}</p>
                    <p className="judge__org mono">{j.organization}</p>
                  </div>
                  <div className="judge__detail">
                    <p className="judge__bio">{j.bio}</p>
                    {j.quote && <blockquote className="judge__quote">“{j.quote}”</blockquote>}
                    <p className="judge__tags">{j.expertise.map((e) => <Tag key={e}>{e}</Tag>)}</p>
                    <LinkList links={j.links} />
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </section>
    </>
  );
}
