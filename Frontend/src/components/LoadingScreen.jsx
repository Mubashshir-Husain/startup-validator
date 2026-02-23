// ─── LoadingScreen Component ──────────────────────────────────────────────────

const ANALYSIS_STEPS = [
  "Parsing startup context...",
  "Running market intelligence...",
  "Calculating risk vectors...",
  "Building growth model...",
  "Generating SWOT matrix...",
];

export default function LoadingScreen() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">

      {/* Animated spinner rings */}
      <div className="relative w-24 h-24 mb-8">
        <div className="absolute inset-0 rounded-full border-2 border-amber-500 opacity-20 animate-ping" />
        <div className="absolute inset-2 rounded-full border-2 border-amber-500 opacity-30 animate-spin" />
        <div className="absolute inset-4 rounded-full border-2 border-amber-400 opacity-50 animate-spin-reverse" />
        <div className="absolute inset-0 flex items-center justify-center text-3xl">
          🔍
        </div>
      </div>

      <h3 className="text-xl font-bold mb-2 text-white">Analyzing your idea...</h3>
      <p className="text-zinc-500 text-sm mb-8">AI is running a deep multi-factor evaluation</p>

      {/* Step checklist */}
      <div className="space-y-2.5 w-full max-w-xs">
        {ANALYSIS_STEPS.map((step, i) => (
          <div
            key={i}
            className="flex items-center gap-3 text-xs text-zinc-500"
            style={{ animation: `fadeInUp 0.4s ease ${i * 0.35}s both` }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 animate-pulse" />
            {step}
          </div>
        ))}
      </div>
    </div>
  );
}
