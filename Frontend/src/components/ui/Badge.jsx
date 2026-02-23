// ─── Badge Component ──────────────────────────────────────────────────────────

const COLORS = {
  amber:  "bg-amber-950  text-amber-400  border border-amber-800",
  green:  "bg-green-950  text-green-400  border border-green-800",
  red:    "bg-red-950    text-red-400    border border-red-800",
  blue:   "bg-blue-950   text-blue-400   border border-blue-800",
  purple: "bg-purple-950 text-purple-400 border border-purple-800",
};

export default function Badge({ children, color = "amber" }) {
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-semibold ${COLORS[color]}`}>
      {children}
    </span>
  );
}
