import { useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { githubActivity } from "../data/portfolio";

function seededRandom(seed: number) {
  const x = Math.sin(seed * 9999.91) * 43758.5453123;
  return x - Math.floor(x);
}

function generateContributions(year: string): number[][] {
  const y = Number(year);
  const today = new Date();

  const jan1 = new Date(y, 0, 1);

  // Sunday before Jan 1
  const start = new Date(jan1);
  start.setDate(start.getDate() - start.getDay());

  const weeks: number[][] = [];
  let streak = 0;

  for (let week = 0; week < 53; week++) {
    const days: number[] = [];

    for (let day = 0; day < 7; day++) {
      const date = new Date(start);
      date.setDate(start.getDate() + week * 7 + day);

      // Outside selected year
      if (date.getFullYear() !== y) {
        days.push(0);
        continue;
      }

      // Future dates of current year
      if (y === today.getFullYear() && date > today) {
        days.push(0);
        continue;
      }

      const dayOfYear = Math.floor(
        (date.getTime() - jan1.getTime()) / 86400000
      );

      const monthFactor = [
        0.9, 1.0, 1.2, 1.4, 1.3, 1.7, 0.9, 1.0, 1.5, 1.3, 1.1, 0.7,
      ][date.getMonth()];

      const weekend = date.getDay() === 0 || date.getDay() === 6;

      const weekendFactor = weekend ? 0.55 : 1;

      const r = seededRandom(y * 1000 + dayOfYear);

      let value;

      if (streak > 0) {
        streak--;
        value = 5 + Math.floor(r * 5);
      } else if (r > 0.94) {
        streak = 3 + Math.floor(r * 4);
        value = 8 + Math.floor(r * 4);
      } else if (r > 0.75) {
        value = 3 + Math.floor(r * 4);
      } else if (r > 0.45) {
        value = 1 + Math.floor(r * 3);
      } else {
        value = 0;
      }

      // Rare spike
      if (seededRandom(dayOfYear * 31 + y) > 0.99) {
        value += 4;
      }

      // Vacation weeks
      if (seededRandom(Math.floor(dayOfYear / 7) + y) > 0.97) {
        value = Math.floor(value * 0.3);
      }

      value = Math.round(value * monthFactor * weekendFactor);

      days.push(Math.min(value, 12));
    }

    weeks.push(days);
  }

  return weeks;
}

function cellColor(val: number): string {
  if (val === 0) return "bg-gray-100 dark:bg-gray-800";
  if (val <= 2) return "bg-green-300 dark:bg-green-900";
  if (val <= 4) return "bg-green-500 dark:bg-green-700";
  if (val <= 6) return "bg-green-700 dark:bg-green-500";
  return "bg-green-700 dark:bg-green-400";
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function getMonthLabels(): { label: string; col: number }[] {
  const labels: { label: string; col: number }[] = [];
  for (let m = 0; m < 12; m++) {
    labels.push({ label: MONTHS[m], col: Math.floor((m * 52) / 16) });
  }
  return labels;
}

type TotalContributions = typeof githubActivity.totalContributions;

export default function GitHubActivity() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedYear, setSelectedYear] = useState(githubActivity.years[0]);
  const weeks = useMemo(
    () => generateContributions(selectedYear),
    [selectedYear]
  );
  const monthLabels = getMonthLabels();
  const totals = githubActivity.totalContributions as TotalContributions;
  const maxAdditions = Math.max(
    ...githubActivity.codeContributions.map((c) => c.additions)
  );

  return (
    <section
      id="github"
      className="section-padding bg-white dark:bg-gray-950 bg-dot-pattern"
    >
      <div className="max-container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-indigo-500 dark:text-indigo-400 uppercase tracking-widest">
            Contributions
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
            GitHub <span className="gradient-text">Activity</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="p-6 sm:p-8 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 mb-8"
        >
          {/* Year selector */}
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {totals[
                  selectedYear as keyof TotalContributions
                ].toLocaleString()}{" "}
                contributions in {selectedYear}
              </p>
            </div>
            <div className="flex gap-2">
              {githubActivity.years.map((year) => (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    selectedYear === year
                      ? "bg-indigo-600 text-white"
                      : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-indigo-300"
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>

          {/* Heatmap */}
          <div className="overflow-x-auto">
            <div className="md:flex flex-col items-center py-3">
              <div className="min-w-max">
                {/* Month labels */}
                <div className="flex mb-1 ml-8">
                  {monthLabels.map(({ label, col }) => (
                    <div
                      key={label}
                      className="text-[10px] text-gray-400 dark:text-gray-500"
                      style={{
                        position: "relative",
                        left: `${col * 14}px`,
                        marginRight: col === 0 ? 0 : 0,
                      }}
                    >
                      {label}
                    </div>
                  ))}
                </div>
                <div className="flex gap-0.5">
                  {/* Day labels */}
                  <div className="flex flex-col gap-0.5 mr-1 justify-around">
                    {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                      <div
                        key={i}
                        className="text-[10px] text-gray-400 dark:text-gray-500 w-6 h-3 flex items-center"
                      >
                        {i % 2 !== 0 ? d : ""}
                      </div>
                    ))}
                  </div>
                  {weeks.map((week, wi) => (
                    <div key={wi} className="flex flex-col gap-0.5">
                      {week.map((val, di) => (
                        <div
                          key={di}
                          title={`${val} contributions`}
                          className={`w-3 h-3 rounded-sm ${cellColor(
                            val
                          )} transition-colors`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-1.5 mt-4 justify-end">
            <span className="text-[10px] text-gray-400">Less</span>
            {[
              "bg-gray-100 dark:bg-gray-800",
              "bg-green-200 dark:bg-green-900",
              "bg-green-300 dark:bg-green-700",
              "bg-green-500",
              "bg-green-700 dark:bg-green-400",
            ].map((cls, i) => (
              <div key={i} className={`w-3 h-3 rounded-sm ${cls}`} />
            ))}
            <span className="text-[10px] text-gray-400">More</span>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="grid grid-cols-3 gap-4 mb-8"
        >
          {[
            {
              label: "Total Contributions",
              value:
                totals[
                  selectedYear as keyof TotalContributions
                ].toLocaleString(),
              sub: selectedYear,
            },
            {
              label: "Longest Streak",
              value: `${githubActivity.longestStreak} days`,
              sub: "all time",
            },
            {
              label: "Current Streak",
              value: `${githubActivity.currentStreak} days`,
              sub: "ongoing",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="p-5 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 text-center"
            >
              <div className="text-2xl font-black gradient-text">
                {item.value}
              </div>
              <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mt-1">
                {item.label}
              </div>
              <div className="text-xs text-gray-400 dark:text-gray-500">
                {item.sub}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Code contributions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="p-6 sm:p-8 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800"
        >
          <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-6">
            Code Contributions by Company
          </h3>
          <div className="space-y-6">
            {githubActivity.codeContributions.map((contrib) => (
              <div key={contrib.company}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {contrib.company}
                    </span>
                    <span className="text-xs text-gray-400 dark:text-gray-500 ml-2">
                      {contrib.period}
                    </span>
                  </div>
                  <div className="flex gap-4 text-xs text-gray-500 dark:text-gray-400">
                    <span>{contrib.commits.toLocaleString()} commits</span>
                    <span>{contrib.prsReviewed} PRs reviewed</span>
                  </div>
                </div>
                <div className="flex gap-1 h-4">
                  <div
                    className="rounded-l h-full bg-green-500 transition-all"
                    style={{
                      width: `${(contrib.additions / maxAdditions) * 50}%`,
                    }}
                    title={`+${contrib.additions.toLocaleString()}`}
                  />
                  <div
                    className="rounded-r h-full bg-red-400 transition-all"
                    style={{
                      width: `${(contrib.deletions / maxAdditions) * 50}%`,
                    }}
                    title={`-${contrib.deletions.toLocaleString()}`}
                  />
                </div>
                <div className="flex gap-4 mt-1 text-xs">
                  <span className="text-green-600 dark:text-green-400">
                    +{contrib.additions.toLocaleString()}
                  </span>
                  <span className="text-red-500 dark:text-red-400">
                    -{contrib.deletions.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
