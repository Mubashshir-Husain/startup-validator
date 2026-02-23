# 🚀 Startup Idea Validator

AI-powered startup analysis with risk scoring, SWOT breakdown & growth projections.

## ⚙️ Setup

```bash
npm install
npm run dev
```

## 📂 Folder Structure

```
startup-validator/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx                    ← Entry point
    ├── App.jsx                     ← Root component
    ├── index.css                   ← Tailwind + global styles
    │
    ├── constants/
    │   └── index.js                ← INDUSTRIES, BUDGETS, EXPERIENCES, AUDIENCES, SWOT_META, RISK_CFG
    │
    ├── utils/
    │   └── scoreCalculator.js      ← calculateScore(), generateGrowthData(), getScoreLabel()
    │
    ├── services/
    │   └── aiService.js            ← analyzeStartup() — Claude API call
    │
    ├── hooks/
    │   └── useAIAnalyzer.js        ← useAIAnalyzer(), useDraft() custom hooks
    │
    └── components/
        ├── ui/
        │   ├── Button.jsx          ← Reusable button (primary/ghost/outline/muted)
        │   ├── Card.jsx            ← Dark card wrapper
        │   ├── Badge.jsx           ← Color-coded badges
        │   ├── SectionLabel.jsx    ← Section title label
        │   └── index.js            ← Barrel export
        │
        ├── ProgressBar.jsx         ← Animated step progress
        ├── MultiStepForm.jsx       ← 4-step form wizard (Step1–Step4 inside)
        ├── LoadingScreen.jsx       ← Animated loading with step checklist
        ├── ScoreGauge.jsx          ← Animated SVG circular gauge
        ├── GrowthChart.jsx         ← Recharts area chart (12-month)
        ├── SWOTAnalysis.jsx        ← 4-quadrant SWOT grid
        ├── RiskFactors.jsx         ← Risk cards with progress bars
        └── Dashboard.jsx           ← Full results layout
```

## 🧠 How It Works

1. User fills 4-step form (idea → industry → budget/experience → audience)
2. `useAIAnalyzer` hook calls `aiService.js` → Claude API
3. AI returns structured JSON analysis
4. `calculateScore()` computes hybrid feasibility score
5. `Dashboard` renders all results

## 📈 Scoring Formula

| Factor | Weight |
|--------|--------|
| Experience | 20% |
| Budget | 25% |
| Audience | 15% |
| AI Probability | 40% |
