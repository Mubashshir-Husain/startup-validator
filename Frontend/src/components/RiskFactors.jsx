import { RISK_CFG } from "../constants";
import SectionLabel from "./ui/SectionLabel";

// ─── RiskItem (internal) ──────────────────────────────────────────────────────
function RiskItem({ factor, level, description }) {
  const cfg = RISK_CFG[level] || RISK_CFG.Medium;
  const emoji = level === "High" ? "🔴" : level === "Medium" ? "🟡" : "🟢";

  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-zinc-800 border border-zinc-700 hover:bg-zinc-750 transition-colors">
      {/* Icon */}
      <div
        className="shrink-0 w-9 h-9 rounded-lg flex items-center justify-center text-base"
        style={{ background: cfg.bg }}
      >
        {emoji}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-3 mb-1.5">
          <span className="font-semibold text-sm text-white truncate">{factor}</span>
          <span
            className="text-xs font-bold px-2.5 py-0.5 rounded-md shrink-0"
            style={{ background: cfg.bg, color: cfg.color }}
          >
            {level}
          </span>
        </div>
        <p className="text-xs text-zinc-500 leading-relaxed mb-2">{description}</p>
        {/* Risk bar */}
        <div className="h-1 rounded-full bg-zinc-700 overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{
              width:      `${cfg.bar}%`,
              background: cfg.color,
              opacity:    0.8,
              transition: "width 1s ease",
            }}
          />
        </div>
      </div>
    </div>
  );
}

// ─── RiskFactors Component ────────────────────────────────────────────────────
export default function RiskFactors({ riskFactors }) {
  return (
    <div>
      <SectionLabel>Risk Factors</SectionLabel>
      <div className="space-y-2.5">
        {(riskFactors || []).map((risk, i) => (
          <RiskItem key={i} {...risk} />
        ))}
      </div>
    </div>
  );
}
