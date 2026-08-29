import { Mail, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { personal, portfolioContent } from "../data/content";

export default function Contact({ mode }) {
  const c = portfolioContent[mode];

  const links = [
    {
      label: "Email",
      value: personal.email,
      href: `mailto:${personal.email}`,
      icon: Mail,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/ritzcabading",
      href: personal.linkedin,
      icon: LinkedinIcon,
    },
    {
      label: "GitHub",
      value: personal.github || "Add your GitHub link",
      href: personal.github || undefined,
      icon: GithubIcon,
      placeholder: !personal.github,
    },
  ];

  return (
    <section id="contact" className="border-t border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-hairline bg-raised p-8 sm:p-14">
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full opacity-20 blur-3xl"
            style={{ background: "var(--accent)" }}
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-xl text-center">
            <span className="font-mono text-xs uppercase tracking-widest accent">Contact</span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
              Let's work together
            </h2>
            <p className="mt-4 text-secondary">
              Open to {mode === "data" ? "data analyst and BI" : "web developer and full-stack"} opportunities.
              {" "}{c.ctaTertiary === "Contact Me" ? "Feel free to reach out — I usually reply within a day." : ""}
            </p>
          </div>

          <div className="relative mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
            {links.map((link) => {
              const Icon = link.icon;
              const content = (
                <>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft">
                    <Icon size={18} className="accent" />
                  </div>
                  <p className="mt-3 text-xs font-medium uppercase tracking-wide text-secondary">{link.label}</p>
                  <p className="mt-1 truncate text-sm font-medium text-primary">{link.value}</p>
                </>
              );
              return link.href ? (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex flex-col items-start rounded-2xl border border-hairline bg-surface p-5 text-left transition-colors hover:border-accent"
                >
                  {content}
                  <ArrowUpRight size={14} className="mt-2 text-secondary transition-colors group-hover:accent" />
                </a>
              ) : (
                <div
                  key={link.label}
                  className="flex flex-col items-start rounded-2xl border border-dashed border-hairline p-5 opacity-70"
                >
                  {content}
                </div>
              );
            })}
          </div>

          <div className="relative mt-10 flex justify-center">
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_var(--accent)] transition-transform hover:-translate-y-0.5"
            >
              <Mail size={16} />
              Send me an email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
