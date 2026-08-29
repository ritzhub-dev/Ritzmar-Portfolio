import { Briefcase, CheckCircle2 } from "lucide-react";
import { experience } from "../data/experience";

export default function Experience({ mode }) {
  return (
    <section id="experience" className="border-t border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 max-w-xl">
          <span className="font-mono text-xs uppercase tracking-widest accent">Experience</span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
            Where I've applied this
          </h2>
        </div>

        <ol className="relative space-y-10 border-l border-hairline pl-8 sm:pl-10">
          {experience.map((job, i) => (
            <li key={i} className="relative">
              <span className="absolute -left-[41px] top-1 flex h-7 w-7 items-center justify-center rounded-full border border-hairline bg-raised sm:-left-[49px]">
                <Briefcase size={13} className="accent" />
              </span>

              <p className="font-mono text-xs text-secondary">{job.period}</p>
              <h3 className="mt-1 font-display text-xl font-semibold text-primary">{job.role}</h3>
              <p className="text-sm font-medium accent">{job.company}</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-secondary">{job.summary}</p>

              {job.highlights && (
                <ul key={`${mode}-highlights`} className="animate-fade-up mt-4 max-w-2xl space-y-2.5">
                  {job.highlights[mode].map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-secondary">
                      <CheckCircle2 size={15} className="accent mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div key={mode} className="animate-fade-up mt-4 flex flex-wrap gap-2">
                {job.emphasis[mode].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-hairline bg-raised px-3 py-1 text-xs text-secondary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
