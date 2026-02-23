import { getScoreLabel } from "../utils/scoreCalculator";
import SectionLabel from "./ui/SectionLabel";

// ─── ScoreGauge Component ─────────────────────────────────────────────────────
// Animated SVG circular gauge showing the feasibility score

export default function ScoreGauge({ score }) {
  const { label, color } = getScoreLabel(score);
  const radius      = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset  = circumference - (score / 100) * circumference;

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col items-center justify-center h-full">
      <SectionLabel>Feasibility Score</SectionLabel>

      <svg width={140} height={140} viewBox="0 0 140 140">
        {/* Track ring */}
        <circle cx={70} cy={70} r={radius} fill="none" stroke="#27272a" strokeWidth={12} />
        {/* Glow ring */}
        <circle
          cx={70} cy={70} r={radius} fill="none"
          stroke={color} strokeWidth={12} opacity={0.15}
          strokeDasharray={circumference}
        />
        {/* Progress ring */}
        <circle
          cx={70} cy={70} r={radius} fill="none"
          stroke={color} strokeWidth={12}
          strokeDasharray={circumference}
          strokeDashoffset={strokeOffset}
          strokeLinecap="round"
          transform="rotate(-90 70 70)"
          style={{
            transition: "stroke-dashoffset 1.8s cubic-bezier(.4,0,.2,1)",
            filter: `drop-shadow(0 0 8px ${color}88)`,
          }}
        />
        {/* Score text */}
        <text x={70} y={63} textAnchor="middle" fill="#fff" fontSize={28} fontWeight={800}>
          {score}
        </text>
        <text x={70} y={80} textAnchor="middle" fill="#52525b" fontSize={10}>
          out of 100
        </text>
      </svg>

      {/* Label pill */}
      <div
        className="mt-3 px-4 py-1.5 rounded-lg text-xs font-bold"
        style={{ background: `${color}22`, color }}
      >
        {label}
      </div>
    </div>
  );
}
