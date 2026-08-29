import { GraduationCap, MapPin } from "lucide-react";
import { portfolioContent, personal } from "../data/content";

export default function About({ mode }) {
  const c = portfolioContent[mode];

  return (
    <section id="about" className="border-t border-hairline py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest accent">About</span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
            The short version
          </h2>
          <div className="mt-6 overflow-hidden rounded-2xl border border-hairline">
            <img
              src={personal.profileImage}
              alt={`${personal.name} profile portrait`}
              className="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <p key={mode} className="animate-fade-up text-base leading-relaxed text-secondary sm:text-lg">
            {c.aboutParagraph}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InfoCard
              icon={<GraduationCap size={18} className="accent" />}
              title="Education"
              value="BS Information Technology"
              sub="Cavite State University \u2013 Cavite City Campus"
            />
            <InfoCard
              icon={<MapPin size={18} className="accent" />}
              title="Based in"
              value={personal.location}
              sub="Open to remote & on-site roles"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon, title, value, sub }) {
  return (
    <div className="rounded-2xl border border-hairline bg-raised p-5">
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft">{icon}</div>
      <p className="text-xs font-medium uppercase tracking-wide text-secondary">{title}</p>
      <p className="mt-1 font-display text-sm font-semibold text-primary">{value}</p>
      <p className="mt-0.5 text-xs text-secondary">{sub}</p>
    </div>
  );
}
