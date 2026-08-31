import { Code2, BarChart3 } from "lucide-react";

export default function ModeToggle({ mode, setMode, compact = false }) {
  const options = [
    { key: "developer", label: "Developer", short: "Developer", Icon: Code2 },
    { key: "data", label: "Data Analyst", short: "Analyst", Icon: BarChart3 },
  ];

  return (
    <div
      role="radiogroup"
      aria-label="Portfolio mode"
      className={`relative inline-flex items-center rounded-full border border-hairline bg-raised p-1 text-sm ${
        compact ? "text-xs" : ""
      }`}
    >
      <span
        className="absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-accent transition-transform duration-300 ease-out"
        style={{
          transform: mode === "data" ? "translateX(calc(100% + 8px))" : "translateX(0)",
        }}
        aria-hidden="true"
      />
      {options.map((opt) => {
        const active = mode === opt.key;
        return (
          <button
            key={opt.key}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setMode(opt.key)}
            className={`relative z-10 flex items-center gap-1.5 rounded-full font-medium transition-colors duration-300 whitespace-nowrap ${
              compact ? "px-2.5 py-1.5" : "px-3.5 py-1.5"
            } ${active ? "text-white" : "text-secondary hover:text-primary"}`}
          >
            <opt.Icon size={compact ? 13 : 15} aria-hidden="true" />
            {compact ? (
              <span>{opt.short}</span>
            ) : (
              <>
                <span className="hidden sm:inline">{opt.label}</span>
                <span className="sm:hidden">{opt.short}</span>
              </>
            )}
          </button>
        );
      })}
    </div>
  );
}
