import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { ProjectFlow } from "@/components/developer/project-card";
import { projects } from "@/data/developer-portfolio";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: `${project.name} | Ahir Sarkar`, description: project.summary, url: `/projects/${project.slug}`, type: "article" },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return (
    <main className="shell inner-page project-detail">
      <Link className="text-link" href="/projects"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
      <header className="detail-header">
        <p className="eyebrow mono" style={{ marginTop: "1.8rem" }}>{project.area} / {project.status}</p>
        <h1 className="page-title">{project.name}</h1>
        <p className="page-summary">{project.summary}</p>
        <ul className="tags" aria-label="Technologies">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        <div className="detail-actions">
          <a className="button primary" href={project.source}><Github size={17} aria-hidden="true" /> Read the code</a>
          {project.demo && <a className="button" href={project.demo}>Open demo <ArrowUpRight size={17} aria-hidden="true" /></a>}
        </div>
      </header>
      <ProjectFlow project={project} />
      {project.image && <Image className="detail-image" src={project.image} alt={`${project.name} project visual`} width={1400} height={750} sizes="(max-width: 720px) 100vw, 1120px" />}
      <div className="detail-grid">
        <section className="detail-block">
          <h2>The engineering decisions</h2>
          <p>{project.challenge}</p>
          {project.decisions.map((decision) => <div key={decision.title}><h3>{decision.title}</h3><p>{decision.text}</p></div>)}
        </section>
        <section className="detail-block">
          <h2>What’s verifiable</h2>
          <p>{project.verification}</p>
          <a className="text-link" style={{ marginTop: "1rem" }} href={project.source}>Source and documentation <ArrowUpRight size={15} aria-hidden="true" /></a>
        </section>
      </div>
    </main>
  );
}
