import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github, MapPin } from "lucide-react";
import { ProjectCard } from "@/components/developer/project-card";
import { person, projects } from "@/data/developer-portfolio";

const title = "Ahir Sarkar | Blockchain & Backend Developer";
export const metadata: Metadata = {
  title: { absolute: title },
  description: person.description,
  alternates: { canonical: "/" },
  openGraph: { title, description: person.description, url: "/", siteName: person.name, type: "website" },
  twitter: { card: "summary_large_image", title, description: person.description },
};

const identity = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${person.site}/#website`, url: `${person.site}/`, name: person.name, alternateName: "Ahir" },
    {
      "@type": "ProfilePage", "@id": `${person.site}/#profile`,
      url: `${person.site}/`, name: title, description: person.description,
      isPartOf: { "@id": `${person.site}/#website` },
      mainEntity: {
        "@type": "Person", "@id": `${person.site}/#ahir-sarkar`, name: person.name, alternateName: "Ahir",
        url: `${person.site}/`, jobTitle: "Blockchain and Backend Developer",
        image: `${person.site}/me.png`, sameAs: [person.github, person.linkedin, person.x, person.medium],
      },
    },
  ],
};

export default function Home() {
  return (
    <main className="shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(identity).replace(/</g, "\\u003c") }} />
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-text">
          <p className="eyebrow mono"><span className="signal" /> Developer portfolio</p>
          <h1 id="home-title">Ahir Sarkar<span>.</span></h1>
          <p className="hero-role">Blockchain &amp; backend developer</p>
          <p className="hero-intro">I build payment protocols, data tools, and the backend systems that connect them. I like work where the hard part is getting the behavior right, not just making the happy path look good.</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore my work <ArrowRight size={17} aria-hidden="true" /></a>
            <a className="button" href={person.github}><Github size={17} aria-hidden="true" /> GitHub</a>
          </div>
        </div>
        <figure className="hero-portrait">
          <Image src="/me.png" alt="Ahir Sarkar’s illustrated avatar" fill sizes="(max-width: 720px) 280px, 340px" fetchPriority="high" />
          <figcaption className="mono"><MapPin size={15} aria-hidden="true" /> Kolkata, India</figcaption>
        </figure>
      </section>

      <div className="hero-strip mono" aria-label="Areas of focus"><span>01 / Protocols</span><span>02 / Backend systems</span><span>03 / Data infrastructure</span></div>

      <section className="section" id="projects" aria-labelledby="work-title">
        <div className="section-heading" id="work">
          <div><p className="eyebrow mono">01 / Selected work</p><h2 id="work-title">What I’ve built</h2></div>
          <Link className="text-link" href="/projects">All projects <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="project-grid">{projects.slice(0, 3).map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
      </section>

      <section className="section about-section" id="about" aria-labelledby="about-title">
        <div>
          <p className="eyebrow mono">02 / About</p>
          <h2 id="about-title">How I work</h2>
          <p>I’m a computer science student at IEM Kolkata. I started in CAD, where a design only mattered if the parts fit. That’s still how I think about software: be clear about the boundaries, then test what happens when something doesn’t behave as expected.</p>
          <p>My current focus is Rust and TypeScript for backend and protocol work. The projects here document what the code does today, the tradeoffs behind it, and what’s still experimental.</p>
        </div>
        <aside id="skills" className="notes-card" aria-label="Engineering focus">
          <p className="eyebrow mono">Engineering focus</p>
          <dl>
            <div><dt>Backend</dt><dd>API design, state machines, durable data</dd></div>
            <div><dt>Protocols</dt><dd>Escrow, settlement, and wallet policies</dd></div>
            <div><dt>Tooling</dt><dd>Rust, TypeScript, Python, SQL, Docker</dd></div>
          </dl>
          <Link className="text-link" href="/resume">Read my résumé <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </aside>
      </section>

      <section id="contact" className="section contact-section" aria-labelledby="contact-title">
        <div><p className="eyebrow mono">03 / Contact</p><h2 id="contact-title">Let’s build something.</h2><p>I’m interested in backend engineering, protocol work, and open-source collaboration.</p></div>
        <a href={person.email} className="button primary">Email me <ArrowUpRight size={17} aria-hidden="true" /></a>
      </section>

      <p className="community-note">Outside the codebase, I help run developer events, including <a href="https://luma.com/crclyagg">Road to Devcon with ETH Kolkata</a> at IEM.</p>
    </main>
  );
}
