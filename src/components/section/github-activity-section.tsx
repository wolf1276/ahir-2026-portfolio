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
        <div className="sky-chart"><Image src="/github-activity.svg" alt="wolf1276’s GitHub contribution calendar" width={720} height={145} unoptimized /></div>
      </Link>
    </section>
  );
}
