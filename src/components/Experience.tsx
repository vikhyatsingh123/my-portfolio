import { useRef } from "react";
import { motion, useInView, useScroll, useSpring } from "framer-motion";
import { MapPin, Calendar, ChevronRight, TrendingUp } from "lucide-react";
import { experiences } from "../data/portfolio";

function ExperienceCard({
  exp,
  index,
}: {
  exp: (typeof experiences)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="relative"
    >
      {/* Timeline dot with glow */}
      <div className="absolute left-0 lg:left-1/2 top-8 -translate-x-1/2 z-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : { scale: 0 }}
          transition={{
            delay: 0.2,
            duration: 0.4,
            type: "spring",
            stiffness: 300,
          }}
          className="w-4 h-4 rounded-full bg-indigo-500 border-4 border-white dark:border-gray-950 shadow-lg shadow-indigo-500/50"
        />
        <div className="absolute inset-0 rounded-full bg-indigo-400/40 blur-sm animate-pulse" />
      </div>

      <div
        className={`lg:w-[calc(50%-2rem)] ${
          isEven ? "lg:mr-auto lg:pr-8" : "lg:ml-auto lg:pl-8"
        } pl-8 lg:pl-0`}
      >
        <motion.div
          whileHover={{
            y: -4,
            boxShadow: "0 20px 40px -12px rgba(99,102,241,0.2)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 transition-colors duration-300 hover:border-indigo-200 dark:hover:border-indigo-800/60"
        >
          {/* Header */}
          <div className="flex items-start gap-4 mb-4">
            <motion.div
              whileHover={{ rotate: [0, -8, 8, 0] }}
              transition={{ duration: 0.4 }}
              className={`shrink-0 w-12 h-12 rounded-xl bg-linear-to-br ${exp.color} flex items-center justify-center text-white font-bold text-sm shadow-lg`}
            >
              {exp.logo}
            </motion.div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-900 dark:text-white text-lg leading-tight">
                {exp.role}
              </h3>
              <div className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm">
                {exp.company}
              </div>
              <div className="flex flex-wrap gap-3 mt-1.5 text-xs text-gray-400 dark:text-gray-500">
                <span className="flex items-center gap-1">
                  <Calendar size={12} />
                  {exp.period}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin size={12} />
                  {exp.location}
                </span>
              </div>
            </div>
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
            {exp.description}
          </p>

          {/* Highlights */}
          <ul className="space-y-2 mb-4">
            {exp.highlights.map((h, i) => (
              <motion.li
                key={h}
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
                className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
              >
                <ChevronRight
                  size={14}
                  className="mt-0.5 shrink-0 text-indigo-500"
                />
                {h}
              </motion.li>
            ))}
          </ul>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-100 dark:border-gray-800">
            {exp.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 text-xs font-medium rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors cursor-default"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const headerRef = useRef(null);
  const inView = useInView(headerRef, { once: true, margin: "-80px" });
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 85%", "end 20%"],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 55, damping: 18 });

  return (
    <section
      id="experience"
      className="section-padding relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 20% 50%, rgba(99,102,241,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(168,85,247,0.07) 0%, transparent 60%), radial-gradient(ellipse at 60% 80%, rgba(6,182,212,0.06) 0%, transparent 50%)",
      }}
    >
      <div className="max-container mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-indigo-500 dark:text-indigo-400 uppercase tracking-widest">
            Career
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
            Where I've <span className="gradient-text">worked</span>
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            3+ years across product companies, building things used by millions.
          </p>

          {/* Impact callout */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-900 text-indigo-600 dark:text-indigo-400 text-sm font-medium"
          >
            <TrendingUp size={14} />
            Building at scale · Shipped to millions of users
          </motion.div>
        </motion.div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Animated center line */}
          <motion.div
            className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 origin-top rounded-full"
            style={{
              scaleY: lineScaleY,
              background:
                "linear-gradient(to bottom, #6366F1, #A855F7, #22D3EE)",
            }}
          />
          {/* Animated left line on mobile */}
          <motion.div
            className="lg:hidden absolute left-2 top-0 bottom-0 w-0.5 origin-top rounded-full"
            style={{
              scaleY: lineScaleY,
              background: "linear-gradient(to bottom, #6366F1, #A855F7)",
            }}
          />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <ExperienceCard key={exp.id} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
