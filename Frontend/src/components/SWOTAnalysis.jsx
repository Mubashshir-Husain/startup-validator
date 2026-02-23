import { SWOT_META } from "../constants";
import SectionLabel from "./ui/SectionLabel";

// ─── SWOTCard (internal) ──────────────────────────────────────────────────────
function SWOTCard({ quadrant, items }) {
  const { accent, label, bg } = SWOT_META[quadrant];
  return (
    <div
      className="rounded-2xl p-5 border"
      style={{ background: bg, borderColor: `${accent}30` }}
    >
      <p className="text-xs font-bold mb-3" style={{ color: accent }}>
        {label}
      </p>
      <ul className="space-y-2">
        {(items || []).map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-xs text-zinc-300 leading-relaxed">
            <span className="mt-0.5 shrink-0 font-bold" style={{ color: accent }}>→</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── SWOTAnalysis Component ───────────────────────────────────────────────────
export default function SWOTAnalysis({ swot }) {
  return (
    <div>
      <SectionLabel>SWOT Analysis</SectionLabel>
      <div className="grid grid-cols-2 gap-3">
        {Object.keys(SWOT_META).map((key) => (
          <SWOTCard key={key} quadrant={key} items={swot?.[key]} />
        ))}
      </div>
    </div>
  );
}
