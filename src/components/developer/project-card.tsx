import { ArrowUpRight, ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/data/developer-portfolio";

export function ProjectFlow({ project }: { project: Project }) {
  return (
    <div className={`project-flow tint-${project.tint}`}>
      <span className="flow-label mono"><span aria-hidden="true">⊹</span> System flow</span>
      <ol>
        {project.flow.map((step, index) => (
          <li key={step}><span>{step}</span>{index < project.flow.length - 1 && <ArrowRight size={14} aria-hidden="true" />}</li>
        ))}
      </ol>
    </div>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-card">
      <ProjectFlow project={project} />
      <div className="card-main">
        <p className="project-id mono"><span>{String(index + 1).padStart(2, "0")} / {project.area}</span></p>
        <h3><Link href={`/projects/${project.slug}`}>{project.name} <ArrowUpRight size={23} aria-hidden="true" /></Link></h3>
        <p>{project.summary}</p>
        <ul className="tags" aria-label="Technologies">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        <span className="project-state mono">{project.status}</span>
      </div>
    </article>
  );
}
