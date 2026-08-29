import {
  LineChart,
  BarChart3,
  Workflow,
  Code2,
  LayoutTemplate,
  Server,
  Database,
  Terminal,
  Sparkles,
} from "lucide-react";
import { dataSkills, developerSkills } from "../data/skills";

const ICONS = {
  LineChart,
  BarChart3,
  Workflow,
  Code2,
  LayoutTemplate,
  Server,
  Database,
  Terminal,
  Sparkles,
};

export default function Skills({ mode }) {
  const groups = mode === "data" ? dataSkills : developerSkills;

  return (
    <section id="skills" className="border-t border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 max-w-xl">
          <span className="font-mono text-xs uppercase tracking-widest accent">Skills</span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
            Tools I reach for
          </h2>
          <p className="mt-3 text-secondary">
            {mode === "data"
              ? "Grouped by how I actually use them \u2014 from raw data to a finished dashboard."
              : "Grouped by layer \u2014 from interface, to server, to database."}
          </p>
        </div>

        <div key={mode} className="animate-fade-up grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2">
          {groups.map((group) => {
            const Icon = ICONS[group.icon] ?? Sparkles;
            return (
              <div key={group.category} className="rounded-2xl border border-hairline bg-raised p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft">
                    <Icon size={18} className="accent" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-primary">{group.category}</h3>
                </div>

                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className={`rounded-lg border px-3 py-2.5 transition-colors ${
                        item.highlight
                          ? "border-accent/40 bg-accent-soft"
                          : "border-hairline bg-surface"
                      }`}
                    >
                      <p className="text-sm font-medium text-primary">{item.name}</p>
                      <p className="text-[11px] text-secondary">{item.note}</p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
