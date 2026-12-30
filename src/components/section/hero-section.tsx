/* eslint-disable @next/next/no-img-element */
import Intro from "@/components/section/intro";
import { DATA } from "@/data/resume";
import { Mail } from "lucide-react";

// The logo files sit on black stickers, so white and dark-background marks both read.
const STICKERS = [
  { title: "Contributor to", logos: [{ name: "HydraDB", logo: "/hydradb.jpg", style: "-rotate-6 p-1" }] },
];

export default function HeroSection() {
  const links = [
    ...Object.values(DATA.contact.social)
      .filter((s) => s.navbar)
      .map((s) => ({ name: s.name, url: s.url, Icon: s.icon })),
    { name: "Email", url: `mailto:${DATA.contact.email}`, Icon: Mail },
  ];

  return (
    <>
    <Intro />
    <section id="hero" className="entry relative flex flex-col gap-10 pb-6 pt-10 md:flex-row md:justify-between">
      {/* Construction guides that draw in, then fade. */}
      <div aria-hidden className="guides">
        <i className="guide-h top-10" />
        <i className="guide-h top-[8.5rem]" />
        <i className="guide-h bottom-6" />
        <i className="guide-v left-0" />
        <i className="guide-v right-0" />
        <svg className="guide-d" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 0L100 100M100 0L0 100" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <div className="flex flex-col items-start gap-6">
          <img
            src={DATA.avatarUrl}
            alt={DATA.name}
            width={72}
            height={72}
            className="rise size-18 rounded-full object-cover [animation-delay:var(--intro)]"
          />
          <h1 className="max-w-3xl text-3xl font-semibold leading-snug tracking-tight sm:text-4xl">
            <span className="ink [animation-delay:calc(var(--intro)+0.1s)]">Hi, I&apos;m Ahir Sarkar</span>{" "}
            <span className="rise flex flex-wrap gap-x-2" style={{ animationDelay: "calc(var(--intro) + 0.2s)" }}>
              I&apos;m a{" "}
              <span className="hero-roles">
                {["Developer", "CAD designer", "Community manager"].map((role, i) => (
                  // 9s cycle, 3s each, starting as the opening screen clears.
                  <span key={role} className="role" style={{ animationDelay: `calc(var(--intro) + ${0.3 + i * 3}s)` }}>
                    {role}{" "}
                  </span>
                ))}
              </span>
            </span>{" "}
            <span className="ink text-muted-foreground [animation-delay:calc(var(--intro)+0.35s)]">
              I combine thoughtful design with decentralized tech
            </span>
          </h1>
          <ul className="rise flex gap-3 text-muted-foreground" style={{ animationDelay: "calc(var(--intro) + 0.45s)" }}>
            {links.map(({ name, url, Icon }) => (
              <li key={name}>
                <a
                  href={url}
                  target={url.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className="flex items-center gap-1 font-mono transition-colors hover:text-foreground"
                >
                  <span aria-hidden>[</span>
                  <Icon className="size-4" />
                  <span aria-hidden>]</span>
                </a>
              </li>
            ))}
          </ul>
      </div>

      <div className="rise flex flex-col items-start gap-8 md:items-center" style={{ animationDelay: "calc(var(--intro) + 0.55s)" }}>
        {STICKERS.map((group) => (
          <div key={group.title} className="flex flex-col items-start gap-4 md:items-center">
            <p className="text-sm font-semibold">
              <span className="mark">{group.title}</span>
            </p>
            <ul className="flex gap-5">
              {group.logos.map((a) => (
                <li key={a.name} className="flex flex-col items-center gap-3">
                  <img
                    src={a.logo}
                    alt=""
                    className={`size-16 rounded-2xl border-2 border-[#f2c94c] bg-black object-contain shadow-md transition-transform hover:rotate-0 ${a.style}`}
                  />
                  <span className="text-xs font-medium">{a.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
    </>
  );
}
