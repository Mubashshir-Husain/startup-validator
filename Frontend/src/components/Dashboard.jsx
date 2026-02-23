import { Badge, Card, Button, SectionLabel } from "./ui";
import ScoreGauge   from "./ScoreGauge";
import GrowthChart  from "./GrowthChart";
import SWOTAnalysis from "./SWOTAnalysis";
import RiskFactors  from "./RiskFactors";

// ─── VerdictBanner (internal) ─────────────────────────────────────────────────
function VerdictBanner({ verdict }) {
  return (
    <div className="relative overflow-hidden rounded-2xl p-6 border border-amber-800 bg-amber-950">
      <div
        className="absolute top-0 right-0 w-48 h-48 pointer-events-none opacity-10"
        style={{
          background: "radial-gradient(circle, #f59e0b, transparent)",
          transform:  "translate(30%, -30%)",
        }}
      />
      <div className="flex items-start gap-4">
        <span className="text-4xl shrink-0">🏆</span>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-2">
            AI Verdict
          </p>
          <p className="text-white font-semibold text-base leading-relaxed">{verdict}</p>
        </div>
      </div>
    </div>
  );
}

// ─── MarketOverviewCard (internal) ────────────────────────────────────────────
function MarketOverviewCard({ aiData, form }) {
  return (
    <Card className="p-6 flex-1">
      <SectionLabel>Market Overview</SectionLabel>
      <p className="text-zinc-300 text-sm leading-relaxed mb-4">{aiData.marketOverview}</p>
      <div className="flex flex-wrap gap-2">
        <Badge color="blue">🏭 {form.industry}</Badge>
        <Badge color="purple">🎯 {form.audience?.toUpperCase()}</Badge>
        <Badge color="green">📈 {aiData.successProbability}% success</Badge>
        <Badge color="amber">💰 {form.budget}</Badge>
      </div>
    </Card>
  );
}

// ─── StrategyHiring (internal) ────────────────────────────────────────────────
function StrategyHiring({ growthStrategy, hiringPlan }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <Card className="p-5">
        <SectionLabel>🚀 Growth Strategy</SectionLabel>
        <ol className="space-y-3">
          {(growthStrategy || []).map((s, i) => (
            <li key={i} className="flex gap-3 text-xs text-zinc-300 leading-relaxed">
              <span className="shrink-0 w-5 h-5 rounded-full bg-amber-950 border border-amber-800 text-amber-400 text-xs font-bold flex items-center justify-center mt-0.5">
                {i + 1}
              </span>
              {s}
            </li>
          ))}
        </ol>
      </Card>

      <Card className="p-5">
        <SectionLabel>👥 Hiring Plan</SectionLabel>
        <ul className="space-y-3">
          {(hiringPlan || []).map((h, i) => (
            <li key={i} className="flex gap-3 text-xs text-zinc-300 leading-relaxed">
              <span className="text-blue-400 mt-0.5 shrink-0">◆</span>
              {h}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

// ─── Dashboard Component (Main Export) ───────────────────────────────────────
export default function Dashboard({ aiData, score, growthData, form, onReset }) {
  return (
    <div className="space-y-4">
      {/* Verdict */}
      <VerdictBanner verdict={aiData.verdict} />

      {/* Score + Market */}
      <div className="flex gap-4">
        <div className="w-52 shrink-0">
          <ScoreGauge score={score} />
        </div>
        <MarketOverviewCard aiData={aiData} form={form} />
      </div>

      {/* Growth Chart */}
      <GrowthChart data={growthData} />

      {/* SWOT */}
      <SWOTAnalysis swot={aiData.swot} />

      {/* Risk Factors */}
      <Card className="p-6">
        <RiskFactors riskFactors={aiData.riskFactors} />
      </Card>

      {/* Strategy + Hiring */}
      <StrategyHiring
        growthStrategy={aiData.growthStrategy}
        hiringPlan={aiData.hiringPlan}
      />

      {/* Reset */}
      <div className="pt-2 text-center">
        <Button variant="muted" onClick={onReset}>
          ← Validate Another Idea
        </Button>
      </div>
    </div>
  );
}
