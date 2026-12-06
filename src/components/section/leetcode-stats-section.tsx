import { Code2, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const MONTH_LABELS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

type Day = { date: Date; count: number } | null;

async function getLeetCodeCalendar() {
  const username = "ahir_codes_py";
  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `query userProfileCalendar($username: String!) {
          matchedUser(username: $username) {
            userCalendar { submissionCalendar }
          }
        }`,
        variables: { username }
      }),
      next: { revalidate: 3600 } // Cache for 1 hour
    });

    const json = res.ok ? await res.json() : null;
    const raw = json?.data?.matchedUser?.userCalendar?.submissionCalendar;
    if (!raw) throw new Error("Failed to fetch LeetCode calendar");

    return JSON.parse(raw) as Record<string, number>;
  } catch (error) {
    console.error("Error fetching leetcode calendar:", error);
    return {};
  }
}

function buildWeeks(calendar: Record<string, number>): Day[][] {
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);

  const rangeStart = new Date(today);
  rangeStart.setUTCDate(rangeStart.getUTCDate() - 370);

  // Align to the Sunday on/before rangeStart, like GitHub's calendar.
  const gridStart = new Date(rangeStart);
  gridStart.setUTCDate(gridStart.getUTCDate() - gridStart.getUTCDay());

  const days: Day[] = [];
  const cursor = new Date(gridStart);
  while (cursor <= today) {
    const timestamp = Math.floor(cursor.getTime() / 1000);
    days.push({ date: new Date(cursor), count: calendar[timestamp] ?? 0 });
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  const weeks: Day[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  return weeks;
}

function levelColor(count: number) {
  if (count === 0) return "#EEEEEE";
  if (count <= 2) return "#9BE9A8";
  if (count <= 4) return "#40C463";
  if (count <= 6) return "#30A14E";
  return "#216E39";
}

export default async function LeetCodeStatsSection() {
  const calendar = await getLeetCodeCalendar();
  const weeks = buildWeeks(calendar);

  const labels = weeks.flatMap((week, index) => {
    const marker = week.find((day) => day?.date.getUTCDate() === 1);
    return marker && index <= weeks.length - 3
      ? [{ index, month: MONTH_LABELS[marker.date.getUTCMonth()] }]
      : [];
  });

  return (
    <section id="leetcode-stats" className="grid gap-3">
      <h2 className="press-activity-heading">LeetCode Stats</h2>
      <Link
        href="https://leetcode.com/u/ahir_codes_py/"
        target="_blank"
        rel="noopener noreferrer"
        className="press-activity-card"
      >
        <div className="press-activity-meta">
          <div className="press-activity-label text-sm font-semibold">
            <Code2 className="size-5" aria-hidden />
            <span>Submission Calendar</span>
          </div>
          <span className="text-xs font-semibold border border-border px-2 py-1 inline-flex items-center gap-1.5">
            ahir_codes_py
            <ArrowUpRight className="size-3.5" aria-hidden />
          </span>
        </div>
        <div className="press-activity-chart">
          <svg
            className="press-calendar"
            viewBox={`0 0 ${23 + weeks.length * 12} 103`}
            role="img"
            aria-label="LeetCode submission calendar for the past year"
          >
            <g fill="currentColor" fontSize={12} aria-hidden>
              {labels.map(({ index, month }) => (
                <text key={index} x={24 + index * 12} y={12}>{month}</text>
              ))}
              {["Mon", "Wed", "Fri"].map((day, index) => (
                <text key={day} x={0} y={36 + index * 24} fontSize={10}>{day}</text>
              ))}
            </g>
            {weeks.flatMap((week, column) => week.map((day, row) => day && (
              <rect
                key={day.date.toISOString()}
                x={24 + column * 12}
                y={16 + row * 12}
                width={10}
                height={10}
                rx={2}
                fill={levelColor(day.count)}
              >
                <title>{`${day.date.toISOString().split("T")[0]}: ${day.count} submission${day.count === 1 ? "" : "s"}`}</title>
              </rect>
            )))}
          </svg>
        </div>
      </Link>
    </section>
  );
}
