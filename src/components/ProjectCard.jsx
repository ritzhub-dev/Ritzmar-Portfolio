import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ project, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-hairline bg-raised text-left transition-all hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl"
    >
      <div className="relative aspect-[3/2] overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {project.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] font-medium text-white">
            Featured
          </span>
        )}
        {project.placeholder && (
          <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-sm">
            Placeholder
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[11px] uppercase tracking-wide text-secondary">{project.category}</p>
        <h3 className="mt-1 font-display text-lg font-semibold text-primary">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-secondary">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 3).map((t) => (
            <span key={t} className="rounded-full border border-hairline px-2.5 py-1 text-[11px] text-secondary">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-1 text-sm font-medium accent">
          View details
          <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </button>
  );
}
