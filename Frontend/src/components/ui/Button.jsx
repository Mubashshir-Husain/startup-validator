// ─── Button Component ─────────────────────────────────────────────────────────

const SIZES = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const VARIANTS = {
  primary: "bg-gradient-to-r from-amber-500 to-red-500 text-black shadow-lg hover:opacity-90 active:scale-95",
  ghost:   "border border-zinc-700 text-zinc-500 hover:text-zinc-300 hover:border-zinc-500",
  outline: "border border-amber-500 text-amber-400 hover:bg-amber-950",
  muted:   "bg-zinc-800 border border-zinc-700 text-zinc-400 hover:bg-zinc-700",
};

export default function Button({
  children,
  onClick,
  variant = "primary",
  size = "md",
  disabled = false,
  className = "",
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center font-bold rounded-xl
        transition-all duration-200 focus:outline-none select-none
        ${SIZES[size]}
        ${disabled ? "opacity-30 cursor-not-allowed" : VARIANTS[variant]}
        ${className}
      `}
    >
      {children}
    </button>
  );
}
