import Image from "next/image";
import Link from "next/link";
import { DATA } from "@/data/resume";
import { slugify } from "@/lib/utils";

export default function ProjectsSection() {
  return (
    <section id="projects" className="press-projects" aria-labelledby="press-project-heading">
      <p className="press-kicker">My Projects</p>
      <h2 id="press-project-heading">Projects</h2>
      <p className="press-project-lede">
        Selected builds in blockchain protocols and full-stack development. Each project links to its source code.
      </p>
      <div className="press-cards">
        {DATA.projects.map((project, index) => {
          const href = `/projects/${slugify(project.title)}`;
          return (
            <article key={project.title} className="press-card">
              <p className="press-card-index"><span>Project {String(index + 1).padStart(2, "0")}</span><span>{project.dates}</span></p>
              <h3><Link href={href}>{project.label}</Link></h3>
              <Link href={href} className="press-card-cover" aria-label={`View ${project.label} project page`}>
                {project.image && <Image src={project.image} alt={`Original project visual for ${project.label}`} width={1397} height={755} sizes="(max-width: 619px) 90vw, (max-width: 1100px) 38vw, 410px" />}
              </Link>
              <p className="press-card-copy">{project.description}</p>
              <ul className="press-tech" aria-label={`${project.label} technologies`}>
                {project.technologies.map((tech) => <li key={tech}>{tech}</li>)}
              </ul>
              <div className="press-card-actions">
                <Link className="press-button" href={href}>View project <span aria-hidden>↗</span></Link>
                <div className="press-source-links">
                  {project.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.type}</a>)}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
