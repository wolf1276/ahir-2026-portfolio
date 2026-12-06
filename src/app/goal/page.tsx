import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";
import { DATA } from "@/data/resume";
import { slugify } from "@/lib/utils";
import WorkSection from "@/components/section/work-section";
import GitHubActivitySection from "@/components/section/github-activity-section";
import LeetCodeStatsSection from "@/components/section/leetcode-stats-section";
import HackathonsSection from "@/components/section/hackathons-section";
import ContactSection from "@/components/section/contact-section";
import GallerySection from "@/components/section/gallery-section";
import QuoteSection from "@/components/section/quote-section";
import { chapters } from "@/components/section/projects-section";
import GoalNavigation from "./goal-navigation";
import "./goal.css";

export const metadata: Metadata = {
  title: "An independent practice",
  description: "Ahir Sarkar — selected software, systems, and experiments. An independent practice in building things that work.",
  alternates: { canonical: "https://www.ahirrr.in/goal" },
  openGraph: {
    title: "Ahir Sarkar — An independent practice",
    description: DATA.description,
    url: "https://www.ahirrr.in/goal",
    type: "profile",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Ahir Sarkar’s developer portfolio" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

const projects = ["Doodle", "ZEKURA", "Kairos", "Voyra"].map(title => DATA.projects.find(project => project.title === title)!);
const navigation = [
  ["the-person", "About"], ["the-work", "Projects"], ["experience", "Experience"],
  ["education", "Education"], ["skills", "Skills"], ["activity", "Activity"],
  ["hackathons", "Achievements"], ["contact", "Contact"], ["gallery", "Gallery"],
] as const;

export default function GoalPage() {
  return (
    <main className="goal-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "ProfilePage", url: "https://www.ahirrr.in/goal",
        mainEntity: { "@type": "Person", name: DATA.name, url: DATA.url, description: DATA.description,
          image: new URL(DATA.avatarUrl, DATA.url).href,
          sameAs: Object.values(DATA.contact.social).filter(profile => profile.navbar).map(profile => profile.url) },
      }).replace(/</g, "\\u003c") }} />
      <a className="goal-skip-link" href="#the-work">Skip to selected work</a>
      <header className="goal-header" id="hero">
        <Link className="goal-wordmark" href="/goal" aria-label="Ahir Sarkar home"><span aria-hidden="true" />Ahir Sarkar</Link>
        <span className="goal-header-note">BLOCKCHAIN & BACKEND / KOLKATA, IN</span>
        <GoalNavigation items={navigation} />
      </header>

      <section className="goal-intro" aria-labelledby="goal-title">
        <h1 id="goal-title"><span className="goal-circle-word">WHO</span> IS<br />AHIR SARKAR?</h1>
        <p>A developer working at the intersection of interfaces, backend systems and blockchain protocols. An independent practice in making complex things understandable, and useful things work.</p>
      </section>
      <div className="goal-cover">
        <figure className="goal-hero-image">
          <Image src={DATA.avatarUrl} alt="Ahir Sarkar’s illustrated avatar" width={400} height={400} priority sizes="(max-width: 760px) 88vw, 400px" />
        </figure>
        <div className="goal-cover-note"><span>SOFTWARE / SYSTEMS<br />AN INDEPENDENT PRACTICE</span><p>Less assumption.<br />More intention.</p><a href="#the-work">Explore the work <span aria-hidden="true">↘</span></a></div>
      </div>
      <div className="goal-facts">
        <div><small>Based in:</small><a href={DATA.locationLink} target="_blank" rel="noreferrer">INDIA / KOLKATA ↗</a></div>
        <div><small>Working with:</small><p>RUST / TYPESCRIPT</p></div>
        <div className="goal-socials">
          <a href={DATA.contact.social.GitHub.url} target="_blank" rel="noreferrer" aria-label="GitHub">gh</a>
          <a href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
        </div>
      </div>

      <section className="goal-editorial-section goal-person" id="the-person">
        <span className="goal-anchor" id="about" aria-hidden="true" />
        <div className="goal-section-heading"><h2>THE PERSON</h2><span>Computer science / IEM Kolkata</span></div>
        <div className="goal-person-copy">
          <p>I build payment protocols, data tools, and backend systems. I care about how software behaves when a transaction fails, a request repeats, or the inputs are wrong.</p>
          <Markdown>{DATA.summary}</Markdown>
          <p>Start with <a href="https://github.com/wolf1276/aftertrace">Aftertrace</a> for data incident tooling or <a href="https://github.com/wolf1276/avensdex">Avensdex</a> for order matching and settlement.</p>
          <div className="goal-link-row"><Link href="/resume">View résumé ↗</Link><a href="/resume.pdf" target="_blank" rel="noreferrer">Download résumé ↗</a></div>
        </div>
      </section>

      <section className="goal-section" id="the-work">
        <span className="goal-anchor" id="projects" aria-hidden="true" />
        <div className="goal-section-heading"><h2>THE WORK</h2><p>Four explorations of systems, trust, and useful software.</p></div>
        <div className="goal-project-grid">
          {projects.map((project, index) => (
            <article className="goal-project" id={`project-${slugify(project.title)}`} key={project.title}>
              <Link className="goal-project-image" href={`/projects/${slugify(project.title)}`} aria-label={`Open ${project.label}`}>
                <Image src={project.image} alt={`${project.label} project interface`} width={project.title === "Doodle" ? 3167 : project.title === "Kairos" ? 2308 : project.title === "Voyra" ? 1397 : 1440} height={project.title === "Doodle" ? 1712 : project.title === "Kairos" ? 1247 : project.title === "Voyra" ? 755 : 900} sizes="(max-width: 760px) 88vw, 550px" />
              </Link>
              <div className="goal-project-title"><h3><Link href={`/projects/${slugify(project.title)}`}>{project.label} ↗</Link></h3><span>BUILD/0{index + 1}</span></div>
              <p className="goal-project-type">{project.dates}</p>
              <p>{project.description}</p>
              <div className="goal-project-meta"><span>{project.technologies.join(" / ")}</span><span className="goal-project-status">{chapters.find(chapter => chapter.title === project.title)?.note}</span></div>
              <details className="goal-project-details">
                <summary>Implementation & workflow <span aria-hidden="true">+</span></summary>
                <h4>{chapters.find(chapter => chapter.title === project.title)?.heading}</h4>
                <p>{project.implementation}</p>
                {chapters.filter(chapter => chapter.title === project.title).map(chapter => <figure className="goal-project-illustration" key={chapter.title}><Image src={chapter.image} alt={chapter.alt} width={1000} height={800} sizes="(max-width: 760px) 88vw, 550px" /><figcaption>{chapter.caption} / {chapter.note}</figcaption></figure>)}
                <ol>{chapters.find(chapter => chapter.title === project.title)?.steps.map(([title, details]) => <li key={title}><strong>{title}</strong><span>{details}</span></li>)}</ol>
              </details>
              <div className="goal-link-row"><Link href={`/projects/${slugify(project.title)}`}>Open {project.label} ↗</Link>{project.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.type} ↗</a>)}</div>
            </article>
          ))}
        </div>
      </section>

      <div className="goal-background-grid">
        <section className="goal-section" id="experience">
          <span className="goal-anchor" id="work" aria-hidden="true" />
          <div className="goal-section-heading"><h2>THE EXPERIENCE</h2></div>
          <WorkSection />
        </section>
        <section className="goal-section" id="education">
          <div className="goal-section-heading"><h2>THE EDUCATION</h2></div>
          {DATA.education.map(education => (
            <a href={education.href} key={education.school} target="_blank" rel="noreferrer" className="goal-education-row">
              <Image src={education.logoUrl} alt="" width={40} height={40} />
              <div><h3>{education.school} ↗</h3><p>{education.degree}</p><small>{education.start} — {education.end}</small><p>{education.description}</p></div>
            </a>
          ))}
          <div className="goal-practice-note" id="the-practice"><h3>THE PRACTICE</h3><p>From the interface to the contract, each layer has a job. The tools change with the problem. Clear boundaries, readable code, and careful validation do not.</p></div>
        </section>
      </div>

      <section className="goal-section" id="skills">
        <div className="goal-section-heading"><h2>THE TOOLKIT</h2><p>Every discipline. Every tool.</p></div>
        <div className="goal-full-skills">
          {Object.entries(DATA.skills).map(([category, skills]) => <div key={category}><h3>{category}</h3><ul>{skills.map(skill => <li key={skill.name}><skill.icon className="size-4 shrink-0" /><span>{skill.name}</span></li>)}</ul></div>)}
        </div>
      </section>

      <section className="goal-section" id="activity">
        <div className="goal-section-heading"><h2>THE ACTIVITY</h2><p>Public contributions and problem solving.</p></div>
        <div className="goal-activity-grid"><GitHubActivitySection color="A91438" /><LeetCodeStatsSection palette="burgundy" /></div>
      </section>
      <div className="goal-section goal-achievements"><HackathonsSection /></div>

      <section className="goal-editorial-section goal-intent" id="the-intent">
        <div className="goal-section-heading"><h2>THE INTENT</h2></div>
        <div><p>Build things that hold up outside the demo. Make the rules explicit. Keep the interface human. Leave the system easier to understand than it was before.</p><p>If that sounds like the kind of work you want to make, let’s talk.</p></div>
      </section>
      <section id="contact" className="goal-section goal-contact-section">
        <ContactSection />
        <div className="goal-all-links">
          {Object.entries(DATA.contact.social).map(([name, profile]) => <a key={name} href={profile.url} target={profile.url.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">{profile.name} ↗</a>)}
          <Link href="/resume">Résumé ↗</Link><a href="/resume.pdf" target="_blank" rel="noreferrer">Download résumé ↗</a><a href={`tel:${DATA.contact.tel}`}>{DATA.contact.tel}</a>
        </div>
      </section>
      <div className="goal-closing-grid">
        <div className="goal-section goal-gallery"><GallerySection /></div>
        <section id="quote" className="goal-section goal-quote-section"><QuoteSection /></section>
      </div>
      <footer className="goal-footer">
        <Link href="/goal">Ahir Sarkar</Link>
        <nav aria-label="Footer navigation">{navigation.map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}</nav>
        <div className="goal-all-links">
          {Object.entries(DATA.contact.social).filter(([, profile]) => profile.navbar).map(([name, profile]) => <a key={name} href={profile.url} target="_blank" rel="noreferrer">{name} ↗</a>)}
          <Link href="/resume">Résumé ↗</Link><a href={`mailto:${DATA.contact.email}`}>Email ↗</a><Link href="/gallery">Gallery ↗</Link>
        </div>
        <small>Built and maintained by Ahir. © 2026. <span>Layout study after <a href="https://www.behance.net/gallery/120747483/Maison-Margiela-website-concept" target="_blank" rel="noreferrer">Kateryna Didovets</a>.</span></small>
      </footer>
    </main>
  );
}
