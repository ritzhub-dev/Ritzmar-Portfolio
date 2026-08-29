import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "./BrandIcons";

export default function ProjectModal({ project, onClose }) {
  const [activeImage, setActiveImage] = useState(0);
  const images = project ? [project.image, ...project.gallery.filter((g) => g !== project.image)] : [];

  useEffect(() => {
    if (!project) return;
    setActiveImage(0);
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setActiveImage((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setActiveImage((i) => (i - 1 + images.length) % images.length);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-hairline bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
        >
          <X size={17} />
        </button>

        {/* Gallery */}
        <div className="relative aspect-[16/10] w-full bg-black/20">
          <img
            src={images[activeImage]}
            alt={`${project.title} screenshot ${activeImage + 1}`}
            className="h-full w-full object-cover"
          />
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => setActiveImage((i) => (i - 1 + images.length) % images.length)}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm hover:bg-black/80"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => setActiveImage((i) => (i + 1) % images.length)}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm hover:bg-black/80"
              >
                <ChevronRight size={18} />
              </button>
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                {images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    aria-label={`Show screenshot ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      i === activeImage ? "w-5 bg-white" : "w-1.5 bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-wide accent">{project.category}</p>
          <h2 id="project-modal-title" className="mt-1 font-display text-2xl font-semibold text-primary">
            {project.title}
          </h2>
          {project.placeholder && (
            <p className="mt-2 inline-block rounded-full border border-hairline px-3 py-1 text-xs text-secondary">
              Placeholder project — real screenshots &amp; write-up coming soon
            </p>
          )}

          <p className="mt-4 text-sm leading-relaxed text-secondary">{project.description}</p>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field title="Problem" text={project.problem} />
            <Field title="Solution" text={project.solution} />
            <Field title="My role" text={project.role} />
            <Field title="Results" text={project.results} />
          </div>

          <div className="mt-6">
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-secondary">Key features</p>
            <div className="flex flex-wrap gap-2">
              {project.features.map((f) => (
                <span key={f} className="rounded-full bg-accent-soft px-3 py-1 text-xs accent">
                  {f}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-secondary">Technologies</p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span key={t} className="rounded-full border border-hairline px-3 py-1 text-xs text-secondary">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {(project.github || project.demo) && (
            <div className="mt-7 flex flex-wrap gap-3 border-t border-hairline pt-6">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-hairline px-4 py-2 text-sm font-medium text-primary hover:border-accent"
                >
                  <GithubIcon size={15} /> View code
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white"
                >
                  <ExternalLink size={15} /> Live demo
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ title, text }) {
  if (!text) return null;
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-secondary">{title}</p>
      <p className="mt-1 text-sm leading-relaxed text-primary">{text}</p>
    </div>
  );
}
