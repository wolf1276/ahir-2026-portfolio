import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/developer-portfolio";

export const metadata: Metadata = {
  title: "Project Gallery",
  description: "Project visuals from Ahir Sarkar’s developer portfolio.",
  alternates: { canonical: "/gallery" },
  robots: { index: false, follow: true },
};

export default function GalleryPage() {
  const pictured = projects.flatMap((project) => project.image ? [{ ...project, image: project.image }] : []);
  return <main className="shell inner-page">
    <p className="eyebrow mono">Project archive / visual notes</p>
    <h1 className="page-title">Project gallery</h1>
    <p className="page-summary">Visuals from selected projects. Follow the case-study links for implementation notes and public source.</p>
    <div className="gallery-grid">{pictured.map((project) => <figure key={project.slug} className="detail-block gallery-item">
      <Image src={project.image} alt={`${project.name} project visual`} width={1400} height={750} sizes="(max-width: 510px) 100vw, 50vw" />
      <figcaption><h2>{project.name}</h2><p>{project.summary}</p><Link className="text-link" href={`/projects/${project.slug}`}>Read the case study <ArrowUpRight size={15} aria-hidden="true" /></Link></figcaption>
    </figure>)}</div>
  </main>;
}
