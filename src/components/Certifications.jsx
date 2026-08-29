import { Award, ExternalLink, ShieldCheck } from "lucide-react";
import { certifications } from "../data/certifications";

export default function Certifications() {
  if (!certifications || certifications.length === 0) return null;

  return (
    <section id="certifications" className="border-t border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 max-w-xl">
          <span className="font-mono text-xs uppercase tracking-widest accent">Certifications</span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
            Licenses & credentials
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            Certificates earned through self-study and professional training.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <div
              key={i}
              className="group flex flex-col overflow-hidden rounded-2xl border border-hairline bg-raised transition-colors hover:border-accent"
            >
              {cert.image ? (
                <div className="aspect-[4/3] w-full overflow-hidden bg-surface">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/3] w-full items-center justify-center bg-surface">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft">
                    <Award size={24} className="accent" />
                  </div>
                </div>
              )}

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start gap-2">
                  <ShieldCheck size={16} className="accent mt-0.5 shrink-0" />
                  <h3 className="font-display text-sm font-semibold leading-snug text-primary">
                    {cert.title}
                  </h3>
                </div>
                <p className="mt-2 text-xs text-secondary">{cert.issuer}</p>
                <p className="mt-0.5 font-mono text-[11px] text-secondary">{cert.date}</p>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold accent"
                  >
                    Verify credential
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
