import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import { portfolioProjects } from "@/data/portfolio-projects";
import { slugify } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };
const getProject = (slug: string) => portfolioProjects.find(project => slugify(project.title) === slug);

export function generateStaticParams() {
  return portfolioProjects.map(project => ({ slug: slugify(project.title) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.label,
    description: project.summary,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title: `${project.label} | ${DATA.name}`,
      description: project.summary,
      url: new URL(`/projects/${slug}`, DATA.url),
      type: "article",
      images: project.screenshot ? [{ url: project.image, alt: project.screenshot.alt }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main className="goal-page goal-case">
      <header className="goal-header">
        <Link className="goal-wordmark" href="/" aria-label="Ahir Sarkar home"><span aria-hidden="true" />AS</Link>
        <nav aria-label="Project navigation"><Link href="/#projects">All projects</Link><Link href="/resume">Résumé ↗</Link></nav>
      </header>
      <article>
        <div className="goal-intro">
          <p className="goal-kicker">{project.technologies.join(" / ")}</p>
          <h1>{project.label}</h1>
          <p className="goal-lead">{project.summary}</p>
          <div className="goal-link-row">{project.links.map(link => <a key={link.href} href={link.href}>{link.type} ↗</a>)}</div>
        </div>
        {project.screenshot && (
          <div className="goal-project-image"><Image src={project.image} {...project.screenshot} sizes="(max-width: 840px) 92vw, 800px" priority /></div>
        )}
        <section className="goal-section goal-about" aria-labelledby="implementation">
          <h2 id="implementation">How it works</h2><p>{project.detail}</p>
        </section>
      </article>
    </main>
  );
}
