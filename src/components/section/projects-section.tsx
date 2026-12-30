"use client";

import { DATA } from "@/data/resume";
import { slugify } from "@/lib/utils";
import Link from "next/link";
import type { MouseEvent } from "react";

// The name tag reads these variables to follow the cursor.
function follow(e: MouseEvent<HTMLElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
}

// Nothing is downloaded until a video is on screen.
function playInView(video: HTMLVideoElement | null) {
  if (!video) return;
  const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? video.play().catch(() => {}) : video.pause()));
  observer.observe(video);
  return () => observer.disconnect();
}

export default function ProjectsSection() {
  return (
    <section id="projects" aria-label="Projects" className="flex flex-col gap-5">
      <h2 className="font-mono">[Products]</h2>

      <ul className="grid gap-5 sm:grid-cols-2">
        {DATA.projects.map((project) => (
          <li key={project.title} onMouseMove={follow} className="group relative flex flex-col gap-6 overflow-hidden rounded-2xl bg-muted p-[4.5%] pt-[5.5%]">
            <div className="aspect-video overflow-hidden rounded-2xl bg-black shadow-lg transition-transform duration-500 group-hover:scale-[1.02]">
              <video ref={playInView} src={project.video} poster={project.image} aria-label={`${project.title} preview`} loop muted playsInline preload="none" className="h-full w-full object-cover object-top" />
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              {/* after: stretches the link over the whole tile */}
              <Link href={`/projects/${slugify(project.title)}`} className="after:absolute after:inset-0">
                {project.title}
              </Link>
              <div className="relative z-10 flex gap-3 font-mono text-xs text-muted-foreground">
                {project.links.map((link) => (
                  <a key={link.type} href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                    {link.type} ↗
                  </a>
                ))}
              </div>
            </div>
            <span aria-hidden className="pointer-events-none absolute left-[var(--x)] top-[var(--y)] z-20 hidden -translate-x-1/2 -translate-y-[130%] whitespace-nowrap rounded-full bg-blue-600 px-5 py-2 text-sm text-white opacity-0 transition-opacity group-hover:opacity-100 sm:block">
              {project.title}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
