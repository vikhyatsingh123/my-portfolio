import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Layers, Zap, Users } from 'lucide-react';
import { personal } from '../data/portfolio';

const values = [
  {
    icon: Code2,
    title: 'Clean Code',
    desc: 'I believe code is read far more than it\'s written. Clarity, consistency, and good naming are non-negotiable.',
    color: 'from-indigo-500 to-blue-500',
  },
  {
    icon: Zap,
    title: 'Performance First',
    desc: 'Every millisecond matters. I obsess over Core Web Vitals, bundle sizes, and rendering efficiency.',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: Layers,
    title: 'System Thinking',
    desc: 'Building scalable design systems and micro-frontends that empower teams to ship faster.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Users,
    title: 'Team Multiplier',
    desc: 'I invest in mentoring, documentation, and code review to lift the entire team, not just my own output.',
    color: 'from-emerald-500 to-teal-500',
  },
];

function ValueCard({ icon: Icon, title, desc, color, index }: typeof values[0] & { index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -6, boxShadow: '0 20px 40px -12px rgba(99,102,241,0.2)' }}
      className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-indigo-200 dark:hover:border-indigo-800/50 group transition-colors duration-300 cursor-default"
    >
      <div className={`w-10 h-10 rounded-xl bg-linear-to-br ${color} flex items-center justify-center mb-4 shadow-md`}>
        <Icon size={20} className="text-white" />
      </div>
      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), { stiffness: 280, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), { stiffness: 280, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div ref={ref} style={{ perspective: '1000px' }}>
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative"
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="section-padding bg-white dark:bg-gray-950 bg-dot-pattern relative overflow-hidden">
      <div className="max-container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-indigo-500 dark:text-indigo-400 uppercase tracking-widest">About Me</span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
            Crafting experiences that{' '}
            <span className="gradient-text">scale</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
              {personal.bio}
            </p>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-8">
              Outside of work, I maintain open-source libraries, write about frontend engineering on my blog, and speak at local meetups. I believe in giving back to the community that made me who I am as an engineer.
            </p>

            {/* Quick facts inline */}
            <div className="flex flex-wrap gap-3">
              {[
                { emoji: '⚡', text: 'React Ecosystem' },
                { emoji: '🌍', text: 'Remote / Hybrid' },
                { emoji: '🌐', text: 'English, Hindi' },
              ].map(({ emoji, text }) => (
                <span key={text} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-300 font-medium">
                  <span>{emoji}</span>
                  {text}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <TiltCard>
              <div className="relative rounded-3xl overflow-hidden bg-linear-to-br from-indigo-500 via-purple-600 to-cyan-500 p-0.5 shadow-2xl shadow-indigo-500/20">
                <div className="rounded-3xl bg-gray-50 dark:bg-gray-900 p-8">
                  <div className="grid grid-cols-2 gap-5">
                    {[
                      { label: 'Specialization', value: 'React Ecosystem' },
                      { label: 'Based in', value: personal.location },
                      { label: 'Experience', value: '3+ years' },
                      { label: 'Availability', value: 'Open to offers' },
                      { label: 'Work style', value: 'Remote / Hybrid' },
                      { label: 'Languages', value: 'English, Hindi' },
                    ].map((item, i) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.4 + i * 0.07, duration: 0.4 }}
                      >
                        <div className="text-xs text-gray-400 dark:text-gray-500 mb-1">{item.label}</div>
                        <div className="text-sm font-semibold text-gray-900 dark:text-white">{item.value}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Glow */}
              <div className="absolute -inset-4 -z-10 bg-linear-to-br from-indigo-500/20 to-purple-500/20 blur-2xl rounded-3xl" />
            </TiltCard>
          </motion.div>
        </div>

        {/* Values grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {values.map((value, i) => (
            <ValueCard key={value.title} {...value} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
