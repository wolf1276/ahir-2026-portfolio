import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, BookOpen, Briefcase, Code2, GraduationCap, MapPin, Moon, Sun, Trophy } from "lucide-react";
import { DATA } from "@/data/resume";
import { slugify } from "@/lib/utils";
import GitHubActivitySection from "@/components/section/github-activity-section";
import "./studio-profile.css";

const SITE_URL = "https://www.ahirrr.in/";
const HOME_TITLE = "Ahir Sarkar | Backend & Blockchain Developer";
const HOME_DESCRIPTION =
  "Ahir Sarkar is a developer in Kolkata building backend systems and blockchain applications with Rust and TypeScript.";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    siteName: "Ahir Sarkar",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Ahir Sarkar | Backend and Blockchain Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

const personId = `${SITE_URL}#ahir-sarkar`;
const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: "Ahir Sarkar",
      alternateName: "Ahir",
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}#profile`,
      url: SITE_URL,
      name: HOME_TITLE,
      description: HOME_DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}#website` },
      mainEntity: {
        "@type": "Person",
        "@id": personId,
        name: DATA.name,
        alternateName: "Ahir",
        url: SITE_URL,
        description: HOME_DESCRIPTION,
        jobTitle: "Backend and Blockchain Developer",
        image: new URL(DATA.avatarUrl, SITE_URL).href,
        sameAs: [
          "https://github.com/wolf1276",
          "https://www.linkedin.com/in/ahir-sarkar/",
          "https://x.com/ahirgrinds",
          "https://medium.com/@ahirsarkar2022",
        ],
      },
    },
  ],
};


const selected = [
  { key: "Doodle", name: "PayGig", art: "paygig", label: "Solana milestone escrow", copy: "An Anchor protocol prototype for holding and releasing milestone payments. Not deployed." },
  { key: "ZEKURA", name: "Zekura", art: "zekura", label: "Private order matching", copy: "A Midnight exchange prototype with on-chain commitments and off-chain matching." },
  { key: "Kairos", name: "Kairos", art: "kairos", label: "Policy-controlled smart wallet", copy: "A Stellar smart wallet with revocable permissions and spend limits, demonstrated on testnet." },
  { key: "Voyra", name: "Voyra", art: "voyra", label: "Shared travel planner", copy: "Save places, view them on a map, and build an itinerary together." },
] as const;

const socials = [DATA.contact.social.GitHub, DATA.contact.social.LinkedIn, DATA.contact.social.X, DATA.contact.social.email];
const stack = [
  { title: "Systems & backend", names: ["Rust", "TypeScript", "Node.js", "PostgreSQL", "Docker"] },
  { title: "Web & blockchain", names: ["React", "Next.js", "Solidity", "Soroban", "Compact"] },
  { title: "CAD & design", names: ["Fusion 360", "SOLIDWORKS", "AutoCAD"] },
];
const skills = Object.values(DATA.skills).flat();
const otherSkills = Object.entries(DATA.skills).map(([category, list]) => ({
  category, items: list.filter(skill => !stack.some(group => group.names.includes(skill.name))),
})).filter(group => group.items.length);

export default function Page() {
  return (
    <main className="studio-profile" id="hero">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData).replace(/</g, "\\u003c") }} />
      <a className="studio-skip" href="#projects">Skip to projects</a>
      <header className="studio-header">
        <div>
          <p className="studio-kicker"><span>AS</span> / DEVELOPER PORTFOLIO</p>
          <h1>Hi, I’m Ahir Sarkar<span>.</span></h1>
          <p className="studio-role">Backend &amp; Blockchain Developer</p>
        </div>
        <div className="studio-header-actions">
          <a className="studio-status" href="#contact"><span aria-hidden="true" /> Open to work</a>
          <label className="studio-toggle" title="Toggle light mode">
            <input type="checkbox" aria-label="Light mode" />
            <Moon className="studio-moon" size={17} aria-hidden="true" />
            <Sun className="studio-sun" size={17} aria-hidden="true" />
          </label>
        </div>
      </header>

      <div className="studio-bento">
        <section className="studio-card studio-about" id="about" aria-labelledby="about-title">
          <Image src={DATA.avatarUrl} alt="Ahir Sarkar" width={140} height={140} preload className="studio-avatar" />
          <h2 id="about-title">About me.</h2>
          <p>I build backend systems and blockchain applications with <strong>Rust</strong> and <strong>TypeScript</strong>. My work includes milestone escrow, private order matching, and wallets with revocable spend permissions.</p>
          <p>I’m a Computer Science student at <strong>IEM Kolkata</strong>. I started in CAD, where a design only works if the parts fit. I bring that same mindset to software.</p>
          <div className="studio-actions"><a className="studio-button" href={DATA.contact.social.X.url}>DM me on X <ArrowUpRight size={15} aria-hidden="true" /></a><Link className="studio-textlink" href="/resume">View résumé <ArrowUpRight size={14} aria-hidden="true" /></Link></div>
        </section>

        <section className="studio-card studio-stack" id="skills" aria-labelledby="stack-title">
          <h2 id="stack-title" className="studio-label"><Code2 size={17} aria-hidden="true" /> Skills &amp; stack</h2>
          {stack.map(group => <div className="studio-skillgroup" key={group.title}>
            <h3>{group.title}</h3>
            <ul className="studio-chips">{group.names.map(name => {
              const skill = skills.find(item => item.name === name);
              return <li key={name}>{skill && <skill.icon className="studio-skill-icon" />} {name}</li>;
            })}</ul>
          </div>)}
          <details className="studio-more">
            <summary>More tools &amp; languages</summary>
            {otherSkills.map(group => <div className="studio-skillgroup" key={group.category}><h3>{group.category}</h3><ul className="studio-chips">{group.items.map(skill => <li key={skill.name}><skill.icon className="studio-skill-icon" /> {skill.name}</li>)}</ul></div>)}
          </details>
        </section>

        <div className="studio-bento-bottom">
          <div className="studio-card studio-location">
            <div className="studio-map" aria-hidden="true"><MapPin size={21} /></div>
            <div><span className="studio-label">Based in</span><a href={DATA.locationLink}>{DATA.location} <ArrowUpRight size={14} aria-hidden="true" /></a><small>Asia/Kolkata · UTC+05:30</small></div>
          </div>
          <nav className="studio-card studio-social" aria-label="Find Ahir online">
            {socials.map(profile => <a key={profile.url} href={profile.url}><profile.icon className="studio-social-icon" />{profile === DATA.contact.social.email ? "Email" : profile.name}</a>)}
          </nav>
        </div>
      </div>

      <section className="studio-section" id="work" aria-labelledby="work-title">
        <h2 id="work-title"><Briefcase size={21} aria-hidden="true" /> Experience</h2>
        <div className="studio-timeline">
          {[...DATA.work].sort((a,b) => Number(b.company === "Freelance") - Number(a.company === "Freelance")).map(role => <article key={role.company}>
            <Image src={role.logoUrl} alt="" width={36} height={36} />
            <div><h3>{role.title}</h3><p className="studio-org">{role.company}</p><p>{role.description}</p></div>
            <small>{role.start === role.end ? role.end : role.start + " – " + role.end}</small>
          </article>)}
        </div>
      </section>

      <section className="studio-section" id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title"><BookOpen size={21} aria-hidden="true" /> Featured projects</h2>
        <p className="studio-section-note">Selected work in backend, blockchain, and full-stack development.</p>
        <div className="studio-project-grid">
          {selected.map(entry => {
            const project = DATA.projects.find(item => item.title === entry.key);
            if (!project) return null;
            const path = "/projects/" + slugify(project.title);
            const live = project.links.find(link => link.type === "Website");
            return <article className="studio-card studio-project" key={entry.key}>
              <div className="studio-project-head"><h3><Link href={path}>{entry.name}</Link></h3>
                <div><a href={project.href} aria-label={entry.name + " on GitHub"}><DATA.contact.social.GitHub.icon className="studio-social-icon" /></a><Link href={path} aria-label={entry.name + " project details"}><ArrowUpRight size={18} aria-hidden="true" /></Link></div>
              </div>
              <p className="studio-project-label">{entry.label}</p><p>{entry.copy}</p>
              <Link href={path} className="studio-project-art" aria-label={"Read the " + entry.name + " case study"}><Image src={"/project-covers/" + entry.art + ".webp"} alt="" fill sizes="(max-width: 680px) 92vw, 510px" /></Link>
              <ul className="studio-chips">{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
              {live && <a className="studio-demo" href={live.href}>Live demo <ArrowUpRight size={14} aria-hidden="true" /></a>}
            </article>;
          })}
        </div>
      </section>

      <div className="studio-detail-grid">
        <section className="studio-section" id="education" aria-labelledby="edu-title">
          <h2 id="edu-title"><GraduationCap size={22} aria-hidden="true" /> Education</h2>
          {DATA.education.map(item => <article className="studio-card studio-compact" key={item.school}><h3><a href={item.href}>{item.school} <ArrowUpRight size={14} aria-hidden="true" /></a></h3><p>{item.degree}</p><small>{item.start} – {item.end}</small><p>{item.description}</p></article>)}
        </section>
        <section className="studio-section" id="hackathons" aria-labelledby="awards-title">
          <h2 id="awards-title"><Trophy size={20} aria-hidden="true" /> Hackathons &amp; awards</h2>
          <div className="studio-card studio-compact studio-awards">{[...DATA.hackathons].reverse().slice(0,3).map(item => <article key={item.title}><h3>{item.title}</h3><small>{item.dates}</small><p>{item.win}</p></article>)}</div>
        </section>
      </div>

      <div id="activity" className="studio-section studio-card studio-activity"><GitHubActivitySection /></div>

      <footer className="studio-section studio-footer" id="contact">
        <div className="studio-card studio-contact"><div><p className="studio-label">Contact</p><h2>Let’s build something.</h2><p>Open to backend, systems, and blockchain engineering opportunities.</p></div><a className="studio-button" href={DATA.contact.social.email.url}>Email me <ArrowUpRight size={15} aria-hidden="true" /></a></div>
        <div className="studio-footline"><small>© {new Date().getUTCFullYear()} Ahir Sarkar</small><nav aria-label="Footer navigation"><a href="#hero">Back to top ↑</a><Link href="/resume">Résumé</Link><Link href="/gallery">Gallery</Link>{Object.values(DATA.contact.social).filter(profile => profile.navbar).map(profile => <a key={profile.url} href={profile.url}>{profile.name}</a>)}</nav></div>
      </footer>
    </main>
  );
}
