import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GitMerge, GitPullRequest, ExternalLink, Users } from 'lucide-react';
import { openSource, openSourcePrograms } from '../data/portfolio';

export default function OpenSource() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="opensource" className="section-padding bg-white dark:bg-gray-950">
      <div className="max-container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-indigo-500 dark:text-indigo-400 uppercase tracking-widest">Community</span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
            Open Source <span className="gradient-text">Contributions</span>
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Building in public — from npm packages to Hacktoberfest projects and community mentorship.
          </p>
        </motion.div>

        {/* Contribution cards */}
        <div className="max-w-3xl mx-auto space-y-4">
          {openSource.map((contrib, i) => (
            <motion.div
              key={contrib.pr}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex items-start gap-4 p-5 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 card-hover group"
            >
              <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${
                contrib.merged
                  ? 'bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400'
                  : 'bg-yellow-100 dark:bg-yellow-950/60 text-yellow-600 dark:text-yellow-400'
              }`}>
                {contrib.merged ? <GitMerge size={18} /> : <GitPullRequest size={18} />}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div>
                    <span className="font-mono text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                      {contrib.repo}
                    </span>
                    <span className="ml-2 text-xs text-gray-400 dark:text-gray-500">{contrib.pr}</span>
                  </div>
                  <span className={`shrink-0 px-2.5 py-0.5 text-xs font-semibold rounded-full ${
                    contrib.merged
                      ? 'bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400'
                      : 'bg-yellow-100 dark:bg-yellow-950/60 text-yellow-600 dark:text-yellow-400'
                  }`}>
                    {contrib.merged ? 'Merged' : 'Open'}
                  </span>
                </div>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{contrib.description}</p>
              </div>

              <a
                href={(contrib as typeof contrib & { link?: string }).link ?? '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 p-2 rounded-lg text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 opacity-0 group-hover:opacity-100 transition-all"
                aria-label="View on GitHub"
              >
                <ExternalLink size={14} />
              </a>
            </motion.div>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center mt-10"
        >
          <a
            href="https://github.com/vikhyatsingh123"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors font-medium"
          >
            View all contributions on GitHub
            <ExternalLink size={14} />
          </a>
        </motion.div>

        {/* ── Open Source Programs ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-20"
        >
          <div className="flex items-center gap-3 mb-8 max-w-3xl mx-auto">
            <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-950/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Users size={15} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Open Source Programs</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Participated, mentored, and supervised across national open-source initiatives.</p>
            </div>
          </div>

          <div className="max-w-3xl mx-auto grid sm:grid-cols-3 gap-4">
            {openSourcePrograms.map((program, i) => (
              <motion.div
                key={program.shortName}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.65 + i * 0.1, duration: 0.45 }}
                className="relative rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-5 card-hover"
              >
                {/* Top gradient accent */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-linear-to-r ${program.color}`} />

                <div className="mt-1">
                  {/* Short name + role badge */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold bg-linear-to-r ${program.color} text-white`}>
                      {program.shortName}
                    </span>
                    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${program.roleColor}`}>
                      {program.role}
                    </span>
                  </div>

                  {/* Full name */}
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white leading-tight mb-2">
                    {program.name}
                  </h4>

                  {/* Description */}
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-3">
                    {program.description}
                  </p>

                  {/* Years */}
                  <div className="flex gap-1.5 flex-wrap">
                    {program.years.map(year => (
                      <span key={year} className="px-2 py-0.5 text-xs font-medium rounded-md bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                        {year}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
