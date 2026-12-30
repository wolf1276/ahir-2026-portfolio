/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import ContactSection from "@/components/section/contact-section";
import GallerySection from "@/components/section/gallery-section";
import HackathonsSection from "@/components/section/hackathons-section";
import ProjectsSection from "@/components/section/projects-section";
import HeroSection from "@/components/section/hero-section";
import GitHubActivitySection from "@/components/section/github-activity-section";
import SkillsTickerSection from "@/components/section/skills-ticker-section";
import QuoteSection from "@/components/section/quote-section";
import type { Metadata } from "next";

const HOME_TITLE = "Ahir Sarkar | Developer, CAD Designer & Community Manager";
const HOME_DESCRIPTION =
  "Ahir Sarkar is a developer, CAD designer and community manager from Kolkata, building blockchain products, open-source projects, and engineering solutions.";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: { canonical: "https://www.ahirrr.in/" },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "https://www.ahirrr.in/",
    siteName: "Ahir Sarkar",
    type: "website",
    images: [
      {
        url: "/og-card.jpg",
        width: 1200,
        height: 630,
        alt: "Ahir Sarkar | Developer, CAD Designer and Community Manager",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["/og-card.jpg"],
  },
};


// Site name and profile markup, as described in Google Search Central.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: "Ahir Sarkar", url: "https://www.ahirrr.in/" },
    {
      "@type": "ProfilePage",
      url: "https://www.ahirrr.in/",
      mainEntity: {
        "@type": "Person",
        name: "Ahir Sarkar",
        alternateName: ["wolf1276", "ahirgrinds"],
        url: "https://www.ahirrr.in/",
        image: "https://www.ahirrr.in/me.png",
        description: HOME_DESCRIPTION,
        jobTitle: ["Developer", "CAD Designer", "Community Manager"],
        homeLocation: { "@type": "Place", name: "Kolkata, India" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Institute of Engineering & Management, Kolkata" },
        sameAs: Object.values(DATA.contact.social).filter((s) => s.url.startsWith("http")).map((s) => s.url),
      },
    },
  ],
};

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <HeroSection />
      <ProjectsSection />
      <section id="hackathons">
        <HackathonsSection />
      </section>
      <section id="github-activity">
        <BlurFade delay={BLUR_FADE_DELAY * 12}>
          <GitHubActivitySection />
        </BlurFade>
      </section>
      <section id="skills">
        <SkillsTickerSection />
      </section>
      <section id="contact">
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
      <footer className="text-center text-xs text-muted-foreground/55 space-y-1 select-none mt-16 pb-8">
        <p>
          Design &amp; Modified by <span className="font-semibold text-muted-foreground/80">Ahir</span>
        </p>
        <p>&copy; 2026. All rights reserved.</p>
      </footer>
    </main>
  );
}
