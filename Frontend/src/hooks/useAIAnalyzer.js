import { useState, useCallback } from "react";
import { analyzeStartup } from "../services/aiService";
import { calculateScore, generateGrowthData } from "../utils/scoreCalculator";

// ─── Draft localStorage Key ───────────────────────────────────────────────────
const DRAFT_KEY = "startup_validator_draft";

// ─── useAIAnalyzer Hook ───────────────────────────────────────────────────────
// Manages the full AI analysis lifecycle: loading, error, results
export function useAIAnalyzer() {
  const [loading,    setLoading]    = useState(false);
  const [error,      setError]      = useState(null);
  const [aiData,     setAiData]     = useState(null);
  const [score,      setScore]      = useState(null);
  const [growthData, setGrowthData] = useState([]);

  const analyze = useCallback(async (formData) => {
    setLoading(true);
    setError(null);
    try {
      const ai = await analyzeStartup(formData);
      const s  = calculateScore(formData, ai);
      const gd = generateGrowthData(s);
      setAiData(ai);
      setScore(s);
      setGrowthData(gd);
      return true;
    } catch (e) {
      setError(e.message || "Analysis failed. Please try again.");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setAiData(null);
    setScore(null);
    setGrowthData([]);
    setError(null);
  }, []);

  return { loading, error, aiData, score, growthData, analyze, reset };
}

// ─── useDraft Hook ────────────────────────────────────────────────────────────
// Saves and restores form drafts using localStorage
export function useDraft() {
  const saveDraft = useCallback((formData) => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(formData));
      return true;
    } catch {
      return false;
    }
  }, []);

  const loadDraft = useCallback(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, []);

  const clearDraft = useCallback(() => {
    try { localStorage.removeItem(DRAFT_KEY); } catch {}
  }, []);

  return { saveDraft, loadDraft, clearDraft };
}
