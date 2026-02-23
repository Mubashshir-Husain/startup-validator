// ─── Card Component ───────────────────────────────────────────────────────────

export default function Card({ children, className = "", glow = false }) {
  return (
    <div
      className={`
        bg-zinc-900 border border-zinc-800 rounded-2xl
        ${glow ? "shadow-xl shadow-amber-500/5" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
