import Image from "next/image";
import Link from "next/link";
import { DATA } from "@/data/resume";
import { slugify } from "@/lib/utils";

const curatedOrder = ["Doodle", "Kairos", "Voyra", "ZEKURA"];

export default function ProjectsSection() {
  const projects = [...DATA.projects].sort((a, b) => curatedOrder.indexOf(a.title) - curatedOrder.indexOf(b.title));
  return (
    <section id="projects" className="lab-work" aria-labelledby="lab-work-title">
      <header className="lab-work-head">
        <div>
          <p className="lab-code">Project archive / {projects.length.toString().padStart(2, "0")} builds</p>
          <h2 id="lab-work-title">Selected work<span aria-hidden>.</span></h2>
        </div>
        <p>Selected builds in blockchain protocols and full-stack development. Each project links to its source code.</p>
      </header>
      <div className="lab-project-grid">
        {projects.map((project, index) => {
          const href = `/projects/${slugify(project.title)}`;
          return (
            <article key={project.title} className="lab-project">
              <div className="lab-project-bar lab-code"><span>{String(index + 1).padStart(2, "0")} / {project.dates}</span><span aria-hidden>↗</span></div>
              <Link href={href} className="lab-project-image" aria-label={`View ${project.label} project page`}>
                {project.image && <Image src={project.image} alt={`Original project visual for ${project.label}`} width={1397} height={755} sizes="(max-width: 720px) 92vw, (max-width: 1450px) 53vw, 690px" />}
              </Link>
              <div className="lab-project-info">
                <h3><Link href={href}>{project.label}</Link></h3>
                <p>{project.description}</p>
                <ul className="lab-project-tech" aria-label={`${project.label} technologies`}>
                  {project.technologies.map((tech) => <li key={tech}>{tech}</li>)}
                </ul>
                <div className="lab-project-links">
                  <Link href={href}>View project <span aria-hidden>↗</span></Link>
                  {project.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.type} <span aria-hidden>↗</span></a>)}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
