import { siteConfig } from "../content/siteConfig.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const cleanPhone = (v = "") => v.replace(/[\s\-()]/g, "").replace(/^(\+?91|0)/, "");
export const isPhone = (v) => /^[6-9]\d{9}$/.test(cleanPhone(v));

export function emailError(email) {
  const e = (email || "").trim().toLowerCase();
  if (!e) return "Email is required";
  if (!EMAIL_RE.test(e)) return "Enter a valid email address";
  const domains = siteConfig.registration.collegeEmailDomains;
  if (domains?.length && !domains.some((d) => e.endsWith("@" + d.replace(/^@/, "")))) {
    return `Use your college email (${domains.map((d) => "@" + d.replace(/^@/, "")).join(", ")})`;
  }
  return "";
}

export const emptyPerson = (defaults = {}) => ({
  name: "",
  email: "",
  phone: "",
  department: defaults.department || "",
  year: defaults.year || "",
  roll: "",
});

export const emptyForm = () => ({
  team: { name: "", intro: "" },
  leader: emptyPerson(),
  members: [emptyPerson()],
  tools: { selected: [], other: "", workflow: "" },
  skills: { selected: [], motivation: "" },
  agree: { rules: false, understand: false, disclose: false, data: false },
});

function personErrors(p, prefix, errs) {
  if (!p.name.trim() || p.name.trim().length < 2) errs[`${prefix}.name`] = "Enter full name";
  const ee = emailError(p.email);
  if (ee) errs[`${prefix}.email`] = ee;
  if (!p.phone.trim()) errs[`${prefix}.phone`] = "Phone number is required";
  else if (!isPhone(p.phone)) errs[`${prefix}.phone`] = "Enter a valid 10-digit mobile number";
  if (!p.department) errs[`${prefix}.department`] = "Select a department";
  if (!p.year) errs[`${prefix}.year`] = "Select academic year";
}

/** Returns { path: message } for a step id. Empty object = valid. */
export function validateStep(stepId, d) {
  const errs = {};
  const { minTeamSize, maxTeamSize } = siteConfig.registration;
  switch (stepId) {
    case "team": {
      const n = d.team.name.trim();
      if (n.length < 3) errs["team.name"] = "Team name needs at least 3 characters";
      else if (n.length > 40) errs["team.name"] = "Keep the team name under 40 characters";
      const i = d.team.intro.trim();
      if (i.length < 20) errs["team.intro"] = "Tell us a little more (at least 20 characters)";
      else if (i.length > 300) errs["team.intro"] = "Keep the introduction under 300 characters";
      break;
    }
    case "leader":
      personErrors(d.leader, "leader", errs);
      break;
    case "members": {
      const size = 1 + d.members.length;
      if (size < minTeamSize) errs["members"] = `A team needs at least ${minTeamSize} members`;
      if (size > maxTeamSize) errs["members"] = `A team can have at most ${maxTeamSize} members`;
      d.members.forEach((m, i) => personErrors(m, `members.${i}`, errs));
      // unique emails / phones across team
      const seenE = new Map();
      const seenP = new Map();
      [d.leader, ...d.members].forEach((p, idx) => {
        const key = idx === 0 ? "leader" : `members.${idx - 1}`;
        const e = p.email.trim().toLowerCase();
        const ph = cleanPhone(p.phone);
        if (e && seenE.has(e) && idx > 0) errs[`${key}.email`] = "This email is already used by another team member";
        if (ph && seenP.has(ph) && idx > 0) errs[`${key}.phone`] = "This phone number is already used by another team member";
        if (e) seenE.set(e, key);
        if (ph) seenP.set(ph, key);
      });
      break;
    }
    case "stack": {
      const hasTool = d.tools.selected.length > 0;
      if (!hasTool) errs["tools.selected"] = "Pick at least one AI tool (or choose 'Other')";
      if (d.tools.selected.includes("Other") && !d.tools.other.trim()) errs["tools.other"] = "Tell us which other tools you use";
      if (d.tools.workflow.length > 500) errs["tools.workflow"] = "Keep this under 500 characters";
      if (!d.skills.selected.length) errs["skills.selected"] = "Pick at least one team skill";
      const m = d.skills.motivation.trim();
      if (m.length < 30) errs["skills.motivation"] = "Tell us more about your motivation (at least 30 characters)";
      else if (m.length > 600) errs["skills.motivation"] = "Keep it under 600 characters";
      break;
    }
    case "pledge":
      if (!d.agree.rules) errs["agree.rules"] = "Required";
      if (!d.agree.understand) errs["agree.understand"] = "Required";
      if (!d.agree.disclose) errs["agree.disclose"] = "Required";
      if (!d.agree.data) errs["agree.data"] = "Required";
      break;
    default:
  }
  return errs;
}

export const STEP_IDS = ["team", "leader", "members", "stack", "pledge"];
