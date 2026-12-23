import { Link } from "@tanstack/react-router";

import type { projects } from "@/lib/portfolio-data";

type Project = (typeof projects)[number];

export function ProjectPreview({ project }: { project: Project }) {
  return (
    <article className="selected-project">
      <p className="eyebrow text-gold">{project.subtitle}</p>
      <h3 className="mt-4 text-2xl font-semibold">{project.title}</h3>
      <div className="mt-4 flex flex-wrap gap-2">{project.technologies.map((technology) => <span className="rounded-full border border-on-dark/20 px-3 py-1 text-xs text-on-dark/80" key={technology}>{technology}</span>)}</div>
      <p className="mt-4 font-montserrat text-sm leading-relaxed text-on-dark/75">{project.description}</p>
      <Link to="/projects" hash={project.slug} className="mt-6 inline-flex items-center gap-3 font-medium text-gold" aria-label={`View ${project.title}`}>View Project <span aria-hidden="true">↗</span></Link>
    </article>
  );
}
