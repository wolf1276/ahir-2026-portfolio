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
    <main className="press-page press-home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <header className="press-masthead" id="hero">
        <div className="press-folio"><span>Portfolio</span><span>Developer edition</span><span>Kolkata · India</span></div>
        <h1>{DATA.name}</h1>
        <nav className="press-nav" aria-label="Portfolio">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#work">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <section id="about" aria-labelledby="press-lead-title" className="press-lead">
        <aside className="press-identity">
          <Image src={DATA.avatarUrl} alt={DATA.name} width={420} height={460} sizes="(max-width: 619px) 188px, (max-width: 1056px) 26vw, 270px" priority />
          <p>{DATA.name}</p>
          <Link href="/resume" className="press-button">View Resume <span aria-hidden>↗</span></Link>
        </aside>
        <div className="press-lead-story">
          <h2 id="press-lead-title">Blockchain &amp; Backend Developer</h2>
          <p className="press-byline">About <span aria-hidden>·</span> {DATA.name}</p>
          <div className="press-columns">
            <p>I build payment protocols, data tools, and backend systems. I care about how software behaves when a transaction fails, a request repeats, or the inputs are wrong.</p>
            <Markdown>{DATA.summary}</Markdown>
            <p>Start with <a href="https://github.com/wolf1276/aftertrace">Aftertrace</a> for data incident tooling or <a href="https://github.com/wolf1276/avensdex">Avensdex</a> for order matching and settlement.</p>
          </div>
        </div>
      </section>
      <div className="press-profiles">
        <p>Public profiles</p>
        <nav aria-label="Public profiles">
          {Object.entries(DATA.contact.social).filter(([, profile]) => profile.navbar).map(([name, profile]) => (
            <a key={name} href={profile.url} target="_blank" rel="noopener noreferrer">{name}</a>
          ))}
        </nav>
      </div>
      <ProjectsSection />
      <div className="press-ledger">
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
        <section id="skills">
          <div className="flex min-h-0 flex-col gap-y-4">
            <BlurFade delay={BLUR_FADE_DELAY * 9}>
              <h2 className="text-xl font-bold">Skills</h2>
            </BlurFade>
            <div className="grid grid-cols-1 min-[740px]:grid-cols-2 gap-x-5 gap-y-4">
              {Object.entries(DATA.skills).map(([category, skills]) => (
                <div key={category} className="flex flex-col gap-y-2">
                  <BlurFade delay={BLUR_FADE_DELAY * 9.5}>
                    <h3 className="text-sm font-semibold text-muted-foreground">{category}</h3>
                  </BlurFade>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, id) => (
                      <BlurFade key={skill.name} delay={BLUR_FADE_DELAY * 10 + id * 0.05}>
                        <div className="border bg-background border-border min-h-8 w-fit px-2.5 py-1 flex items-center gap-1.5">
                          {("icon" in skill && typeof skill.icon === "function") && (
                            // @ts-ignore
                            <skill.icon className="size-4 rounded overflow-hidden object-contain" />
                          )}
                          <span className="text-foreground text-sm font-medium">{skill.name}</span>
                        </div>
                      </BlurFade>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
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
