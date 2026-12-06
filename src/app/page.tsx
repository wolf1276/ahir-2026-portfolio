/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import Image from "next/image";
import { DATA } from "@/data/resume";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Markdown from "react-markdown";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import GitHubActivitySection from "@/components/section/github-activity-section";
import { ArrowUpRight, Mail } from "lucide-react";
import type { Metadata } from "next";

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

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="sky-profile">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <section id="hero" className="sky-hero" aria-labelledby="profile-name">
        <div className="sky-hero-copy">
          <h1 id="profile-name">Ahir Sarkar — Backend &amp; Blockchain Developer</h1>
          <p className="sky-role">Software developer &amp; Computer Science undergraduate</p>
          <p className="sky-intro">I build backend tools and blockchain applications in Rust and TypeScript. My projects cover milestone escrow, privacy-preserving order matching, and policy-controlled wallets.</p>
          <div className="sky-actions">
            <a href="#projects">Explore my work <ArrowUpRight size={16} aria-hidden /></a>
            <a href="#contact">Get in touch <ArrowUpRight size={16} aria-hidden /></a>
          </div>
        </div>
        <div className="sky-portrait overflow-hidden">
          <Image src={DATA.avatarUrl} alt={DATA.name} width={400} height={400} sizes="(max-width: 720px) 96px, (max-width: 1023px) 180px, 240px" preload className="h-full w-full object-cover" />
        </div>
      </section>
      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="text-xl font-bold">About</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <Markdown
                components={{
                  em: ({ node, ...props }) => (
                    <span className="underline underline-offset-4 not-italic" {...props} />
                  ),
                }}
              >
                {"I'm Ahir, a Computer Science student at _IEM Kolkata_. I started with CAD and now build backend systems and blockchain applications. I’m most interested in escrow, settlement, and developer tooling. I also support builders as a Stellar and Midnight ambassador."}
              </Markdown>
            </div>
<BlurFade delay={BLUR_FADE_DELAY * 4.5} className="mt-4">
  <Button asChild>
    <Link href="/resume">View Resume</Link>
  </Button>
</BlurFade>
          </BlurFade>
        </div>
      </section>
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
                  className="flex items-center gap-x-3 justify-between group"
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
                      <div className="font-semibold leading-none flex items-center gap-2">
                        {education.school}
                        <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" aria-hidden />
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
                  <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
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
          <div className="flex flex-col gap-y-6">
            {Object.entries(DATA.skills).map(([category, skills]) => (
              <div key={category} className="flex flex-col gap-y-2">
                <BlurFade delay={BLUR_FADE_DELAY * 9.5}>
                  <h3 className="text-sm font-semibold text-muted-foreground">{category}</h3>
                </BlurFade>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, id) => (
                    <BlurFade key={skill.name} delay={BLUR_FADE_DELAY * 10 + id * 0.05}>
                      <div className="border bg-background border-border ring-2 ring-border/20 rounded-xl h-8 w-fit px-4 flex items-center gap-2">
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
      <BlurFade delay={BLUR_FADE_DELAY * 11}>
        <ProjectsSection />
      </BlurFade>
      <GitHubActivitySection />
      <section id="leadership" className="sky-list">
        <h2>Leadership &amp; Extracurricular</h2>
        {DATA.work.filter(role => role.company !== "Freelance").map(role => (
          <div className="sky-list-entry" key={role.company}>
            <div><h3>{role.title}</h3><span>{role.end}</span></div>
            <p>{role.company}</p>
            <p>{{
              "Stellar Development Foundation": "Run technical sessions and help developers get started on Stellar.",
              "Midnight": "Help developers build privacy-preserving applications through community sessions.",
              "Builder Base": "Organize events and workshops with the core team.",
            }[role.company]}</p>
          </div>
        ))}
      </section>
      <section id="hackathons" className="sky-list">
        <h2>Hackathons &amp; Awards</h2>
        {[...DATA.hackathons].reverse().slice(0, 3).map(award => (
          <div className="sky-list-entry" key={award.title}>
            <div><h3>{award.title}</h3><span>{award.dates}</span></div>
            <p>{award.win}</p>
          </div>
        ))}
      </section>
      <footer id="contact" className="sky-contact" aria-labelledby="contact-title">
        <div className="sky-contact-top">
          <div><p>Have something in mind?</p><h2 id="contact-title">Let&apos;s<br />connect.</h2></div>
          <p className="sky-contact-description">Open to backend, systems, and blockchain engineering opportunities.</p>
        </div>
        <div className="sky-contact-bottom">
          <div className="sky-contact-links">
            <a href={`mailto:${DATA.contact.email}`}><Mail size={16} aria-hidden />{DATA.contact.email}</a>
            <div>{Object.values(DATA.contact.social).filter(profile => profile.navbar).map(profile => <a key={profile.url} href={profile.url}>{profile.name}</a>)}<Link href="/gallery">Gallery</Link><Link href="/resume">Résumé</Link></div>
          </div>
          <p className="sky-contact-location">Based in<br />{DATA.location}</p>
        </div>
        <div className="sky-skyline" aria-hidden="true" />
      </footer>
    </main>
  );
}
