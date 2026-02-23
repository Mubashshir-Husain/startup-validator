import { useState, useEffect } from "react";
import { INDUSTRIES, BUDGETS, EXPERIENCES, AUDIENCES } from "../constants";
import { Button, Card, SectionLabel } from "./ui";
import ProgressBar from "./ProgressBar";

// ─── Step 1: Startup Idea ─────────────────────────────────────────────────────
function Step1({ form, update }) {
  return (
    <div>
      <h2 className="text-2xl font-extrabold mb-2 text-white">
        What's your startup idea?
      </h2>
      <p className="text-zinc-500 text-sm mb-5 leading-relaxed">
        Describe clearly — richer details = sharper analysis.
      </p>
      <textarea
        value={form.idea}
        onChange={(e) => update("idea", e.target.value)}
        placeholder="e.g., A B2B SaaS platform that uses AI to automate invoice processing for small accounting firms, reducing manual work by 80%..."
        rows={6}
        className="w-full px-4 py-3.5 rounded-xl bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-600 text-sm resize-none outline-none focus:border-amber-500 transition-colors leading-relaxed"
        style={{ fontFamily: "inherit" }}
      />
      <div className="flex justify-between mt-2 text-xs">
        <span className="text-zinc-600">{form.idea.length} chars</span>
        <span className={form.idea.trim().length > 10 ? "text-green-400" : "text-zinc-600"}>
          {form.idea.trim().length > 10 ? "✓ Good to go" : "Min 10 chars required"}
        </span>
      </div>
    </div>
  );
}

// ─── Step 2: Industry ─────────────────────────────────────────────────────────
function Step2({ form, update }) {
  return (
    <div>
      <h2 className="text-2xl font-extrabold mb-2 text-white">
        Select your industry
      </h2>
      <p className="text-zinc-500 text-sm mb-5">
        Which sector does your startup operate in?
      </p>
      <div className="flex flex-wrap gap-2">
        {INDUSTRIES.map((ind) => (
          <button
            key={ind}
            onClick={() => update("industry", ind)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold border-2 transition-all ${
              form.industry === ind
                ? "border-amber-500 bg-amber-950 text-amber-400"
                : "border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200"
            }`}
          >
            {ind}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Step 3: Budget & Experience ──────────────────────────────────────────────
function Step3({ form, update }) {
  return (
    <div className="space-y-7">
      <div>
        <h2 className="text-2xl font-extrabold mb-1 text-white">
          Budget & Experience
        </h2>
        <p className="text-zinc-500 text-sm">
          Help us calibrate the analysis for your context.
        </p>
      </div>

      {/* Budget */}
      <div>
        <SectionLabel>Initial Budget</SectionLabel>
        <div className="grid grid-cols-2 gap-3">
          {BUDGETS.map((b) => (
            <button
              key={b.v}
              onClick={() => update("budget", b.v)}
              className="p-4 rounded-xl text-left border-2 transition-all"
              style={{
                borderColor: form.budget === b.v ? b.c : "#3f3f46",
                background:  form.budget === b.v ? `${b.c}18` : "#18181b",
                color:       form.budget === b.v ? b.c : "#71717a",
              }}
            >
              <div className="font-bold text-sm">{b.l}</div>
              <div className="text-xs opacity-60 mt-0.5">{b.sub}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div>
        <SectionLabel>Founder Experience</SectionLabel>
        <div className="flex gap-3">
          {EXPERIENCES.map((e) => (
            <button
              key={e.v}
              onClick={() => update("experience", e.v)}
              className={`flex-1 p-4 rounded-xl text-center border-2 transition-all ${
                form.experience === e.v
                  ? "border-amber-500 bg-amber-950"
                  : "border-zinc-700 bg-zinc-900 hover:bg-zinc-800"
              }`}
            >
              <div className="text-2xl mb-1">{e.icon}</div>
              <div className={`font-bold text-sm ${form.experience === e.v ? "text-amber-400" : "text-zinc-400"}`}>
                {e.l}
              </div>
              <div className="text-xs text-zinc-600 mt-0.5">{e.e}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Step 4: Target Audience ──────────────────────────────────────────────────
function Step4({ form, update }) {
  return (
    <div>
      <h2 className="text-2xl font-extrabold mb-2 text-white">
        Target Audience
      </h2>
      <p className="text-zinc-500 text-sm mb-5">
        Who are your primary customers?
      </p>
      <div className="grid grid-cols-2 gap-3">
        {AUDIENCES.map((a) => (
          <button
            key={a.v}
            onClick={() => update("audience", a.v)}
            className={`p-5 rounded-xl text-left border-2 transition-all ${
              form.audience === a.v
                ? "border-amber-500 bg-amber-950"
                : "border-zinc-700 bg-zinc-900 hover:bg-zinc-800 hover:border-zinc-500"
            }`}
          >
            <div className="text-3xl mb-2">{a.icon}</div>
            <div className={`font-bold text-base ${form.audience === a.v ? "text-amber-400" : "text-white"}`}>
              {a.l}
            </div>
            <div className="text-xs text-zinc-500 mt-1">{a.d}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── MultiStepForm (Main Export) ──────────────────────────────────────────────
export default function MultiStepForm({ onAnalyze, loading, error }) {
  const [step,  setStep]  = useState(1);
  const [form,  setForm]  = useState({ idea: "", industry: "", budget: "", experience: "", audience: "" });
  const [saved, setSaved] = useState(false);

  // Load draft from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem("startup_validator_draft");
      if (raw) setForm(JSON.parse(raw));
    } catch {}
  }, []);

  const update = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const canNext = () => {
    if (step === 1) return form.idea.trim().length > 10;
    if (step === 2) return form.industry !== "";
    if (step === 3) return form.budget !== "" && form.experience !== "";
    if (step === 4) return form.audience !== "";
    return true;
  };

  const handleSaveDraft = () => {
    try { localStorage.setItem("startup_validator_draft", JSON.stringify(form)); } catch {}
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <Card className="p-8" glow>
      <ProgressBar step={step} total={4} />

      {/* Step Content */}
      <div className="min-h-[260px]">
        {step === 1 && <Step1 form={form} update={update} />}
        {step === 2 && <Step2 form={form} update={update} />}
        {step === 3 && <Step3 form={form} update={update} />}
        {step === 4 && <Step4 form={form} update={update} />}
      </div>

      {/* Error */}
      {error && (
        <div className="mt-4 p-3 rounded-lg bg-red-950 border border-red-800 text-red-400 text-xs">
          ⚠️ {error}
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-zinc-800">
        <div className="flex gap-2">
          {step > 1 && (
            <Button variant="ghost" size="sm" onClick={() => setStep((s) => s - 1)}>
              ← Back
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={handleSaveDraft}>
            {saved ? "✓ Saved!" : "💾 Draft"}
          </Button>
        </div>

        {step < 4 ? (
          <Button onClick={() => canNext() && setStep((s) => s + 1)} disabled={!canNext()}>
            Continue →
          </Button>
        ) : (
          <Button onClick={() => canNext() && onAnalyze(form)} disabled={!canNext() || loading}>
            {loading ? "Analyzing..." : "🔍 Analyze Idea"}
          </Button>
        )}
      </div>
    </Card>
  );
}
