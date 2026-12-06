import Link from "next/link";
import Image from "next/image";
import { Icons } from "@/components/icons";
import { ArrowUpRight } from "lucide-react";
import { DATA } from "@/data/resume";

export default function GitHubActivitySection() {
  return (
    <section id="github-activity" className="sky-activity">
      <h2>GitHub Activity</h2>
      <Link href={DATA.contact.social.GitHub.url} className="sky-activity-card">
        <div><span><Icons.github className="size-5" />wolf1276</span><span>View GitHub <ArrowUpRight size={14} aria-hidden /></span></div>
        <div className="sky-chart"><Image src="https://ghchart.rshah.org/3b9acb/wolf1276" alt="wolf1276’s GitHub contribution calendar" width={900} height={180} sizes="(max-width: 780px) 680px, 1120px" /></div>
      </Link>
    </section>
  );
}
