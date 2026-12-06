import { Icons } from "@/components/icons";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function GitHubActivitySection({ color = "40c463" }: { color?: string } = {}) {
  return (
    <section id="github-activity" className="grid gap-3">
      <h2 className="press-activity-heading">GitHub Activity</h2>
      <Link
        href="https://github.com/wolf1276"
        target="_blank"
        rel="noopener noreferrer"
        className="press-activity-card"
      >
        <div className="press-activity-meta">
          <div className="press-activity-label text-sm font-semibold">
            <Icons.github className="size-5" aria-hidden />
            <span>Contributions Year Calendar</span>
          </div>
          <span className="text-xs font-semibold border border-border px-2 py-1 inline-flex items-center gap-1.5">
            wolf1276
            <ArrowUpRight className="size-3.5" aria-hidden />
          </span>
        </div>
        <div className="press-activity-chart">
          <Image
            src={`https://ghchart.rshah.org/${/^[0-9a-f]{6}$/i.test(color) ? color : "40c463"}/wolf1276`}
            alt="wolf1276's GitHub contribution graph"
            width={900}
            height={180}
            className="press-calendar"
            loading="lazy"
            unoptimized
          />
        </div>
      </Link>
    </section>
  );
}
