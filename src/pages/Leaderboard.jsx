import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUp, Crown, Minus } from "lucide-react";
import { leaderboardMeta, leaderboardTeams, leaderboardWeeks } from "../content/leaderboard.js";
import { rules } from "../content/rules.js";
import { PageHero, PlaceholderTag, SectionHead } from "../components/common.jsx";
import { Reveal } from "../components/motion.jsx";
import { usePageTitle } from "../utils/helpers.js";

const crit = rules.rubric;
const teamById = Object.fromEntries(leaderboardTeams.map((t) => [t.id, t]));
const sum = (a) => a.reduce((x, y) => x + y, 0);

/** Build ranked rows for a set of weeks. */
function buildRows(weeks) {
  const map = new Map();
  weeks.forEach((w) =>
    w.results.forEach((r) => {
      const row = map.get(r.team) || { id: r.team, scores: crit.map(() => 0), played: 0 };
      r.scores.forEach((s, i) => (row.scores[i] += s));
      row.played += 1;
      map.set(r.team, row);
    })
  );
  return [...map.values()]
    .map((r) => ({ ...r, total: sum(r.scores), team: teamById[r.id] }))
    .sort((a, b) => b.total - a.total || a.team.name.localeCompare(b.team.name))
    .map((r, i) => ({ ...r, rank: i + 1 }));
}

export default function Leaderboard() {
  usePageTitle("Leaderboard");
  const [view, setView] = useState("overall");
  const [sortKey, setSortKey] = useState("total");

  const weeks = leaderboardWeeks;
  const selectedWeeks = view === "overall" ? weeks : weeks.filter((w) => w.id === view);
  const rows = useMemo(() => buildRows(selectedWeeks), [view]); // eslint-disable-line react-hooks/exhaustive-deps

  // Trend: compare overall rank now vs. before the latest week
  const trend = useMemo(() => {
    if (view !== "overall" || weeks.length < 2) return {};
    const prev = Object.fromEntries(buildRows(weeks.slice(0, -1)).map((r) => [r.id, r.rank]));
    const now = buildRows(weeks);
    return Object.fromEntries(now.map((r) => [r.id, prev[r.id] ? prev[r.id] - r.rank : 0]));
  }, [view]); // eslint-disable-line react-hooks/exhaustive-deps

  const sorted = useMemo(() => {
    if (sortKey === "total") return rows;
    const idx = crit.findIndex((c) => c.id === sortKey);
    return [...rows].sort((a, b) => b.scores[idx] - a.scores[idx]);
  }, [rows, sortKey]);

  const top = rows.slice(0, 3);
  const podium = [top[1], top[0], top[2]].filter(Boolean);
  const maxTotal = Math.max(1, ...rows.map((r) => r.total));
  const perWeekMax = sum(crit.map((c) => c.max));
  const maxPossible = perWeekMax * selectedWeeks.length;

  return (
    <>
      <PageHero index="06" label={leaderboardMeta.label} title={["Who's", "*earning* it."]} lede={leaderboardMeta.lede} />

      {leaderboardMeta.isDemo && (
        <div className="demobanner" role="note">
          <div className="container demobanner__inner">
            <PlaceholderTag>Demo data</PlaceholderTag>
            <p>{leaderboardMeta.demoNotice}</p>
          </div>
        </div>
      )}

      <section className="section lb">
        <div className="container">
          <div className="filters" role="tablist" aria-label="Leaderboard view">
            <button type="button" role="tab" aria-selected={view === "overall"} className={`chip ${view === "overall" ? "is-on" : ""}`} onClick={() => setView("overall")}>Overall</button>
            {weeks.map((w) => (
              <button key={w.id} type="button" role="tab" aria-selected={view === w.id} className={`chip ${view === w.id ? "is-on" : ""}`} onClick={() => setView(w.id)}>{w.label}</button>
            ))}
          </div>
          {view !== "overall" && <p className="lb__challenge mono">{selectedWeeks[0].label} · {selectedWeeks[0].challenge}</p>}

          <div className="podium" key={view}>
            {podium.map((r) => {
              const place = r.rank;
              return (
                <motion.div key={r.id} className={`podium__col podium__col--${place}`} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: place === 1 ? 0.25 : place === 2 ? 0.1 : 0.4 }}>
                  <div className="podium__who">
                    {place === 1 && <Crown size={22} className="podium__crown" aria-label="Leader" />}
                    <p className="podium__name">{r.team.name}</p>
                    <p className="podium__score display">{r.total}<span className="mono"> / {maxPossible}</span></p>
                  </div>
                  <motion.div className="podium__block" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.7, delay: 0.2, ease: [0.2, 0.7, 0.2, 1] }}>
                    <span className="display">{place}</span>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          <div className="table-wrap">
            <table className="lbtable">
              <caption className="sr-only">Team rankings (demo data)</caption>
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Team</th>
                  {crit.map((c) => (
                    <th scope="col" key={c.id} className="num">
                      <button type="button" className={`sortbtn mono ${sortKey === c.id ? "is-on" : ""}`} onClick={() => setSortKey(sortKey === c.id ? "total" : c.id)} title={`Sort by ${c.label}`}>
                        {c.label.split(" ")[0]}<span> /{c.max * selectedWeeks.length}</span>
                      </button>
                    </th>
                  ))}
                  <th scope="col" className="num">Total</th>
                  <th scope="col" className="lbtable__trend"><span className="sr-only">Movement</span></th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((r) => {
                  const t = trend[r.id] || 0;
                  return (
                    <tr key={r.id} className={r.rank <= 3 && sortKey === "total" ? `is-top is-top-${r.rank}` : ""}>
                      <td className="lbtable__rank display">{r.rank}</td>
                      <th scope="row" className="lbtable__team">
                        <span>{r.team.name}</span>
                        <small className="mono">{r.team.members} members{view === "overall" ? ` · ${r.played} rounds` : ""}</small>
                      </th>
                      {r.scores.map((s, i) => (
                        <td key={i} className={`num ${sortKey === crit[i].id ? "is-sorted" : ""}`}>{s}</td>
                      ))}
                      <td className="num lbtable__total">
                        <span className="display">{r.total}</span>
                        <span className="lbtable__bar" aria-hidden><motion.i key={`${view}-${r.id}`} initial={{ width: 0 }} animate={{ width: `${(r.total / maxTotal) * 100}%` }} transition={{ duration: 0.8, ease: "easeOut" }} /></span>
                      </td>
                      <td className="lbtable__trend">
                        {view === "overall" && (t > 0 ? <span className="trend trend--up" title={`Up ${t}`}><ArrowUp size={14} />{t}</span> : t < 0 ? <span className="trend trend--down" title={`Down ${-t}`}><ArrowDown size={14} />{-t}</span> : <span className="trend"><Minus size={14} /></span>)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="lb__hint mono">Tap a column heading to sort by that criterion. Scores follow the rubric on the Rules page.</p>
        </div>
      </section>

      <section className="section winners">
        <div className="container">
          <SectionHead index="A" label="Hall of winners" title="Week by week." />
          <ol className="wins">
            {weeks.map((w, i) => {
              const best = buildRows([w])[0];
              return (
                <Reveal as="li" key={w.id} className="wins__item" delay={i * 0.07} y={20}>
                  <span className="mono wins__week">{w.label}</span>
                  <p className="wins__challenge">{w.challenge}</p>
                  <p className="wins__team display">{best.team.name}</p>
                  <p className="mono wins__score">{best.total} pts {leaderboardMeta.isDemo && <PlaceholderTag>Demo</PlaceholderTag>}</p>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>
    </>
  );
}
