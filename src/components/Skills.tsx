import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "../data/portfolio";

interface TechIconData {
  bg: string;
  label: string;
  textColor?: string;
  svg?: React.ReactNode;
}

const techIconMap: Record<string, TechIconData> = {
  "React / Redux": {
    bg: "#61DAFB",
    label: "",
    svg: (
      <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6">
        <ellipse
          cx="20"
          cy="20"
          rx="18"
          ry="7"
          stroke="white"
          strokeWidth="2"
          fill="none"
        />
        <ellipse
          cx="20"
          cy="20"
          rx="18"
          ry="7"
          stroke="white"
          strokeWidth="2"
          fill="none"
          transform="rotate(60 20 20)"
        />
        <ellipse
          cx="20"
          cy="20"
          rx="18"
          ry="7"
          stroke="white"
          strokeWidth="2"
          fill="none"
          transform="rotate(120 20 20)"
        />
        <circle cx="20" cy="20" r="3" fill="white" />
      </svg>
    ),
  },
  TypeScript: { bg: "#3178C6", label: "TS", textColor: "white" },
  "CSS / Tailwind CSS": { bg: "#06B6D4", label: "TW", textColor: "white" },
  "Zustand / React Query": { bg: "#764ABC", label: "ZS", textColor: "white" },
  "Testing (Vitest / Playwright)": {
    bg: "#4CAF50",
    label: "✓",
    textColor: "white",
  },
  "Fabric.js / Canvas": { bg: "#E8622A", label: "Fb", textColor: "white" },
};

const toolColorMap: Record<string, string> = {
  Vite: "#646CFF",
  Webpack: "#8DD6F9",
  BiomeJS: "#60A5FA",
  ESLint: "#4B32C3",
  Prettier: "#F7B93E",
  Git: "#F05032",
  "GitHub Actions": "#2088FF",
  SonarQube: "#CB2832",
  Plasmo: "#4F46E5",
  "AG Grid": "#1F8EE8",
  "Ant Design": "#0958D9",
  Lodash: "#3492FF",
  "React Router": "#F44250",
  Figma: "#F24E1E",
  "Chrome DevTools": "#4285F4",
};

function TechIcon({ name }: { name: string }) {
  const data = techIconMap[name];
  if (!data) return null;
  return (
    <div
      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-md"
      style={{ backgroundColor: data.bg }}
    >
      {data.svg ? (
        data.svg
      ) : (
        <span
          className="font-black"
          style={{
            color: data.textColor ?? "white",
            fontSize: data.label.length > 2 ? "9px" : "11px",
          }}
        >
          {data.label}
        </span>
      )}
    </div>
  );
}

function SkillBar({
  value,
  inView,
  delay,
}: {
  value: number;
  inView: boolean;
  delay: number;
}) {
  return (
    <div className="relative h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
      <motion.div
        className="absolute inset-y-0 left-0 rounded-full bg-linear-to-r from-indigo-500 via-purple-500 to-cyan-400"
        initial={{ width: "0%" }}
        animate={inView ? { width: `${value}%` } : { width: "0%" }}
        transition={{ duration: 1.3, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      />
      <motion.div
        className="absolute inset-y-0 w-12 bg-linear-to-r from-transparent via-white/50 to-transparent -skew-x-12"
        initial={{ left: "-20%" }}
        animate={inView ? { left: [`-20%`, `${value + 10}%`] } : {}}
        transition={{ duration: 0.6, delay: delay + 1.2, ease: "easeOut" }}
      />
    </div>
  );
}

function SkillCard({
  name,
  level,
  index,
}: {
  name: string;
  level: number;
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const delay = index * 0.09;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay, duration: 0.5 }}
      whileHover={{
        y: -3,
        boxShadow: "0 12px 32px -8px rgba(99,102,241,0.18)",
      }}
      className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-indigo-200 dark:hover:border-indigo-800/60 transition-colors duration-300 cursor-default"
    >
      <div className="flex items-center gap-4 mb-3">
        <TechIcon name={name} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-0.5">
            <span className="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate">
              {name}
            </span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: delay + 1, duration: 0.4 }}
              className="text-xs font-bold text-indigo-500 dark:text-indigo-400 ml-2 shrink-0"
            >
              {level}%
            </motion.span>
          </div>
          <SkillBar value={level} inView={inView} delay={delay + 0.25} />
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      className="section-padding bg-white dark:bg-gray-950 bg-cross-pattern"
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
            Toolkit
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
            Skills &amp; <span className="gradient-text">Technologies</span>
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Proficiency levels based on production use across real products.
          </p>
        </motion.div>

        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.05, duration: 0.4 }}
          className="font-bold text-gray-900 dark:text-white mb-5 text-lg"
        >
          Core Proficiencies
        </motion.h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {skills.core.map((skill, i) => (
            <SkillCard
              key={skill.name}
              name={skill.name}
              level={skill.level}
              index={i}
            />
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800"
          >
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">
              Tools &amp; Ecosystem
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.tools.map((tool, i) => (
                <motion.span
                  key={tool}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.04, duration: 0.3 }}
                  whileHover={{ scale: 1.08, y: -2 }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-default"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: toolColorMap[tool] ?? "#6366F1" }}
                  />
                  {tool}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="p-6 rounded-2xl bg-linear-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/40 dark:to-purple-950/40 border border-indigo-100 dark:border-indigo-900/50"
          >
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">
              Leadership &amp; Craft
            </h3>
            <div className="space-y-3">
              {skills.softSkills.map((skill, i) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.35 + i * 0.07, duration: 0.4 }}
                  className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300"
                >
                  <div className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  </div>
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
