import { DATA } from "@/data/resume";

const SKILLS = Object.values(DATA.skills).flat();
const HALF = Math.ceil(SKILLS.length / 2);
const ROWS = [SKILLS.slice(0, HALF), SKILLS.slice(HALF)];

export default function SkillsTickerSection() {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-mono">[Skills]</h2>
      {ROWS.map((row, i) => (
        <div key={i} className="ticker overflow-hidden">
          {/* Two identical copies; sliding by half the width loops seamlessly. */}
          <div className={`ticker-track flex w-max py-1 ${i ? "ticker-reverse" : ""}`}>
            {[false, true].map((copy) => (
              <ul key={String(copy)} aria-hidden={copy || undefined} className="flex">
                {row.map(({ name, icon: Icon }) => (
                  <li key={name} className="mr-3 flex items-center gap-3 whitespace-nowrap rounded-2xl border bg-card px-5 py-3">
                    <Icon className="size-7 shrink-0" />
                    <span className="text-sm font-medium">{name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
