import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { DATA } from "@/data/resume";
import { slugify } from "@/lib/utils";

const order = ["Doodle", "ZEKURA", "Kairos", "Voyra"];

export default function ProjectsSection({ lead }: { lead?: ReactNode }) {
  const projects = DATA.projects.filter(project => !lead || project.title !== "Doodle").sort((a, b) => order.indexOf(a.title) - order.indexOf(b.title));

  return (
    <section id="projects" className="manual-projects" aria-labelledby="manual-projects-title">
      <div className="manual-section-heading">
        <div><p className="manual-label">01 / Build archive</p><h2 id="manual-projects-title">Selected projects.</h2></div>
        <p>Scroll to explore one build at a time. Each project links to its source code.</p>
      </div>
      <div className="manual-project-index">
        {lead}
        {projects.map((project, index) => {
          const href = `/projects/${slugify(project.title)}`;
          return (
            <article key={project.title} id={`project-${slugify(project.title)}`} className="manual-project manual-project-scene" aria-labelledby={`project-title-${slugify(project.title)}`}>
              <div className="manual-project-visual manual-project-reveal">
                <p className="manual-label"><span>BUILD {String(index + (lead ? 2 : 1)).padStart(2, "0")}</span><span>PROJECT VISUAL</span></p>
                {project.image && <Link href={href} aria-label={`View ${project.label} project page`}><Image src={project.image} alt={`Original project visual for ${project.label}`} width={1397} height={755} sizes="(max-width: 760px) 94vw, 700px" /></Link>}
              </div>
              <div className="manual-project-info manual-project-reveal">
                <p className="manual-label">{project.dates}</p>
                <h3 id={`project-title-${slugify(project.title)}`}><Link href={href}>{project.label}</Link></h3>
                <p>{project.description}</p>
                <ul aria-label={`${project.label} technologies`}>{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
                <div className="manual-project-links">
                  <Link href={href}>View project ↗</Link>
                  {project.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.type} ↗</a>)}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
