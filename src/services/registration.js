import { cleanPhone } from "../utils/validators.js";

/**
 * Registration service.
 *
 * Submits one team registration to a Google Apps Script Web App (see /apps-script/Code.gs),
 * which appends exactly one row to a PRIVATE Google Sheet owned by the administrator.
 *
 * - The Web App URL lives in the env var VITE_REGISTRATION_ENDPOINT. It is a public submit
 *   endpoint, not a secret. The spreadsheet ID and sheet contents never reach the browser.
 * - If the endpoint is not configured, or the server does not confirm the write, this
 *   function THROWS. The UI never shows a success screen unless the server said ok:true.
 */
const ENDPOINT = (import.meta.env.VITE_REGISTRATION_ENDPOINT || "").trim();

export const isRegistrationConfigured = () => /^https:\/\/script\.google(usercontent)?\.com\//.test(ENDPOINT);

export class RegistrationError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

const trimAll = (p) => ({
  name: p.name.trim(),
  email: p.email.trim().toLowerCase(),
  phone: cleanPhone(p.phone),
  department: p.department,
  year: p.year,
  roll: (p.roll || "").trim(),
});

export function buildPayload(d, honeypot = "") {
  const tools = d.tools.selected.filter((t) => t !== "Other");
  if (d.tools.selected.includes("Other") && d.tools.other.trim()) tools.push(d.tools.other.trim());
  return {
    clientId: crypto?.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2),
    website: honeypot, // honeypot: real users leave this empty
    team: { name: d.team.name.trim(), intro: d.team.intro.trim() },
    leader: trimAll(d.leader),
    members: d.members.map(trimAll),
    tools,
    workflow: d.tools.workflow.trim(),
    skills: d.skills.selected,
    motivation: d.skills.motivation.trim(),
    agreed: { ...d.agree },
    page: typeof location !== "undefined" ? location.origin : "",
  };
}

export async function submitRegistration(payload) {
  if (!isRegistrationConfigured()) {
    throw new RegistrationError(
      "NOT_CONFIGURED",
      "Registration is not live yet. The organisers haven't connected the registration sheet to this website."
    );
  }

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 30000);
  let res;
  try {
    res = await fetch(ENDPOINT, {
      method: "POST",
      // text/plain keeps this a "simple" CORS request (no preflight), which Apps Script supports.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
      redirect: "follow",
    });
  } catch (e) {
    throw new RegistrationError(
      e?.name === "AbortError" ? "TIMEOUT" : "NETWORK",
      e?.name === "AbortError"
        ? "The server took too long to respond. Your registration may not have been saved. Please try again."
        : "Couldn't reach the registration server. Check your internet connection and try again."
    );
  } finally {
    clearTimeout(timer);
  }

  let json;
  try {
    json = await res.json();
  } catch {
    throw new RegistrationError("BAD_RESPONSE", "The server sent an unexpected response, so we can't confirm your registration. Please try again or contact the organisers.");
  }

  if (!json || json.ok !== true || !json.registrationId) {
    throw new RegistrationError(json?.code || "REJECTED", json?.message || "The registration was not accepted. Please check your details and try again.");
  }
  return json; // { ok: true, registrationId }
}
