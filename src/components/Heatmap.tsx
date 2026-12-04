import { useMemo } from "react";
import { buildHeatmap } from "@/data/leetcode";

const levelClass = [
  "bg-white/[0.045]",
  "bg-accent/20",
  "bg-accent/40",
  "bg-accent/65",
  "bg-accent",
];

export const Heatmap = () => {
  const days = useMemo(() => buildHeatmap(), []);
  const weeks = useMemo(() => {
    const chunks = [];
    for (let index = 0; index < days.length; index += 7) {
      chunks.push(days.slice(index, index + 7));
    }
    return chunks;
  }, [days]);

  const monthLabels = useMemo(() => {
    const labels = weeks.map(() => "");
    let lastIndex = -10;
    let lastMonth = -1;

    weeks.forEach((week, index) => {
      const date = week[0]?.date;
      if (!date) return;
      const month = date.getUTCMonth();
      if (month === lastMonth) return;

      // Drop the previous label when two month starts sit in adjacent columns,
      // otherwise short labels such as "Nov" and "Dec" collide.
      if (index - lastIndex < 3) labels[lastIndex] = "";
      labels[index] = date.toLocaleString("en-US", { month: "short", timeZone: "UTC" });
      lastIndex = index;
      lastMonth = month;
    });

    return labels;
  }, [weeks]);

  return (
    <div>
      <div className="flex items-start gap-2.5">
        <div className="mt-[19px] hidden shrink-0 pr-1 sm:block">
          <div className="flex flex-col gap-[3px]">
            {["", "Mon", "", "Wed", "", "Fri", ""].map((label, index) => (
              <span
                key={`day-${index}`}
                className="h-[10px] font-mono text-[8px] leading-[10px] text-muted/60"
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="min-w-0 flex-1 overflow-x-auto pb-2">
          <div className="min-w-max">
            <div className="mb-1.5 flex gap-[3px]">
              {monthLabels.map((label, index) => (
                <span
                  key={`${label}-${index}`}
                  className="w-[10px] shrink-0 font-mono text-[8.5px] uppercase tracking-wide text-muted/60"
                >
                  {label}
                </span>
              ))}
            </div>
            <div className="flex gap-[3px]" role="img" aria-label="LeetCode submission activity for the last 12 months">
              {weeks.map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-[3px]">
                  {week.map((day) => (
                    <div
                      key={day.iso}
                      title={`${day.iso} · ${day.count} submission${day.count === 1 ? "" : "s"}`}
                      className={`h-[10px] w-[10px] rounded-[2px] transition-colors duration-200 hover:ring-1 hover:ring-accent/60 ${levelClass[day.level]}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted/70">
          Active window 3 Aug — 3 Dec 2026 · 62 days
        </span>
        <div className="flex items-center gap-1.5">
          <span className="mr-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted/60">Less</span>
          {levelClass.map((className, index) => (
            <span
              key={index}
              className={`h-[10px] w-[10px] rounded-[2px] ${className}`}
              aria-hidden="true"
            />
          ))}
          <span className="ml-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted/60">More</span>
        </div>
      </div>
    </div>
  );
};
