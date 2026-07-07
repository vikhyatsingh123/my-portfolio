import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Calendar, BookOpen } from "lucide-react";
import { education } from "../data/portfolio";

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="education"
      className="section-padding relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 70% 30%, rgba(99,102,241,0.07) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(168,85,247,0.06) 0%, transparent 55%)",
      }}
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
            Background
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
            <span className="gradient-text">Education</span>
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
            A strong engineering foundation that shapes how I think about
            systems and craft.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6, ease: "easeOut" }}
              whileHover={{
                y: -4,
                boxShadow: "0 20px 48px -12px rgba(99,102,241,0.22)",
              }}
              className="relative p-8 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-indigo-200 dark:hover:border-indigo-800/60 transition-colors duration-300 overflow-hidden cursor-default"
            >
              {/* Top gradient accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-indigo-500 via-purple-500 to-cyan-400" />

              {/* Decorative background glow */}
              <div className="absolute top-0 right-0 w-60 h-60 bg-linear-to-bl from-indigo-500/8 via-purple-500/5 to-transparent rounded-2xl" />

              <div className="relative">
                {/* Header */}
                <div className="flex items-start gap-5 mb-6">
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                    className="w-26 h-26 rounded-2xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center hover:shadow-lg hover:shadow-indigo-500/30 shrink-0"
                  >
                    <img
                      src="/icons/nit.jpeg"
                      alt="Education Background"
                      className="w-full h-full object-contain"
                    />
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-xl text-gray-900 dark:text-white leading-tight">
                      {edu.institution}
                    </h3>
                    <p className="text-indigo-600 dark:text-indigo-400 font-semibold mt-0.5">
                      {edu.degree}
                    </p>
                    <p className="text-purple-500 dark:text-purple-400 font-medium text-sm mt-0.5">
                      {edu.stream}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 mt-2">
                      <span className="flex items-center gap-1.5 text-xs text-orange-700 dark:text-orange-200 bg-orange-100 dark:bg-indigo-950/60 px-2.5 py-1 rounded-full">
                        <Calendar size={11} />
                        {edu.period}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-1 rounded-full">
                        <Award size={11} />
                        GPA {edu.gpa}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-linear-to-r from-indigo-100 via-purple-100 to-transparent dark:from-indigo-900/50 dark:via-purple-900/30 dark:to-transparent mb-5" />

                {/* Highlights */}
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen size={13} className="text-indigo-500" />
                  <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                    Highlights
                  </span>
                </div>
                <div className="space-y-2.5">
                  {edu.highlights.map((h, hi) => (
                    <motion.div
                      key={h}
                      initial={{ opacity: 0, x: -12 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{
                        delay: i * 0.15 + 0.3 + hi * 0.08,
                        duration: 0.4,
                      }}
                      className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400"
                    >
                      <div className="w-5 h-5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                      </div>
                      {h}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
