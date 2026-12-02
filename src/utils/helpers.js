import { useEffect } from "react";

/** Split "THINK *BEYOND.*" into [{text, em}] segments. */
export function parseRich(str) {
  return String(str)
    .split("*")
    .map((text, i) => ({ text, em: i % 2 === 1 }))
    .filter((s) => s.text.length);
}

export function usePageTitle(title) {
  useEffect(() => {
    const base = "AI Innovation & Creativity Club · Asansol Engineering College";
    document.title = title ? `${title} · AI Innovation Club · AEC` : base;
  }, [title]);
}

export function initials(name = "") {
  const parts = name.replace(/[^\p{L}\s]/gu, "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "AI";
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

export function formatDate(iso, opts = { day: "numeric", month: "short", year: "numeric" }) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", opts);
}

export const pad2 = (n) => String(n).padStart(2, "0");
