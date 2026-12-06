import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DATA } from "@/data/resume";
import { portfolioProjects } from "@/data/portfolio-projects";
import { slugify } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: "Ahir Sarkar | Backend & Blockchain Developer" },
  description: DATA.description,
  alternates: { canonical: DATA.url },
  openGraph: { title: "Ahir Sarkar | Backend & Blockchain Developer", description: DATA.description, url: DATA.url, siteName: DATA.name, type: "profile" },
  twitter: { card: "summary_large_image" },
};

const skills = [
  ["Web2", "TypeScript, Node.js, React, PostgreSQL, Docker"],
  ["Web3", "Rust, Solana, Anchor, Soroban, Solidity"],
  ["CAD", "Fusion 360, SOLIDWORKS, AutoCAD"],
];

export default function Page() {
  return (
    <main className="goal-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "WebSite", "@id": `${DATA.url}#website`, url: DATA.url, name: DATA.name },
          { "@type": "ProfilePage", "@id": `${DATA.url}#profile`, url: DATA.url,
            isPartOf: { "@id": `${DATA.url}#website` }, mainEntity: { "@id": `${DATA.url}#person` } },
          { "@type": "Person", "@id": `${DATA.url}#person`, name: DATA.name, url: DATA.url,
            jobTitle: "Backend & Blockchain Developer", description: DATA.description,
            sameAs: Object.values(DATA.contact.social).filter(profile => profile.navbar).map(profile => profile.url) },
        ],
      }).replace(/</g, "\\u003c") }} />
      <a className="goal-skip-link" href="#projects">Skip to projects</a>
      <header className="goal-header" id="hero">
        <Link className="goal-wordmark" href="/" aria-label="Ahir Sarkar home"><span aria-hidden="true" />AS</Link>
        <nav aria-label="Main navigation"><a href="#projects">Projects</a><a href="#about">About</a><Link href="/resume">Résumé ↗</Link></nav>
      </header>

      <section className="goal-intro" aria-labelledby="goal-title">
        <p className="goal-kicker">Kolkata, India</p>
        <h1 id="goal-title">Ahir Sarkar</h1>
        <p className="goal-lead">I build backend tools and blockchain applications, mostly in Rust and TypeScript.</p>
      </section>

      <section className="goal-section" id="projects" aria-labelledby="projects-title">
        <span className="goal-anchor" id="the-work" aria-hidden="true" />
        <div className="goal-section-heading"><h2 id="projects-title">Selected work</h2><span className="goal-kicker">01–04</span></div>
        {portfolioProjects.map((project, index) => {
          const slug = slugify(project.title);
          const href = `/projects/${slug}`;
          return (
            <article className={`goal-project${project.screenshot ? "" : " goal-project-text"}`} id={`project-${slug}`} key={slug}>
              <span className="goal-kicker goal-project-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div className="goal-project-copy">
                <h3><Link href={href}>{project.label}</Link></h3>
                <p>{project.summary}</p>
                <div className="goal-link-row"><Link href={href}>Project details <span aria-hidden="true">↗</span></Link><a href={project.href}>Source <span aria-hidden="true">↗</span></a></div>
              </div>
              {project.screenshot && (
                <Link className="goal-project-image" href={href} aria-label={`Open ${project.label} project`}>
                  <Image src={project.image} {...project.screenshot} sizes="(max-width: 620px) 92vw, (max-width: 1000px) 47vw, 490px" />
                </Link>
              )}
            </article>
          );
        })}
      </section>

      <section className="goal-section goal-about" id="about" aria-labelledby="about-title">
        <span className="goal-anchor" id="the-person" aria-hidden="true" />
        <h2 id="about-title">About</h2>
        <div>
          <p>I study computer science at IEM Kolkata and work as a freelance CAD designer. In software, I’m most interested in escrow, settlement, and data tooling.</p>
          <dl className="goal-skills" id="skills">{skills.map(([label, list]) => <div key={label}><dt>{label}</dt><dd>{list}</dd></div>)}</dl>
          <p className="goal-recognition">Hexafalls 2026: MLH × Solana track winner and third overall.</p>
        </div>
      </section>
      <footer className="goal-footer" id="contact">
        <h2>Contact &amp; links</h2>
        <nav aria-label="Contact and profile links" className="goal-link-row">
          <a href={`mailto:${DATA.contact.email}`}>Email ↗</a>
          {Object.values(DATA.contact.social).filter(profile => profile.navbar).map(profile => <a key={profile.url} href={profile.url}>{profile.name} ↗</a>)}
          <Link href="/resume">Résumé ↗</Link><a href="/resume.pdf" download>PDF ↓</a><Link href="/gallery">Gallery ↗</Link>
        </nav>
      </footer>
    </main>
  );
}
