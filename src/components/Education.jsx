import { Award, GraduationCap, Star } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="border-t border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 max-w-xl">
          <span className="font-mono text-xs uppercase tracking-widest accent">Education</span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
            Academic background
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="relative overflow-hidden rounded-2xl border border-hairline bg-raised p-7 sm:p-9">
            <div
              className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-20 blur-2xl"
              style={{ background: "var(--accent)" }}
              aria-hidden="true"
            />
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft">
              <GraduationCap size={20} className="accent" />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold text-primary">
              Bachelor of Science in Information Technology
            </h3>
            <p className="mt-1 text-sm text-secondary">
              Cavite State University – Cavite City Campus
            </p>
            <p className="mt-1 font-mono text-xs text-secondary">Graduated 2026</p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent-soft px-4 py-2">
              <Award size={16} className="accent" />
              <span className="font-display text-sm font-semibold accent">Cum Laude</span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <RecognitionCard icon={<Star size={16} className="accent" />} title="Dean's List" text="Recognized for consistent academic performance." />
            <RecognitionCard icon={<Award size={16} className="accent" />} title="Academic Scholarships" text="Awarded for maintaining academic standing." />
          </div>
        </div>
      </div>
    </section>
  );
}

function RecognitionCard({ icon, title, text }) {
  return (
    <div className="flex-1 rounded-2xl border border-hairline bg-raised p-6">
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft">{icon}</div>
      <p className="font-display text-sm font-semibold text-primary">{title}</p>
      <p className="mt-1 text-xs text-secondary">{text}</p>
    </div>
  );
}
