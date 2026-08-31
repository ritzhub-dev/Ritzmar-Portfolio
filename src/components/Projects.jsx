import { useState } from "react";
import { projects } from "../data/projects";
import { portfolioContent } from "../data/content";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function Projects({ mode }) {
  const [active, setActive] = useState(null);
  const c = portfolioContent[mode];

  const list = [...projects].sort((a, b) => (b.featured === a.featured ? 0 : b.featured ? 1 : -1));

  return (
    <section id="projects" className="border-t border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 max-w-xl">
          <span className="font-mono text-xs uppercase tracking-widest accent">Projects</span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
            {c.projectsCategory}
          </h2>
          <p className="mt-3 text-secondary">{c.projectsIntro}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setActive} />
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
