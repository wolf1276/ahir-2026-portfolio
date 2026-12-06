/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import Link from "next/link";
import Image from "next/image";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import GallerySection from "@/components/section/gallery-section";
import HackathonsSection from "@/components/section/hackathons-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import GitHubActivitySection from "@/components/section/github-activity-section";
import LeetCodeStatsSection from "@/components/section/leetcode-stats-section";
import { ArrowUpRight } from "lucide-react";
import QuoteSection from "@/components/section/quote-section";
import type { Metadata } from "next";

const SITE_URL = "https://www.ahirrr.in/";
const HOME_TITLE = "Ahir Sarkar | Blockchain & Backend Developer";
const HOME_DESCRIPTION =
  "Ahir Sarkar is a developer in Kolkata focused on blockchain protocols, backend systems, and data tooling. Explore his projects and public source code.";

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
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ahir Sarkar’s developer portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["/og-image.png"],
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
        jobTitle: "Blockchain and Backend Developer",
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

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="press-page press-home manual-home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <header id="hero" className="manual-masthead">
        <div className="manual-utility">
          <a href="#hero">AHIR / PORTFOLIO</a>
          <nav aria-label="Portfolio navigation">
            <a href="#projects">Work</a><a href="#about">About</a><a href="#skills">Skills</a><a href="#contact">Contact</a><Link href="/resume">Résumé ↗</Link>
          </nav>
        </div>
        <div className="manual-title">
          <h1>Ahir Sarkar</h1>
          <p>Blockchain &amp; Backend Developer<br /><span>Kolkata, India</span></p>
        </div>
      </header>

      <section id="about" className="manual-about" aria-labelledby="manual-about-title">
        <div>
          <p className="manual-label">02 / Background</p>
          <h2 id="manual-about-title">About me.</h2>
          <Image src={DATA.avatarUrl} alt={DATA.name} width={120} height={120} className="manual-portrait" loading="lazy" />
        </div>
        <div className="manual-about-text">
          <p>I build payment protocols, data tools, and backend systems. I care about how software behaves when a transaction fails, a request repeats, or the inputs are wrong.</p>
          <Markdown>{DATA.summary}</Markdown>
          <p>Start with <a href="https://github.com/wolf1276/aftertrace">Aftertrace</a> for data incident tooling or <a href="https://github.com/wolf1276/avensdex">Avensdex</a> for order matching and settlement.</p>
          <Link href="/resume">View résumé ↗</Link>
        </div>
      </section>

      <ProjectsSection lead={(
        <article id="project-paygig" className="manual-feature manual-project-scene" aria-labelledby="manual-feature-title">
        <div className="manual-feature-copy manual-project-reveal">
          <p className="manual-label">01 / PayGig</p>
          <h3 id="manual-feature-title">Milestone<br /> payments.</h3>
          <p className="manual-deck">A Solana protocol prototype for milestone-based freelance payments.</p>
          <ol className="manual-flow" aria-label="PayGig milestone payment flow">
            <li><span>01</span><div><strong>Fund a milestone</strong><p>A client deposits the milestone’s payment.</p></div></li>
            <li><span>02</span><div><strong>Hold in escrow</strong><p>Funds sit in a program-controlled token account, not a personal wallet.</p></div></li>
            <li><span>03</span><div><strong>Release to the freelancer</strong><p>Approval or the protocol’s timeout rules allow a payout.</p></div></li>
          </ol>
          <div className="manual-feature-actions">
            <Link className="manual-cta" href="/projects/doodle">Open PayGig <ArrowUpRight aria-hidden className="size-4" /></Link>
            <a href="https://github.com/wolf1276/doodle-hexafalls" target="_blank" rel="noopener noreferrer">Source ↗</a>
          </div>
        </div>

        <figure className="manual-figure manual-project-reveal">
          <div className="manual-figure-head"><span>FIG. 01 / PAYGIG</span><span>PROTOCOL SCHEMATIC</span></div>
          <Image src="/manual/paygig-escrow.svg" alt="Exploded two-dimensional diagram of funding, escrow program, PDA vault, and release to a freelancer" width={660} height={520} sizes="(max-width: 760px) 94vw, 710px" priority unoptimized />
          <figcaption><span>01—04 / Milestone escrow flow</span><span>Prototype · not deployed</span></figcaption>
        </figure>
      </article>
      )} />

      <div className="press-ledger manual-ledger">
        <section id="work">
          <div className="flex min-h-0 flex-col gap-y-6">
            <BlurFade delay={BLUR_FADE_DELAY * 5}>
              <h2 className="text-xl font-bold">Experience</h2>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 6}>
              <WorkSection />
            </BlurFade>
          </div>
        </section>
        <section id="education">
          <div className="flex min-h-0 flex-col gap-y-6">
            <BlurFade delay={BLUR_FADE_DELAY * 7}>
              <h2 className="text-xl font-bold">Education</h2>
            </BlurFade>
            <div className="flex flex-col gap-8">
              {DATA.education.map((education, index) => (
                <BlurFade
                  key={education.school}
                  delay={BLUR_FADE_DELAY * 8 + index * 0.05}
                >
                  <Link
                    href={education.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press-ledger-row group"
                  >
                    <div className="flex items-center gap-x-3 flex-1 min-w-0">
                      {education.logoUrl ? (
                        <img
                          src={education.logoUrl}
                          alt={education.school}
                          className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
                      )}
                      <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                        <div className="font-semibold leading-tight flex items-center gap-2">
                          {education.school}
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" aria-hidden />
                        </div>
                        <div className="font-sans text-sm text-muted-foreground">
                          {education.degree}
                        </div>
                        {education.description && (
                          <div className="font-sans text-xs text-muted-foreground/80 mt-1 leading-relaxed max-w-[500px]">
                            {education.description}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="press-ledger-date text-xs tabular-nums text-muted-foreground">
                      <span>
                        {education.start} - {education.end}
                      </span>
                    </div>
                  </Link>
                </BlurFade>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section id="skills" className="manual-skills" aria-labelledby="manual-skills-title">
        <p className="manual-label">03 / Tools</p>
        <h2 id="manual-skills-title">Selected skills.</h2>
        <div className="manual-skill-index">
          {[
            { label: "Web2", skills: ["TypeScript", "Node.js", "React / Next.js", "PostgreSQL", "REST APIs"] },
            { label: "Web3", skills: ["Rust", "Solidity", "Soroban", "Compact"] },
            { label: "CAD", skills: ["SOLIDWORKS", "Fusion 360", "AutoCAD", "Autodesk Inventor"] },
          ].map(({ label, skills }) => (
            <div key={label}><h3>{label}</h3><ul>{skills.map(skill => <li key={skill}>{skill}</li>)}</ul></div>
          ))}
        </div>
      </section>

      <div className="press-activity">
        <div>
          <BlurFade delay={BLUR_FADE_DELAY * 12}>
            <GitHubActivitySection />
          </BlurFade>
        </div>
        <div>
          <BlurFade delay={BLUR_FADE_DELAY * 12.5}>
            <LeetCodeStatsSection />
          </BlurFade>
        </div>
      </div>
      <div className="press-section">
        <BlurFade delay={BLUR_FADE_DELAY * 13}>
          <HackathonsSection />
        </BlurFade>
      </div>
      <section id="contact" className="press-section">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <ContactSection />
        </BlurFade>
      </section>
      <BlurFade delay={BLUR_FADE_DELAY * 17}>
        <GallerySection />
      </BlurFade>
      <section id="quote">
        <BlurFade delay={BLUR_FADE_DELAY * 18}>
          <QuoteSection />
        </BlurFade>
      </section>

      <footer className="manual-footer">
        <div><p className="manual-label">End of document</p><p>Built and maintained by Ahir. © 2026.</p></div>
        <nav aria-label="Footer links">
          {Object.entries(DATA.contact.social).filter(([, profile]) => profile.navbar).map(([name, profile]) => (
            <a key={name} href={profile.url} target="_blank" rel="noopener noreferrer">{name} ↗</a>
          ))}
          <Link href="/resume">Résumé ↗</Link><a href={`mailto:${DATA.contact.email}`}>Email ↗</a>
        </nav>
      </footer>
    </main>
  );
}
