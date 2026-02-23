import { useState } from "react";
import { useAIAnalyzer } from "./hooks/useAIAnalyzer";
import MultiStepForm from "./components/MultiStepForm";
import LoadingScreen from "./components/LoadingScreen";
import Dashboard     from "./components/Dashboard";

function AmbientBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="absolute -top-1/4 left-1/4 w-[640px] h-[640px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(245,158,11,0.055) 0%, transparent 70%)" }} />
      <div className="absolute -bottom-1/4 right-0 w-[480px] h-[480px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(239,68,68,0.045) 0%, transparent 70%)" }} />
      <div className="absolute top-1/2 -left-20 w-[320px] h-[320px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.03) 0%, transparent 70%)" }} />
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }} />
    </div>
  );
}

function Header() {
  return (
    <div className="text-center mb-12">
      <div className="inline-flex items-center gap-2 bg-amber-950 border border-amber-800 rounded-full px-4 py-1.5 mb-5">
        <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
        <span className="text-xs text-amber-400 font-bold tracking-widest uppercase">AI-Powered Analysis</span>
      </div>
      <h1
        className="text-5xl font-extrabold mb-3 leading-tight"
        style={{ background: "linear-gradient(135deg, #ffffff 20%, #f59e0b 55%, #ef4444)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
      >
        Startup Validator
      </h1>
      <p className="text-zinc-500 text-base max-w-sm mx-auto leading-relaxed">
        Instant AI analysis · Risk scoring · Growth projections
      </p>
    </div>
  );
}

export default function App() {
  const { loading, error, aiData, score, growthData, analyze, reset } = useAIAnalyzer();
  const [formData,      setFormData]      = useState(null);
  const [showDashboard, setShowDashboard] = useState(false);

  const handleAnalyze = async (data) => {
    setFormData(data);
    const success = await analyze(data);
    if (success) setShowDashboard(true);
  };

  const handleReset = () => {
    reset();
    setShowDashboard(false);
    setFormData(null);
  };

  return (
    <div className="min-h-screen bg-[#08080e] text-white">
      <AmbientBackground />
      <div className="relative z-10 max-w-3xl mx-auto px-5 py-12">
        <Header />
        {!showDashboard && !loading && (
          <MultiStepForm onAnalyze={handleAnalyze} loading={loading} error={error} />
        )}
        {loading && <LoadingScreen />}
        {showDashboard && aiData && !loading && (
          <Dashboard aiData={aiData} score={score} growthData={growthData} form={formData} onReset={handleReset} />
        )}
      </div>
    </div>
  );
}
