import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DATA } from "@/data/resume";
import { slugify } from "@/lib/utils";

const chapters = [
  {
    title: "Doodle",
    heading: "Milestone payments.",
    steps: [
      ["Fund a milestone", "A client deposits the milestone’s payment."],
      ["Hold in escrow", "A program-controlled token account holds the funds."],
      ["Release the payout", "Approval or the protocol’s timeout rules allow payment."],
    ],
    caption: "Milestone escrow flow",
    note: "Prototype · not deployed",
  },
  {
    title: "ZEKURA",
    heading: "Private order matching.",
    steps: [
      ["Commit the order", "A Compact contract records an order commitment on Midnight."],
      ["Match off-chain", "An off-chain matcher sees the order contents and proposes fills."],
      ["Record settlement", "The public ledger records settlement state without publishing the order details."],
    ],
    caption: "Trading interface",
    note: "Midnight / Compact",
  },
  {
    title: "Kairos",
    heading: "Bounded wallet access.",
    steps: [
      ["Delegate permission", "Grant an agent revocable permissions rather than sharing a private key."],
      ["Propose an action", "The agent proposes a trade off-chain."],
      ["Check the policy", "The contracts verify delegation, spend limits, and permitted assets before execution."],
    ],
    caption: "Smart wallet interface",
    note: "Testnet / paper trading",
  },
  {
    title: "Voyra",
    heading: "Plan a trip together.",
    steps: [
      ["Save places", "Collect locations in a shared trip workspace."],
      ["See them on a map", "Map markers keep planned stops in geographic context."],
      ["Build the itinerary", "Shared itinerary views bring those places into the trip plan."],
    ],
    caption: "Shared trip workspace",
    note: "Web app / public demo",
  },
] as const;

export default function ProjectsSection() {
  return (
    <section id="projects" className="manual-projects" aria-labelledby="manual-projects-title">
      <div className="manual-section-heading">
        <div><p className="manual-label">01 / Build archive</p><h2 id="manual-projects-title">Selected projects.</h2></div>
        <p>Scroll to explore one build at a time.</p>
      </div>
      <div className="manual-project-index">
        {chapters.map((chapter, index) => {
          const project = DATA.projects.find(item => item.title === chapter.title);
          if (!project) return null;
          const slug = slugify(project.title);
          const href = `/projects/${slug}`;
          const number = String(index + 1).padStart(2, "0");
          const image = index === 0 ? "/manual/paygig-escrow.svg" : project.image;
          return (
            <article className="manual-feature manual-project-scene manual-chapter" id={`project-${slug}`} key={slug} style={{ zIndex: index + 1 }} aria-labelledby={`project-title-${slug}`}>
              <div className="manual-feature-copy manual-project-reveal">
                <p className="manual-label">{number} / {project.label}</p>
                <h3 id={`project-title-${slug}`}>{chapter.heading}</h3>
                <p className="manual-deck">{project.description}</p>
                <ol className="manual-flow" aria-label={`${project.label} workflow`}>
                  {chapter.steps.map(([title, details], step) => (
                    <li key={title}><span>{String(step + 1).padStart(2, "0")}</span><div><strong>{title}</strong><p>{details}</p></div></li>
                  ))}
                </ol>
                <div className="manual-feature-actions">
                  <Link className="manual-cta" href={href}>Open {project.label} <ArrowUpRight aria-hidden className="size-4" /></Link>
                  {project.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.type} ↗</a>)}
                </div>
              </div>
              <figure className={`manual-figure manual-project-reveal ${index === 0 ? "" : "manual-figure-screenshot"}`}>
                <div className="manual-figure-head"><span>FIG. {number} / {project.label}</span><span>{index === 0 ? "Protocol schematic" : "Project visual"}</span></div>
                {index === 0 ? (
                  <Image src={image} alt="Four-layer diagram of funding, the escrow program, the PDA vault, and release" width={660} height={520} sizes="(max-width: 760px) 94vw, 710px" unoptimized priority />
                ) : (
                  <Link href={href} aria-label={`View ${project.label} project page`} className="manual-plate-media">
                    <Image src={image} alt={`${project.label} screenshot`} width={1397} height={755} sizes="(max-width: 760px) 94vw, 710px" />
                  </Link>
                )}
                <figcaption><span>{chapter.caption}</span><span>{chapter.note}</span></figcaption>
              </figure>
            </article>
          );
        })}
      </div>
    </section>
  );
}
