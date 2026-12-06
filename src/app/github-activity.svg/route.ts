import snapshot from "@/data/github-contributions.json";

const source = "https://github.com/users/wolf1276/contributions";
const dayMs = 86_400_000;
const dateFormat = /^\d{4}-\d{2}-\d{2}$/;
const colors = ["#e6e7e2", "#bedaeb", "#85bedc", "#539bc7", "#276d98"] as const;

type Calendar = { start: string; end: string; levels: string };

function dateValue(date: string) {
  if (!dateFormat.test(date)) return NaN;
  const ms = Date.parse(`${date}T00:00:00Z`);
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === date ? ms : NaN;
}

function parseCalendar(html: string): Calendar | null {
  const entries = new Map<string, string>();
  for (const { 0: cell } of html.matchAll(/<td\b[^>]*\bdata-date\s*=[^>]*>/gi)) {
    const date = cell.match(/\bdata-date=["']([^"']+)["']/i)?.[1];
    const level = cell.match(/\bdata-level=["']([0-4])["']/i)?.[1];
    if (date && level !== undefined && Number.isFinite(dateValue(date))) entries.set(date, level);
  }
  const dates = [...entries.keys()].sort();
  if (dates.length < 350 || dates.length > 366) return null;
  const start = dates[0];
  const end = dates[dates.length - 1];
  if (dateValue(end) - dateValue(start) !== (dates.length - 1) * dayMs) return null;
  return { start, end, levels: dates.map(date => entries.get(date)).join("") };
}

async function getCalendar() {
  try {
    const response = await fetch(source, { signal: AbortSignal.timeout(4000), next: { revalidate: 86_400 } });
    if (!response.ok) return null;
    return parseCalendar(await response.text());
  } catch {
    return null;
  }
}

function renderCalendar(calendar: Calendar, isSnapshot: boolean) {
  const start = dateValue(calendar.start);
  const offset = new Date(start).getUTCDay();
  const firstGridDay = start - offset * dayMs;
  const label = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });
  let months = "";
  let lastMonth = -1;
  const cells = [...calendar.levels].map((level, index) => {
    const d = new Date(firstGridDay + (offset + index) * dayMs);
    const column = Math.floor((offset + index) / 7);
    const x = 26 + column * 13;
    const y = 22 + d.getUTCDay() * 13;
    if (d.getUTCDate() <= 7 && d.getUTCMonth() !== lastMonth && (column === 0 || index <= calendar.levels.length - 14)) {
      months += `<text x="${x}" y="13">${label.format(d)}</text>`;
      lastMonth = d.getUTCMonth();
    }
    return `<rect x="${x}" y="${y}" width="10" height="10" rx="2" fill="${colors[Number(level)]}"/>`;
  }).join("");
  const legend = colors.map((fill, index) => `<rect x="${562 + index * 13}" y="124" width="10" height="10" rx="2" fill="${fill}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="145" viewBox="0 0 720 145" role="img" aria-labelledby="chart-title chart-desc">
<title id="chart-title">wolf1276 GitHub contribution calendar</title>
<desc id="chart-desc">Public GitHub activity from ${calendar.start} through ${calendar.end}. ${isSnapshot ? "Showing a saved snapshot." : "Darker squares indicate more activity."}</desc>
<g fill="#60839a" font-family="system-ui,sans-serif" font-size="10">${months}<text x="1" y="43">Mon</text><text x="1" y="69">Wed</text><text x="1" y="95">Fri</text><text x="26" y="134">${isSnapshot ? "Saved snapshot through" : "Public activity through"} ${calendar.end}</text><text x="535" y="134">Less</text><text x="631" y="134">More</text></g>
${cells}${legend}
</svg>`;
}

export async function GET() {
  const live = await getCalendar();
  return new Response(renderCalendar(live ?? snapshot, !live), {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": live ? "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400" : "public, max-age=300, s-maxage=300",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
