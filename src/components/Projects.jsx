import { useState } from "react";
import { getProjectsByMode, projects as allProjects } from "../data/projects";
import { portfolioContent } from "../data/content";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function Projects({ mode }) {
  const [active, setActive] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const c = portfolioContent[mode];

  const modeProjects = getProjectsByMode(mode);
  const otherProjects = allProjects.filter((p) => p.mode !== mode);
  const list = showAll ? [...modeProjects, ...otherProjects] : modeProjects;

  return (
    <section id="projects" className="border-t border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <span className="font-mono text-xs uppercase tracking-widest accent">Projects</span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
              {c.projectsCategory}
            </h2>
            <p className="mt-3 text-secondary">{c.projectsIntro}</p>
          </div>

          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-hairline bg-raised px-4 py-2 text-sm font-medium text-secondary transition-colors hover:text-primary"
          >
            {showAll ? "Show current mode only" : "Show all projects"}
          </button>
        </div>

        <div key={`${mode}-${showAll}`} className="animate-fade-up grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setActive} />
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
