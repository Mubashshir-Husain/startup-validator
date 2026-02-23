// ─── Industry Options ────────────────────────────────────────────────────────
export const INDUSTRIES = [
  "SaaS / Software", "FinTech", "HealthTech", "EdTech",
  "E-Commerce", "AI / ML", "CleanTech", "FoodTech",
  "PropTech", "Gaming", "Media", "Logistics",
];

// ─── Budget Options ──────────────────────────────────────────────────────────
export const BUDGETS = [
  { v: "low",       l: "< $10K",       sub: "Bootstrap",   c: "#ef4444" },
  { v: "medium",    l: "$10K – $50K",  sub: "Early Stage", c: "#f59e0b" },
  { v: "high",      l: "$50K – $200K", sub: "Seed Ready",  c: "#22c55e" },
  { v: "very-high", l: "$200K+",       sub: "Well Funded", c: "#3b82f6" },
];

// ─── Experience Options ───────────────────────────────────────────────────────
export const EXPERIENCES = [
  { v: "beginner",     l: "Beginner",     e: "0–1 yr",  icon: "🌱" },
  { v: "intermediate", l: "Intermediate", e: "2–5 yrs", icon: "⚡" },
  { v: "expert",       l: "Expert",       e: "5+ yrs",  icon: "🏆" },
];

// ─── Audience Options ────────────────────────────────────────────────────────
export const AUDIENCES = [
  { v: "b2c",        l: "B2C",          d: "Direct consumers",     icon: "👤" },
  { v: "b2b",        l: "B2B",          d: "Small-mid businesses", icon: "🏢" },
  { v: "enterprise", l: "Enterprise",   d: "Large corporations",   icon: "🌐" },
  { v: "niche",      l: "Niche Market", d: "Specific segment",     icon: "🎯" },
];

// ─── SWOT Metadata ────────────────────────────────────────────────────────────
export const SWOT_META = {
  strengths:     { accent: "#22c55e", label: "💪 Strengths",     bg: "rgba(34,197,94,0.06)"  },
  weaknesses:    { accent: "#ef4444", label: "⚠️ Weaknesses",    bg: "rgba(239,68,68,0.06)"  },
  opportunities: { accent: "#3b82f6", label: "🚀 Opportunities", bg: "rgba(59,130,246,0.06)" },
  threats:       { accent: "#f59e0b", label: "🔥 Threats",       bg: "rgba(245,158,11,0.06)" },
};

// ─── Risk Factor Config ───────────────────────────────────────────────────────
export const RISK_CFG = {
  Low:    { color: "#22c55e", bg: "rgba(34,197,94,0.12)",  bar: 33  },
  Medium: { color: "#f59e0b", bg: "rgba(245,158,11,0.12)", bar: 66  },
  High:   { color: "#ef4444", bg: "rgba(239,68,68,0.12)",  bar: 100 },
};
