// ─── SectionLabel Component ───────────────────────────────────────────────────

export default function SectionLabel({ children }) {
  return (
    <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">
      {children}
    </p>
  );
}
