// ─── Hybrid Score Calculator ─────────────────────────────────────────────────
// Weights: Experience 20% | Budget 25% | Audience 15% | AI Probability 40%

export function calculateScore(formData, aiData) {
  const expMap = { beginner: 20, intermediate: 50, expert: 80 };
  const budgetMap = { low: 15, medium: 40, high: 70, "very-high": 90 };
  const audMap = { b2c: 60, b2b: 65, enterprise: 55, niche: 45 };

  const expScore    = expMap[formData.experience]  ?? 40;
  const budgetScore = budgetMap[formData.budget]   ?? 40;
  const audScore    = audMap[formData.audience]    ?? 50;
  const aiScore     = aiData?.successProbability   ?? 50;

  return Math.round(
    expScore    * 0.20 +
    budgetScore * 0.25 +
    audScore    * 0.15 +
    aiScore     * 0.40
  );
}

// ─── Growth Data Generator ────────────────────────────────────────────────────
export function generateGrowthData(score, months = 12) {
  const data = [];
  let revenue = score * 10;
  for (let i = 1; i <= months; i++) {
    revenue *= 1 + (score / 100) * 0.12 + (Math.random() * 0.06 - 0.03);
    data.push({
      month:   `M${i}`,
      revenue: Math.round(revenue),
      users:   Math.round(revenue / 15),
    });
  }
  return data;
}

// ─── Score Label Helper ───────────────────────────────────────────────────────
export function getScoreLabel(score) {
  if (score >= 70) return { label: "High Potential", color: "#22c55e" };
  if (score >= 45) return { label: "Moderate",       color: "#f59e0b" };
  return                   { label: "High Risk",      color: "#ef4444" };
}
