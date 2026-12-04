/**
 * Verified from the public LeetCode GraphQL API on 4 December 2026.
 * Source profile: https://leetcode.com/u/Premkumar1810/
 *
 * Calendar values are daily submission counts keyed by Unix seconds (UTC).
 * Only the window returned by the API is stored — nothing is simulated.
 */
export const leetcode = {
  profileUrl: "https://leetcode.com/u/Premkumar1810/",
  verifiedOn: "4 December 2026",
  total: 238,
  difficulty: [
    { label: "Easy", solved: 78, color: "#34d399" },
    { label: "Medium", solved: 136, color: "#fbbf24" },
    { label: "Hard", solved: 24, color: "#f87171" },
  ],
  rank: 718988,
  submissionsPastYear: 149,
  activeDays: 62,
  maxStreak: 41,
  maxStreakNote: "Computed inside the 12-month API window",
  badges: [
    { name: "50 Days Badge 2026", year: "2026" },
    { name: "50 Days Badge 2024", year: "2024" },
    { name: "Oct LeetCoding Challenge", year: "2024" },
  ],
  languages: [
    { name: "Java", solved: 222 },
    { name: "C++", solved: 13 },
    { name: "MySQL", solved: 4 },
    { name: "Python 3", solved: 1 },
  ],
  calendar: {
    "1785715200": 2,
    "1785974400": 3,
    "1786233600": 3,
    "1787184000": 2,
    "1788307200": 6,
    "1788393600": 1,
    "1788480000": 3,
    "1789689600": 4,
    "1790035200": 12,
    "1790467200": 2,
    "1790726400": 8,
    "1790985600": 4,
    "1791158400": 4,
    "1791244800": 9,
    "1791331200": 2,
    "1791417600": 4,
    "1791504000": 1,
    "1791590400": 1,
    "1791849600": 3,
    "1791936000": 1,
    "1792022400": 2,
    "1792800000": 3,
    "1792886400": 1,
    "1792972800": 1,
    "1793059200": 2,
    "1793145600": 2,
    "1793232000": 1,
    "1793318400": 3,
    "1793404800": 1,
    "1793491200": 2,
    "1793577600": 4,
    "1793664000": 1,
    "1793750400": 1,
    "1793836800": 2,
    "1793923200": 1,
    "1794009600": 3,
    "1794096000": 1,
    "1794182400": 1,
    "1794268800": 1,
    "1794355200": 2,
    "1794441600": 3,
    "1794528000": 3,
    "1794614400": 1,
    "1794700800": 1,
    "1794787200": 1,
    "1794873600": 2,
    "1794960000": 1,
    "1795046400": 2,
    "1795132800": 3,
    "1795219200": 1,
    "1795305600": 4,
    "1795392000": 3,
    "1795478400": 2,
    "1795564800": 1,
    "1795651200": 1,
    "1795737600": 1,
    "1795824000": 1,
    "1795910400": 1,
    "1795996800": 1,
    "1796083200": 1,
    "1796169600": 1,
    "1796256000": 4,
  } as Record<string, number>,
};

export interface HeatmapDay {
  date: Date;
  iso: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const DAY = 86_400_000;

const levelFor = (count: number): HeatmapDay["level"] => {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 4) return 2;
  if (count <= 8) return 3;
  return 4;
};

/** Builds a 53-week grid covering the 12 months ending on the last verified day. */
export const buildHeatmap = (): HeatmapDay[] => {
  const keys = Object.keys(leetcode.calendar)
    .map(Number)
    .sort((a, b) => a - b);
  const lastKey = keys[keys.length - 1] * 1000;

  // Start 364 days before the final entry, then rewind to Sunday.
  const start = new Date(lastKey - 364 * DAY);
  start.setUTCDate(start.getUTCDate() - start.getUTCDay());
  // End on the Saturday of the final week.
  const end = new Date(lastKey);
  end.setUTCDate(end.getUTCDate() + (6 - end.getUTCDay()));

  const days: HeatmapDay[] = [];
  for (let time = start.getTime(); time <= end.getTime(); time += DAY) {
    const date = new Date(time);
    const iso = date.toISOString().slice(0, 10);
    const count = leetcode.calendar[String(Math.floor(time / 1000))] ?? 0;
    days.push({ date, iso, count, level: levelFor(count) });
  }
  return days;
};
