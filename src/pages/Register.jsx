import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pencil, Plus, Send, Trash2 } from "lucide-react";
import { siteConfig } from "../content/siteConfig.js";
import { aiTools } from "../content/aiTools.js";
import { PageHero } from "../components/common.jsx";
import { ChipSelect, CheckRow, SelectInput, TextArea, TextInput } from "../components/register/fields.jsx";
import Passport from "../components/register/Passport.jsx";
import { Failure, Submitting, Success } from "../components/register/Outcome.jsx";
import { STEP_IDS, emptyForm, emptyPerson, validateStep } from "../utils/validators.js";
import { buildPayload, submitRegistration } from "../services/registration.js";
import { usePageTitle } from "../utils/helpers.js";

const STEPS = [
  { id: "team", label: "Team", title: "Name your team", sub: "Give your team an identity. Judges will remember it." },
  { id: "leader", label: "Leader", title: "Who's leading?", sub: "The team leader is our point of contact for updates." },
  { id: "members", label: "Members", title: "Assemble the crew", sub: "Teams are 2 to 4 people including the leader." },
  { id: "stack", label: "AI & Skills", title: "Tools, skills, motivation", sub: "Any AI is allowed. We just ask you to be open about it." },
  { id: "pledge", label: "Agreement", title: "The one promise", sub: "Understanding what you build is the whole point." },
  { id: "review", label: "Review", title: "Check and submit", sub: "Make sure everything is right. This registers your team." },
];

const DRAFT_KEY = "aic-registration-draft-v1";
const reg = siteConfig.registration;

function loadDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return emptyForm();
    const d = JSON.parse(raw);
    const base = emptyForm();
    return {
      ...base,
      team: { ...base.team, ...d.team },
      leader: { ...base.leader, ...d.leader },
      members: Array.isArray(d.members) && d.members.length ? d.members.map((m) => ({ ...emptyPerson(), ...m })) : base.members,
      tools: { ...base.tools, ...d.tools },
      skills: { ...base.skills, ...d.skills },
      agree: base.agree, // never restore consent
    };
  } catch {
    return emptyForm();
  }
}

const getAt = (obj, path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
function setAt(obj, path, value) {
  const keys = path.split(".");
  const clone = Array.isArray(obj) ? [...obj] : { ...obj };
  let cur = clone;
  keys.forEach((k, i) => {
    if (i === keys.length - 1) cur[k] = value;
    else {
      cur[k] = Array.isArray(cur[k]) ? [...cur[k]] : { ...cur[k] };
      cur = cur[k];
    }
  });
  return clone;
}

export default function Register() {
  usePageTitle("Register");
  const [data, setData] = useState(loadDraft);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [touched, setTouched] = useState(() => new Set());
  const [showAll, setShowAll] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [honey, setHoney] = useState("");
  const [submittedData, setSubmittedData] = useState(null);
  const topRef = useRef(null);

  // Persist draft (never consent). Safe if storage is blocked.
  useEffect(() => {
    if (status === "success") return;
    try {
      const { agree, ...rest } = data; // eslint-disable-line no-unused-vars
      localStorage.setItem(DRAFT_KEY, JSON.stringify(rest));
    } catch {
      /* ignore */
    }
  }, [data, status]);

  const stepId = STEPS[step].id;
  const errors = useMemo(() => {
    const all = {};
    STEP_IDS.forEach((id) => Object.assign(all, validateStep(id, data)));
    return all;
  }, [data]);

  const stepValid = (id) => Object.keys(validateStep(id, data)).length === 0;
  const doneCount = STEP_IDS.filter(stepValid).length; // eslint-disable-line react-hooks/exhaustive-deps
  const progress = Math.round((doneCount / STEP_IDS.length) * 100);

  const err = (path) => (showAll || touched.has(path) ? errors[path] : undefined);
  const touch = (path) => setTouched((t) => (t.has(path) ? t : new Set(t).add(path)));
  const bind = (path) => ({
    path,
    value: getAt(data, path),
    onChange: (v) => setData((d) => setAt(d, path, v)),
    onBlur: () => touch(path),
    error: err(path),
  });

  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  const focusFirstError = () =>
    requestAnimationFrame(() => {
      const el = document.querySelector('[aria-invalid="true"], .chips + .field__error');
      if (el && el.focus) el.focus({ preventScroll: false });
    });

  const goTo = (i) => {
    setDir(i > step ? 1 : -1);
    setStep(i);
    setShowAll(false);
    scrollTop();
  };

  const next = () => {
    if (stepId !== "review") {
      const errs = validateStep(stepId, data);
      if (Object.keys(errs).length) {
        setShowAll(true);
        focusFirstError();
        return;
      }
    }
    goTo(Math.min(step + 1, STEPS.length - 1));
  };

  // Allow jumping back freely, but forward only if all earlier steps are valid
  const canJump = (i) => i <= step || STEPS.slice(0, i).every((s) => s.id === "review" || stepValid(s.id));

  const submit = async () => {
    const firstBad = STEP_IDS.findIndex((id) => !stepValid(id));
    if (firstBad !== -1) {
      setShowAll(true);
      goTo(firstBad);
      return;
    }
    setStatus("submitting");
    setError(null);
    scrollTop();
    try {
      const res = await submitRegistration(buildPayload(data, honey));
      setResult(res);
      setSubmittedData(data);
      setStatus("success");
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {
        /* ignore */
      }
      scrollTop();
    } catch (e) {
      setError({ code: e.code || "UNKNOWN", message: e.message || "Something went wrong." });
      setStatus("error");
    }
  };

  const addMember = () =>
    setData((d) => (1 + d.members.length >= reg.maxTeamSize ? d : { ...d, members: [...d.members, emptyPerson({ department: d.leader.department, year: d.leader.year })] }));
  const removeMember = (i) =>
    setData((d) => (1 + d.members.length <= reg.minTeamSize ? d : { ...d, members: d.members.filter((_, k) => k !== i) }));

  const toolOptions = [...aiTools.map((t) => t.name), "Other"];
  const teamSize = 1 + data.members.length;

  if (status === "success") {
    return (
      <>
        <PageHero index="07" label="Registration" title={["You're *in.*"]} />
        <section className="section reg"><div className="container reg__single"><Success result={result} data={submittedData || data} /></div></section>
      </>
    );
  }

  return (
    <>
      <PageHero index="07" label="Registration" title={["Register your", "*team.*"]} lede="Six short steps. Your answers are saved on this device as a draft until you submit." />

      <section className="section reg" ref={topRef}>
        <div className="container reg__layout">
          <div className="reg__main">
            {/* Stepper */}
            <nav className="stepper-nav" aria-label="Registration progress">
              <ol>
                {STEPS.map((s, i) => (
                  <li key={s.id} className={i === step ? "is-active" : i < step ? "is-done" : ""}>
                    <button type="button" disabled={!canJump(i) || status === "submitting"} onClick={() => goTo(i)} aria-current={i === step ? "step" : undefined}>
                      <span className="stepper-nav__n mono">{String(i + 1).padStart(2, "0")}</span>
                      <span className="stepper-nav__l">{s.label}</span>
                    </button>
                  </li>
                ))}
              </ol>
              <span className="stepper-nav__bar" aria-hidden><motion.i animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }} transition={{ duration: 0.4 }} /></span>
            </nav>

            {status === "submitting" ? (
              <Submitting />
            ) : status === "error" ? (
              <Failure error={error} onRetry={submit} onEdit={() => { setStatus("idle"); setStep(STEPS.length - 1); }} />
            ) : (
              <>
                <div
                  className="reg__card"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type !== "checkbox" && stepId !== "review") {
                      e.preventDefault();
                      next();
                    }
                  }}
                >
                  <AnimatePresence mode="wait" custom={dir} initial={false}>
                    <motion.div key={stepId} custom={dir} initial={{ opacity: 0, x: dir * 36 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -36 }} transition={{ duration: 0.28 }}>
                      <header className="reg__head">
                        <p className="mono reg__stepno">Step {step + 1} of {STEPS.length}</p>
                        <h2 className="display reg__title">{STEPS[step].title}</h2>
                        <p className="reg__sub">{STEPS[step].sub}</p>
                      </header>

                      {stepId === "team" && (
                        <div className="reg__fields">
                          <TextInput label="Team name" {...bind("team.name")} placeholder="e.g. Neural Ninjas" maxLength={60} autoComplete="off" />
                          <TextArea label="Team introduction" {...bind("team.intro")} max={300} rows={4} placeholder="Who are you, and what are you hoping to build or learn together?" hint="A couple of sentences is plenty." />
                        </div>
                      )}

                      {stepId === "leader" && (
                        <div className="reg__fields reg__fields--2">
                          <TextInput label="Full name" {...bind("leader.name")} autoComplete="name" />
                          <TextInput label="College roll number" {...bind("leader.roll")} optional autoComplete="off" />
                          <TextInput label="College email" {...bind("leader.email")} type="email" inputMode="email" autoComplete="email" hint={reg.collegeEmailHint} />
                          <TextInput label="Phone number" {...bind("leader.phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" hint="WhatsApp-enabled number preferred" />
                          <SelectInput label="Department" {...bind("leader.department")} options={reg.departments} />
                          <SelectInput label="Academic year" {...bind("leader.year")} options={reg.years} />
                        </div>
                      )}

                      {stepId === "members" && (
                        <div>
                          <div className="members__meter" aria-live="polite">
                            <span className="mono">Team size</span>
                            <span className="members__dots" aria-hidden>
                              {Array.from({ length: reg.maxTeamSize }, (_, i) => <i key={i} className={i < teamSize ? "is-on" : ""} />)}
                            </span>
                            <span className="mono">{teamSize} / {reg.maxTeamSize}</span>
                          </div>
                          {errors.members && <p className="field__error" role="alert">{errors.members}</p>}
                          <AnimatePresence initial={false}>
                            {data.members.map((m, i) => (
                              <motion.fieldset key={i} className="member-fs" layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}>
                                <legend className="mono">Member {i + 2}</legend>
                                {data.members.length + 1 > reg.minTeamSize && (
                                  <button type="button" className="textbtn textbtn--danger mono member-fs__rm" onClick={() => removeMember(i)}>
                                    <Trash2 size={14} /> Remove
                                  </button>
                                )}
                                <div className="reg__fields reg__fields--2">
                                  <TextInput label="Full name" {...bind(`members.${i}.name`)} autoComplete="off" />
                                  <TextInput label="College roll number" {...bind(`members.${i}.roll`)} optional autoComplete="off" />
                                  <TextInput label="College email" {...bind(`members.${i}.email`)} type="email" inputMode="email" autoComplete="off" />
                                  <TextInput label="Phone number" {...bind(`members.${i}.phone`)} type="tel" inputMode="tel" autoComplete="off" placeholder="10-digit mobile" />
                                  <SelectInput label="Department" {...bind(`members.${i}.department`)} options={reg.departments} />
                                  <SelectInput label="Academic year" {...bind(`members.${i}.year`)} options={reg.years} />
                                </div>
                              </motion.fieldset>
                            ))}
                          </AnimatePresence>
                          {teamSize < reg.maxTeamSize ? (
                            <button type="button" className="btn btn--ghost btn--md addmember" onClick={addMember}><Plus size={17} /> Add another member</button>
                          ) : (
                            <p className="field__hint">Team is full ({reg.maxTeamSize} members).</p>
                          )}
                        </div>
                      )}

                      {stepId === "stack" && (
                        <div className="reg__fields">
                          <ChipSelect label="AI tools your team plans to use" path="tools.selected" options={toolOptions} value={data.tools.selected} onChange={(v) => setData((d) => setAt(d, "tools.selected", v))} error={err("tools.selected")} hint="Any tool is allowed. Pick all that apply." />
                          {data.tools.selected.includes("Other") && <TextInput label="Other tools" {...bind("tools.other")} placeholder="Comma-separated" />}
                          <TextArea label="How do you plan to use them?" {...bind("tools.workflow")} optional max={500} rows={3} placeholder="e.g. Claude for research, Cursor for coding, Canva for slides" />
                          <ChipSelect label="Team skills" path="skills.selected" options={reg.skillOptions} value={data.skills.selected} onChange={(v) => setData((d) => setAt(d, "skills.selected", v))} error={err("skills.selected")} />
                          <TextArea label="Why do you want to participate?" {...bind("skills.motivation")} max={600} rows={4} placeholder="What do you want to learn, build or get better at?" />
                        </div>
                      )}

                      {stepId === "pledge" && (
                        <div className="pledge">
                          <p className="pledge__quote display">Use any AI. Question its output. Understand every decision. Own your final work.</p>
                          <CheckRow path="agree.rules" checked={data.agree.rules} onChange={(v) => setData((d) => setAt(d, "agree.rules", v))} error={err("agree.rules")}>I have read and agree to follow the <a href="/rules" target="_blank" rel="noopener noreferrer">competition rules</a>.</CheckRow>
                          <CheckRow path="agree.understand" checked={data.agree.understand} onChange={(v) => setData((d) => setAt(d, "agree.understand", v))} error={err("agree.understand")}>We will understand everything we submit, and can explain, modify, debug and improve it if asked by the judges.</CheckRow>
                          <CheckRow path="agree.disclose" checked={data.agree.disclose} onChange={(v) => setData((d) => setAt(d, "agree.disclose", v))} error={err("agree.disclose")}>We will disclose the AI tools and important workflows we use.</CheckRow>
                          <CheckRow path="agree.data" checked={data.agree.data} onChange={(v) => setData((d) => setAt(d, "agree.data", v))} error={err("agree.data")}>I confirm the details are accurate and agree that the organisers may store them to run the club and contact my team.</CheckRow>
                          {showAll && Object.keys(errors).some((k) => k.startsWith("agree.")) && <p className="field__error" role="alert">Please tick all four to continue.</p>}
                        </div>
                      )}

                      {stepId === "review" && <Review data={data} errors={errors} goTo={goTo} teamSize={teamSize} />}
                    </motion.div>
                  </AnimatePresence>

                  {/* Honeypot: hidden from humans, bots fill it */}
                  <div className="hp" aria-hidden>
                    <label>Website<input tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} /></label>
                  </div>
                </div>

                <div className="reg__nav">
                  <button type="button" className="btn btn--ghost btn--md" onClick={() => goTo(Math.max(0, step - 1))} disabled={step === 0}>
                    <ArrowLeft size={17} /> Back
                  </button>
                  {stepId === "review" ? (
                    <button type="button" className="btn btn--primary btn--lg" onClick={submit}>
                      Submit registration <Send size={18} />
                    </button>
                  ) : (
                    <button type="button" className="btn btn--primary btn--lg" onClick={next}>
                      Continue <ArrowRight size={18} />
                    </button>
                  )}
                </div>
              </>
            )}
          </div>

          <div className="reg__side">
            <Passport data={data} progress={progress} />
          </div>
        </div>
      </section>
    </>
  );
}

function Review({ data, errors, goTo, teamSize }) {
  const invalid = Object.keys(errors);
  const tools = data.tools.selected.filter((t) => t !== "Other").concat(data.tools.other.trim() ? [data.tools.other.trim()] : []);
  const Row = ({ k, v }) => (
    <div className="rv__row"><dt className="mono">{k}</dt><dd>{v || <span className="passport__muted">—</span>}</dd></div>
  );
  const Person = ({ p, role }) => (
    <dl className="rv__list">
      <Row k={role} v={p.name} />
      <Row k="Email" v={p.email} />
      <Row k="Phone" v={p.phone} />
      <Row k="Dept · Year" v={[p.department, p.year].filter(Boolean).join(" · ")} />
      {p.roll && <Row k="Roll no." v={p.roll} />}
    </dl>
  );
  return (
    <div className="rv">
      {invalid.length > 0 && <p className="field__error" role="alert">Some details are missing or invalid. Use the Edit links to fix them.</p>}
      <section className="rv__sec">
        <header><h3 className="mono">Team</h3><button type="button" className="textbtn mono" onClick={() => goTo(0)}><Pencil size={13} /> Edit</button></header>
        <dl className="rv__list"><Row k="Name" v={data.team.name} /><Row k="Intro" v={data.team.intro} /><Row k="Size" v={`${teamSize} members`} /></dl>
      </section>
      <section className="rv__sec">
        <header><h3 className="mono">Leader</h3><button type="button" className="textbtn mono" onClick={() => goTo(1)}><Pencil size={13} /> Edit</button></header>
        <Person p={data.leader} role="Name" />
      </section>
      <section className="rv__sec">
        <header><h3 className="mono">Members</h3><button type="button" className="textbtn mono" onClick={() => goTo(2)}><Pencil size={13} /> Edit</button></header>
        {data.members.map((m, i) => (<div key={i} className="rv__member"><Person p={m} role={`Member ${i + 2}`} /></div>))}
      </section>
      <section className="rv__sec">
        <header><h3 className="mono">AI &amp; skills</h3><button type="button" className="textbtn mono" onClick={() => goTo(3)}><Pencil size={13} /> Edit</button></header>
        <dl className="rv__list">
          <Row k="AI tools" v={tools.join(", ")} />
          <Row k="Workflow" v={data.tools.workflow} />
          <Row k="Skills" v={data.skills.selected.join(", ")} />
          <Row k="Motivation" v={data.skills.motivation} />
        </dl>
      </section>
      <section className="rv__sec">
        <header><h3 className="mono">Agreement</h3><button type="button" className="textbtn mono" onClick={() => goTo(4)}><Pencil size={13} /> Edit</button></header>
        <dl className="rv__list"><Row k="Rules & pledge" v={Object.values(data.agree).every(Boolean) ? "Accepted ✓" : "Not yet accepted"} /></dl>
      </section>
    </div>
  );
}
