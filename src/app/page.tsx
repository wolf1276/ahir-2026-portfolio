/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA } from "@/data/resume";
import Link from "next/link";
import { Button } from "@/components/ui/button";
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
    <main className="edition-home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <section id="hero" aria-labelledby="edition-name">
        <div className="edition-hero-stage">
          <h1 id="edition-name">
            <BlurFadeText delay={BLUR_FADE_DELAY} className="edition-name" yOffset={8} text="Ahir Sarkar" />
          </h1>
          <div className="edition-hero-lede">
            <BlurFadeText
              delay={BLUR_FADE_DELAY}
              className="edition-lede"
              text="I build payment protocols, data tools, and backend systems. I care about how software behaves when a transaction fails, a request repeats, or the inputs are wrong."
            />
            <a className="edition-stamp" href="#projects" aria-label="Jump to projects"><ArrowDownRight size={25} strokeWidth={2.7} aria-hidden="true" /></a>
          </div>
          <BlurFade delay={BLUR_FADE_DELAY} className="edition-portrait">
            <div className="edition-portrait-print">
              <Avatar className="edition-avatar">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
              <span className="edition-portrait-cross" aria-hidden="true">+</span>
            </div>
          </BlurFade>
          <div className="edition-ticket" aria-hidden="true"><span>Fig. 01</span><span className="edition-barcode" /><span>AS / 2026</span></div>
          <span className="edition-stage-index" aria-hidden="true">Profile / 01<br />Digital edition</span>
        </div>
        <div className="edition-role-band">
          <BlurFadeText delay={BLUR_FADE_DELAY} className="edition-role" text="Blockchain & Backend Developer" />
          <span aria-hidden="true">AS / 01</span>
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
                {DATA.summary}
              </Markdown>
              <p className="mt-3">
                Start with <a href="https://github.com/wolf1276/aftertrace">Aftertrace</a>{" "}
                for data incident tooling or <a href="https://github.com/wolf1276/avensdex">Avensdex</a>{" "}
                for order matching and settlement.
              </p>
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
            {Object.entries(DATA.skills).map(([category, skills], categoryIndex) => (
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
      <BlurFade className="edition-projects" delay={BLUR_FADE_DELAY * 11}>
        <ProjectsSection />
      </BlurFade>
      <section id="github-activity">
        <BlurFade delay={BLUR_FADE_DELAY * 12}>
          <GitHubActivitySection />
        </BlurFade>
      </section>
      <section id="leetcode-stats">
        <BlurFade delay={BLUR_FADE_DELAY * 12.5}>
          <LeetCodeStatsSection />
        </BlurFade>
      </section>
      <section id="hackathons">
        <BlurFade delay={BLUR_FADE_DELAY * 13}>
          <HackathonsSection />
        </BlurFade>
      </section>
      <section id="contact">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <ContactSection />
        </BlurFade>
      </section>
      <BlurFade className="edition-gallery" delay={BLUR_FADE_DELAY * 17}>
        <GallerySection />
      </BlurFade>
      <section id="quote">
        <BlurFade delay={BLUR_FADE_DELAY * 18}>
          <QuoteSection />
        </BlurFade>
      </section>

      {/* Footer Credits */}
      <footer className="edition-credits text-center text-xs space-y-1 select-none">
        <p>
          Built and maintained by <span className="font-semibold text-muted-foreground/80">Ahir</span>
        </p>
        <p>&copy; 2026. All rights reserved.</p>
      </footer>
    </main>
  );
}
