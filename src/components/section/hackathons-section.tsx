import { DATA } from "@/data/resume";
import { Cormorant_Garamond } from "next/font/google";

const serif = Cormorant_Garamond({ subsets: ["latin"], style: "italic", weight: "500" });

const CORNERS = ["top-0 left-0", "top-0 left-full", "top-full left-0", "top-full left-full"];

export default function HackathonsSection() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <h2 className={`${serif.className} text-4xl sm:text-5xl`}>Achievements</h2>
        <span aria-hidden className="flex-1 border-b-4 border-dotted border-muted-foreground/50" />
      </div>

      <div className="relative border border-muted-foreground/30 bg-background px-4 py-4 sm:px-7">
        {CORNERS.map((corner) => (
          // Two hairlines crossing on the corner of the frame.
          <span key={corner} aria-hidden className={`absolute size-9 -translate-x-1/2 -translate-y-1/2 ${corner}`}>
            <span className="absolute inset-x-0 top-1/2 h-px bg-muted-foreground" />
            <span className="absolute inset-y-0 left-1/2 w-px bg-muted-foreground" />
          </span>
        ))}
        <ul>
          {/* Data is oldest first; show newest first. */}
          {[...DATA.hackathons].reverse().map((h) => (
            <li key={h.title} className="flex flex-wrap items-baseline gap-x-3 py-2.5">
              <span>{h.title}</span>
              <span className="font-mono text-sm text-muted-foreground opacity-70">
                · {[h.location, h.dates].filter(Boolean).join(" · ")}
              </span>
              <span aria-hidden className="min-w-4 flex-1 border-b-2 border-dotted border-muted-foreground/30" />
              {/* Fixed share of the row on wide screens, so the leaders stop short like the reference. */}
              <span className="ml-auto text-right font-mono text-sm text-muted-foreground sm:min-w-[22rem]">
                {h.win}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
