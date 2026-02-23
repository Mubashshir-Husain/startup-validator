// ─── AI Service Layer ─────────────────────────────────────────────────────────
// Handles all communication with the Anthropic Claude API
// In production: replace with your own backend endpoint to protect the API key

const buildPrompt = (formData) => `You are a senior startup analyst. Analyze this startup idea and return ONLY valid JSON — no markdown, no explanation, no extra text.

Startup Details:
- Idea: ${formData.idea}
- Industry: ${formData.industry}
- Budget: ${formData.budget}
- Experience Level: ${formData.experience}
- Target Audience: ${formData.audience}

Return EXACTLY this JSON structure (fill in all values):
{
  "successProbability": <number between 0-100>,
  "marketOverview": "<2-3 sentence market analysis>",
  "swot": {
    "strengths":     ["<strength 1>", "<strength 2>", "<strength 3>"],
    "weaknesses":    ["<weakness 1>", "<weakness 2>", "<weakness 3>"],
    "opportunities": ["<opportunity 1>", "<opportunity 2>", "<opportunity 3>"],
    "threats":       ["<threat 1>", "<threat 2>", "<threat 3>"]
  },
  "riskFactors": [
    { "factor": "<risk name>", "level": "<Low|Medium|High>", "description": "<brief description>" },
    { "factor": "<risk name>", "level": "<Low|Medium|High>", "description": "<brief description>" },
    { "factor": "<risk name>", "level": "<Low|Medium|High>", "description": "<brief description>" }
  ],
  "growthStrategy": ["<strategy 1>", "<strategy 2>", "<strategy 3>"],
  "hiringPlan":     ["<role 1>", "<role 2>", "<role 3>"],
  "verdict":        "<one powerful sentence verdict>"
}`;

export async function analyzeStartup(formData) {
  const response = await fetch("http://localhost:5500/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      messages: [{ role: "user", content: buildPrompt(formData) }],
    }),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  const text = data.content?.map((c) => c.text || "").join("") || "";
  const clean = text.replace(/```json|```/g, "").trim();

  try {
    return JSON.parse(clean);
  } catch {
    throw new Error("Failed to parse AI response. Please try again.");
  }
}
