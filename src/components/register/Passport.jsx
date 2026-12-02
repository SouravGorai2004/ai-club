import { motion } from "framer-motion";
import { siteConfig } from "../../content/siteConfig.js";
import Logo from "../Logo.jsx";

/** Live "team passport" that fills in as the user progresses. Purely a visual summary. */
export default function Passport({ data, progress }) {
  const people = [data.leader, ...data.members].filter((p) => p.name.trim());
  const tools = data.tools.selected.filter((t) => t !== "Other").concat(data.tools.other.trim() ? [data.tools.other.trim()] : []);
  const size = 1 + data.members.length;
  return (
    <aside className="passport" aria-label="Team summary preview">
      <div className="passport__head">
        <Logo size={34} />
        <div>
          <p className="mono passport__issuer">{siteConfig.college.shortName} · {siteConfig.club.shortName}</p>
          <p className="mono passport__type">Team passport</p>
        </div>
      </div>

      <p className={`passport__name display ${data.team.name.trim() ? "" : "is-empty"}`}>{data.team.name.trim() || "Unnamed team"}</p>
      <p className="passport__intro">{data.team.intro.trim() || "Your team introduction will appear here."}</p>

      <dl className="passport__rows">
        <div>
          <dt className="mono">Members ({size}/{siteConfig.registration.maxTeamSize})</dt>
          <dd>
            {people.length ? people.map((p, i) => (
              <motion.span key={i} className="passport__person" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                {p.name.trim()}{i === 0 ? <em className="mono"> lead</em> : null}
              </motion.span>
            )) : <span className="passport__muted">None yet</span>}
          </dd>
        </div>
        <div>
          <dt className="mono">AI toolkit</dt>
          <dd>{tools.length ? tools.join(" · ") : <span className="passport__muted">Not chosen</span>}</dd>
        </div>
        <div>
          <dt className="mono">Skills</dt>
          <dd>{data.skills.selected.length ? data.skills.selected.join(" · ") : <span className="passport__muted">Not chosen</span>}</dd>
        </div>
      </dl>

      <div className="passport__progress">
        <span className="mono">Readiness</span>
        <span className="passport__bar"><motion.i animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} /></span>
        <span className="mono">{progress}%</span>
      </div>
    </aside>
  );
}
