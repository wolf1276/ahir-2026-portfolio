/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DATA } from "@/data/resume";
import { slugify } from "@/lib/utils";

const caseNotes = [
    { key: "Doodle", title: "PayGig", cover: "paygig", focus: "50% 44%", subtitle: "Solana milestone escrow", note: "A prototype that holds freelance milestone payments in Anchor vaults and releases funds on approval or timeout. Not deployed.", tags: ["Rust", "Anchor", "Solana"] },
    { key: "ZEKURA", title: "Zekura", cover: "zekura", focus: "50% 56%", subtitle: "Private order matching", note: "A Midnight exchange prototype. A Compact contract records commitments while orders are matched off-chain." },
    { key: "Kairos", title: "Kairos", cover: "kairos", focus: "50% 90%", subtitle: "Policy-controlled smart wallet", note: "A Stellar smart wallet for trading agents with revocable permissions and spend limits. Demonstrated on testnet with paper trading." },
    { key: "Voyra", title: "Voyra", cover: "voyra", focus: "50% 46%", subtitle: "Shared travel planner", note: "A trip workspace for saving places, seeing them on a map, and building a shared itinerary." },
] as const;

export default function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="sky-section-title"><h2 id="projects-title">Projects</h2><p>Selected work in backend engineering, blockchain, and full-stack development.</p></div>
      <div className="sky-projects">
        {caseNotes.map(entry => {
          const project = DATA.projects.find(project => project.title === entry.key);
          if (!project) return null;
          const href = `/projects/${slugify(project.title)}`;
          return (
            <article key={entry.key} className="sky-card">
              <Link href={href} className="sky-project-cover" aria-label={`View ${entry.title}`}><img src={`/project-covers/${entry.cover}.webp`} style={{ objectPosition: entry.focus }} alt="" loading="lazy" decoding="async" /></Link>
              <div className="sky-card-body">
                <div className="sky-card-heading"><div><h3><Link href={href}>{entry.title}</Link></h3><p>{entry.subtitle}</p></div><Link href={href} aria-label={`Read about ${entry.title}`}><ArrowUpRight size={16} aria-hidden /></Link></div>
                <p>{entry.note}</p>
                <ul>{("tags" in entry ? entry.tags : project.technologies).map(tag => <li key={tag}>{tag}</li>)}</ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
