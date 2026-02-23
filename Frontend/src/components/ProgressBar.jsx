// ─── ProgressBar Component ────────────────────────────────────────────────────

const STEP_LABELS = ["Idea", "Industry", "Budget", "Audience"];

export default function ProgressBar({ step, total }) {
  return (
    <div className="mb-8">
      <div className="flex gap-2 mb-2.5">
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} className="flex-1 h-[3px] rounded-full bg-zinc-800 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width:      i < step ? "100%" : "0%",
                background: i < step ? "linear-gradient(90deg, #f59e0b, #ef4444)" : "transparent",
              }}
            />
          </div>
        ))}
      </div>
      <div className="flex justify-between">
        {STEP_LABELS.slice(0, total).map((label, i) => (
          <span
            key={i}
            className={`text-[10px] font-semibold transition-colors ${
              i < step ? "text-amber-400" : "text-zinc-600"
            }`}
          >
            {i + 1}. {label}
          </span>
        ))}
      </div>
    </div>
  );
}
