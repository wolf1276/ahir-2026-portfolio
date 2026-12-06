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
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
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
    <main className="press-page press-home lab-home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <header className="lab-top">
        <a href="#hero" className="lab-brand" aria-label="Ahir Sarkar, home"><b>AS</b><span>Ahir Sarkar</span></a>
        <nav className="lab-nav" aria-label="Portfolio">
          <a href="#projects">Work</a><a href="#about">About</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
        </nav>
        <a className="lab-top-resume" href="/resume">Résumé <span aria-hidden>↗</span></a>
      </header>

      <section id="hero" className="lab-hero" aria-labelledby="lab-title">
        <div className="lab-hero-copy">
          <p className="lab-code"><span className="lab-dot" aria-hidden /> Developer portfolio <span className="lab-divider" aria-hidden /> Kolkata, India</p>
          <h1 id="lab-title">Ahir<br /> Sarkar<span aria-hidden>.</span></h1>
          <p className="lab-role">Blockchain &amp; Backend Developer</p>
          <p className="lab-intro">I build payment protocols, data tools, and backend systems. I care about how software behaves when a transaction fails, a request repeats, or the inputs are wrong.</p>
          <div className="lab-hero-actions">
            <a className="lab-cta" href="#projects">Explore projects <ArrowDownRight aria-hidden className="size-4" /></a>
            <a className="lab-inline" href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </div>
        <figure className="lab-portrait">
          <div className="lab-portrait-meta"><span>AS / 01</span><span>PROFILE</span></div>
          <div className="lab-portrait-image">
            <Image src={DATA.avatarUrl} alt={DATA.name} width={420} height={460} sizes="(max-width: 720px) 78vw, 460px" priority />
          </div>
          <figcaption className="lab-portrait-meta"><span>AHIR SARKAR</span><span>KOLKATA · IN</span></figcaption>
        </figure>
      </section>

      <ProjectsSection />

      <section id="about" className="lab-about" aria-labelledby="lab-about-title">
        <div>
          <p className="lab-code">01 / Background</p>
          <h2 id="lab-about-title">About me.</h2>
        </div>
        <div className="lab-about-copy">
          <Markdown>{DATA.summary}</Markdown>
          <p>Start with <a href="https://github.com/wolf1276/aftertrace">Aftertrace</a> for data incident tooling or <a href="https://github.com/wolf1276/avensdex">Avensdex</a> for order matching and settlement.</p>
          <nav className="lab-socials" aria-label="Public profiles">
            {Object.entries(DATA.contact.social).filter(([, profile]) => profile.navbar).map(([name, profile]) => (
              <a key={name} href={profile.url} target="_blank" rel="noopener noreferrer">{name} <span aria-hidden>↗</span></a>
            ))}
          </nav>
        </div>
      </section>
      <div className="press-ledger lab-ledger">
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

      <section id="skills" className="lab-skills" aria-labelledby="lab-skills-title">
        <p className="lab-code">02 / Toolkit</p>
        <h2 id="lab-skills-title">Skills.</h2>
        <div className="lab-skill-grid">
          {[
            { group: "Web2", description: "Applications & APIs", items: ["TypeScript", "Node.js", "React / Next.js", "PostgreSQL", "REST APIs"] },
            { group: "Web3", description: "Protocols & contracts", items: ["Rust", "Solidity", "Soroban", "Compact"] },
            { group: "CAD", description: "Mechanical design", items: ["SOLIDWORKS", "Fusion 360", "AutoCAD", "Autodesk Inventor"] },
          ].map(({ group, description, items }) => (
            <article key={group} className="lab-skill">
              <p className="lab-code">{description}</p>
              <h3>{group}</h3>
              <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <div className="press-activity lab-activity">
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
      <div className="press-section lab-achievements">
        <BlurFade delay={BLUR_FADE_DELAY * 13}>
          <HackathonsSection />
        </BlurFade>
      </div>
      <section id="contact" className="press-section lab-contact">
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

      {/* Footer Credits */}
      <footer className="press-footer">
        <p>
          Built and maintained by <span className="font-semibold text-muted-foreground/80">Ahir</span>
        </p>
        <p>&copy; 2026. All rights reserved.</p>
      </footer>
    </main>
  );
}
