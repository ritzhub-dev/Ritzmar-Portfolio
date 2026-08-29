import { ArrowRight, Download, Mail, TrendingUp, Code2 } from "lucide-react";
import { portfolioContent, personal } from "../data/content";

export default function Hero({ mode }) {
  const c = portfolioContent[mode];
  const isData = mode === "data";

  return (
    <section id="home" className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28">
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div
          className="absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full opacity-[0.16] blur-3xl transition-colors duration-500"
          style={{ background: "var(--accent)" }}
        />
        <div className="absolute inset-0 opacity-[0.35]">
          {isData ? <DotField /> : <LineField />}
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* Left column */}
        <div key={mode} className="animate-fade-up">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-hairline bg-raised px-3.5 py-1.5 font-mono text-xs text-secondary">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            {c.heroKicker}
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-primary sm:text-5xl lg:text-[3.4rem]">
            {c.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
            {c.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_var(--accent)] transition-transform hover:-translate-y-0.5"
            >
              {c.ctaPrimary}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={personal.resumeUrl[mode]}
              download
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-raised px-5 py-3 text-sm font-semibold text-primary transition-colors hover:border-accent"
            >
              <Download size={16} />
              {c.ctaSecondary}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-secondary transition-colors hover:text-primary"
            >
              <Mail size={16} />
              {c.ctaTertiary}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-hairline pt-6">
            <Stat label="Graduation" value="2026" />
            <Stat label="Honor" value="Cum Laude" />
            <Stat label={isData ? "Focus" : "Stack"} value={isData ? "Analytics & BI" : "React · Node · SQL"} />
          </div>
        </div>

        {/* Right column — visual panel */}
        <div className="relative mx-auto w-full max-w-sm">
          <div className="relative animate-float">
            <div
              className="absolute -inset-4 rounded-[2rem] opacity-40 blur-2xl transition-colors duration-500"
              style={{ background: "var(--accent)" }}
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-hairline bg-raised p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-[11px] text-secondary">
                  {isData ? <TrendingUp size={13} className="accent" /> : <Code2 size={13} className="accent" />}
                  {isData ? "analytics.session" : "dev.session"}
                </div>
                <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-medium accent">
                  live
                </span>
              </div>

              <div className="relative mx-auto mt-6 h-40 w-40 overflow-hidden rounded-full border-4 border-hairline sm:h-44 sm:w-44">
                <img
                  src={personal.profileImage}
                  alt={`Portrait of ${personal.name}`}
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              </div>

              <p className="mt-5 text-center font-display text-lg font-semibold text-primary">
                {personal.name}
              </p>
              <p className="text-center text-xs text-secondary">{c.title}</p>

              <div className="mt-6 grid grid-cols-3 gap-2">
                {(isData
                  ? ["Power BI", "Python", "SQL"]
                  : ["React", "Node.js", "PostgreSQL"]
                ).map((t) => (
                  <div
                    key={t}
                    className="rounded-lg border border-hairline bg-surface py-2 text-center font-mono text-[10px] text-secondary"
                  >
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute -top-5 -left-6 hidden rounded-2xl border border-hairline bg-raised px-4 py-3 shadow-xl sm:block">
            <p className="font-display text-xl font-bold accent">2026</p>
            <p className="font-mono text-[10px] text-secondary">Cum Laude Graduate</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <p className="font-display text-base font-semibold text-primary">{value}</p>
      <p className="text-xs text-secondary">{label}</p>
    </div>
  );
}

function DotField() {
  return (
    <svg className="h-full w-full" aria-hidden="true">
      <defs>
        <pattern id="dotfield" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="var(--accent)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#dotfield)" />
    </svg>
  );
}

function LineField() {
  return (
    <svg className="h-full w-full" aria-hidden="true">
      <defs>
        <pattern id="linefield" width="34" height="34" patternUnits="userSpaceOnUse">
          <path d="M0 34 L34 0" stroke="var(--accent)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#linefield)" />
    </svg>
  );
}
