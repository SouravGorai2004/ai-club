import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Check, Copy, Loader } from "lucide-react";
import { siteConfig } from "../../content/siteConfig.js";
import { Btn } from "../common.jsx";

export function Submitting() {
  const lines = ["Checking your details", "Sending to the club's private registry", "Waiting for the server to confirm"];
  return (
    <div className="outcome outcome--wait" role="status" aria-live="polite">
      <Loader size={34} className="spin" aria-hidden />
      <h2 className="display outcome__title">Submitting…</h2>
      <ul className="outcome__steps">
        {lines.map((l, i) => (
          <motion.li key={l} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.9 }}>
            <span className="pulse" aria-hidden /> {l}
          </motion.li>
        ))}
      </ul>
      <p className="outcome__note">Please keep this page open. We only show success after the server confirms.</p>
    </div>
  );
}

export function Failure({ error, onRetry, onEdit }) {
  const notLive = error?.code === "NOT_CONFIGURED";
  const dup = error?.code === "DUPLICATE";
  return (
    <div className="outcome outcome--fail" role="alert">
      <span className="outcome__icon outcome__icon--warn"><AlertTriangle size={30} aria-hidden /></span>
      <h2 className="display outcome__title">{notLive ? "Registration isn't live yet" : dup ? "Already registered" : "We couldn't register your team"}</h2>
      <p className="outcome__msg">{error?.message}</p>
      {notLive && import.meta.env.DEV && (
        <p className="outcome__dev mono">
          Dev note: set VITE_REGISTRATION_ENDPOINT in .env to your Apps Script Web App URL (see apps-script/README.md).
        </p>
      )}
      <p className="outcome__note">Nothing has been recorded. Your answers are still here, so you won't need to retype them.</p>
      <div className="outcome__actions">
        {!notLive && <Btn href="#retry" onClick={(e) => { e.preventDefault(); onRetry(); }} icon={false}>Try again</Btn>}
        <Btn href="#edit" variant="ghost" onClick={(e) => { e.preventDefault(); onEdit(); }} icon={false}>Back to my answers</Btn>
      </div>
    </div>
  );
}

export function Success({ result, data }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result.registrationId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <motion.div className="outcome outcome--ok" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <svg className="outcome__check" viewBox="0 0 120 120" aria-hidden>
        <motion.circle cx="60" cy="60" r="54" fill="none" strokeWidth="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease: "easeOut" }} />
        <motion.path d="M36 62 L54 80 L86 42" fill="none" strokeWidth="7" strokeLinecap="square" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.7 }} />
      </svg>
      <p className="mono outcome__kicker">Registration confirmed</p>
      <h2 className="display outcome__title">
        <span className="mark">{data.team.name.trim()}</span> is in.
      </h2>
      <p className="outcome__msg">Your team has been recorded by the organisers. Save your registration ID.</p>

      <div className="ticket">
        <div>
          <p className="mono ticket__lab">Registration ID</p>
          <p className="ticket__id display">{result.registrationId}</p>
        </div>
        <button type="button" className="btn btn--ghost btn--sm" onClick={copy}>
          {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <ol className="outcome__next">
        {siteConfig.registration.nextSteps.map((s, i) => (
          <li key={s}><span className="mono">{String(i + 1).padStart(2, "0")}</span>{s}</li>
        ))}
      </ol>

      <div className="outcome__actions">
        <Btn to="/rules">Read the rulebook</Btn>
        <Btn to="/challenges" variant="ghost">View the challenge</Btn>
      </div>
    </motion.div>
  );
}
