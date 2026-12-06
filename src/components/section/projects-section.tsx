import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";
import { slugify } from "@/lib/utils";

const BLUR_FADE_DELAY = 0.04;

export default function ProjectsSection() {
    return (
        <div id="projects">
            <div className="flex min-h-0 flex-col gap-y-8">
                <div className="sky-project-intro">
                    <div className="sky-project-lede">
                    <div className="flex items-center w-full">
                        <div
                            className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent"

                        />
                        <div className="border bg-primary z-10 rounded-xl px-4 py-1">
                            <span className="text-background text-sm font-medium">My Projects</span>
                        </div>
                        <div
                            className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent"

                        />
                    </div>
                    <div className="flex flex-col gap-y-3 items-center justify-center">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Projects</h2>
                        <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
                            Selected builds in blockchain protocols and full-stack development. Each project links to its source code.
                        </p>
                    </div>
                    </div>
                    <Image className="sky-feature-art" src="/sky/flow-study.webp" alt="" width={1360} height={664} sizes="(max-width: 720px) 100vw, 780px" />
                </div>
                <div className="sky-project-grid grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto auto-rows-fr">
                    {DATA.projects.map((project, id) => (
                        <BlurFade
                            key={project.title}
                            delay={BLUR_FADE_DELAY * 12 + id * 0.05}
                            className="h-full sky-project-plate"
                        >
                            <ProjectCard
                                href={`/projects/${slugify(project.title)}`}
                                key={project.title}
                                title={project.label}
                                description={project.description}
                                dates={project.dates}
                                tags={project.technologies}
                                image={`/sky/${slugify(project.title)}.webp`}
                                imageAlt={`Editorial illustration for ${project.label}`}
                                video={project.video}
                                links={project.links}
                            />
                        </BlurFade>
                    ))}
                </div>
            </div>
        </div>
    );
}
