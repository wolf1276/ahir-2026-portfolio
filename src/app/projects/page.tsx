import type { Metadata } from "next";
import { ProjectCard } from "@/components/developer/project-card";
import { projects } from "@/data/developer-portfolio";

export const metadata: Metadata = {
  title: "Developer Projects",
  description: "Engineering projects by Ahir Sarkar, from Solana milestone escrow and signed settlement to data incident tooling.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return <main className="shell inner-page">
    <p className="eyebrow mono">Project index / {String(projects.length).padStart(2, "0")}</p>
    <h1 className="page-title">Developer projects</h1>
    <p className="page-summary">Protocols, backend tools, and applications. Each case study links to the public code and says what’s working now.</p>
    <div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
  </main>;
}
