import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { ArrowDown, Download, MapPin, Sparkles } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { personal, stats } from "../data/portfolio";
import Avatar from "./Avatar";
import MagneticButton from "./MagneticButton";
import AnimatedCounter from "./AnimatedCounter";

const roles = [
  "Frontend Developer",
  "React Architect",
  "Design Systems Lead",
  "Performance Engineer",
];

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  top: `${8 + ((i * 37) % 84)}%`,
  left: `${4 + ((i * 53) % 92)}%`,
  size: i % 3 === 0 ? 2.5 : i % 3 === 1 ? 1.5 : 1,
  duration: 5 + (i % 8),
  delay: (i * 0.35) % 3,
  xRange: i % 2 === 0 ? 12 : -12,
}));

function fadeUp(i: number) {
  return {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
    },
  };
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [firstName, lastName] = personal.name.split(" ");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
  });

  const contentY = useTransform(smoothProgress, [0, 1], ["0%", "-30%"]);
  const contentOpacity = useTransform(smoothProgress, [0, 0.55], [1, 0]);
  const avatarY = useTransform(smoothProgress, [0, 1], ["0%", "-15%"]);
  const avatarScale = useTransform(smoothProgress, [0, 0.6], [1, 0.88]);
  const blob1Y = useTransform(smoothProgress, [0, 1], ["0%", "40%"]);
  const blob2Y = useTransform(smoothProgress, [0, 1], ["0%", "-40%"]);
  const blob3Y = useTransform(smoothProgress, [0, 1], ["0%", "20%"]);
  const indicatorOpacity = useTransform(smoothProgress, [0, 0.15], [1, 0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((i) => (i + 1) % roles.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 pt-20 lg:pt-0"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          style={{ y: blob1Y }}
          animate={{ scale: [1, 1.15, 1], rotate: [0, 15, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-32 w-150 h-150 rounded-full bg-linear-to-br from-indigo-400/25 to-purple-600/25 blur-3xl"
        />
        <motion.div
          style={{ y: blob2Y }}
          animate={{ scale: [1.1, 1, 1.1], rotate: [0, -12, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 -right-32 w-125 h-125 rounded-full bg-linear-to-br from-cyan-400/25 to-indigo-500/25 blur-3xl"
        />
        <motion.div
          style={{ y: blob3Y }}
          animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-100 h-100 rounded-full bg-linear-to-br from-purple-400/15 to-pink-400/15 blur-3xl"
        />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(99,102,241,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.04)_1px,transparent_1px)] bg-size-[64px_64px] dark:bg-[linear-gradient(rgba(99,102,241,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.07)_1px,transparent_1px)]" />

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-indigo-400/50 dark:bg-indigo-400/40 pointer-events-none"
          style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
          animate={{
            y: [0, -22, 0],
            x: [0, p.xRange, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="max-container w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: text */}
          <motion.div
            style={{ y: contentY, opacity: contentOpacity }}
            className="text-center lg:text-left"
          >
            {/* Status badge */}
            <motion.div
              variants={fadeUp(0)}
              initial="hidden"
              animate="show"
              className="inline-flex items-center gap-2 px-4 py-2 mb-3 lg:mb-8 rounded-full border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 text-sm font-medium"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              Available for new opportunities
              <Sparkles size={14} />
            </motion.div>

            {/* Name — letter by letter for first name, whole word for last */}
            <h1 className="text-5xl sm:text-7xl font-black tracking-tight text-gray-900 dark:text-white mb-4 leading-none">
              <span className="inline-block">
                {firstName.split("").map((char, ci) => (
                  <motion.span
                    key={ci}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.2 + ci * 0.055,
                      duration: 0.45,
                      ease: "easeOut",
                    }}
                    style={{ display: "inline-block" }}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>{" "}
              <span className="gradient-text inline-block h-20">
                <motion.span
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.2 + firstName.length * 0.055 + 0.05,
                    duration: 0.5,
                    ease: "easeOut",
                  }}
                  style={{ display: "inline-block" }}
                >
                  {lastName}
                </motion.span>
              </span>
            </h1>

            {/* Avatar for mobile view only */}
            <motion.div
              style={{ y: avatarY, scale: avatarScale }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.7, ease: "easeOut" }}
              className="lg:hidden flex justify-center my-6 relative"
            >
              <div
                className="absolute w-40 h-40 rounded-full border border-indigo-200/30 dark:border-indigo-700/20 animate-spin"
                style={{ animationDuration: "20s" }}
              />
              <div
                className="absolute w-52 h-40 rounded-full border border-purple-200/20 dark:border-purple-700/15 animate-spin"
                style={{
                  animationDuration: "30s",
                  animationDirection: "reverse",
                }}
              />
              {/* Subtle glow behind avatar */}
              <div className="absolute w-36 h-36 rounded-full bg-indigo-500/10 blur-3xl" />

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-6 right-10 px-3 py-1.5 rounded-lg bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-lg shadow-indigo-500/10 text-xs font-semibold text-indigo-600 dark:text-indigo-400"
              >
                React 19
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute bottom-8 left-4 px-3 py-1.5 rounded-lg bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-lg shadow-purple-500/10 text-xs font-semibold text-purple-600 dark:text-purple-400"
              >
                TypeScript
              </motion.div>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute top-1/4 left-0 px-3 py-1.5 rounded-lg bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-lg shadow-cyan-500/10 text-xs font-semibold text-cyan-600 dark:text-cyan-400"
              >
                Next.js
              </motion.div>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{
                  duration: 3.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.5,
                }}
                className="absolute bottom-1/4 right-2 px-3 py-1.5 rounded-lg bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-lg shadow-green-500/10 text-xs font-semibold text-green-600 dark:text-green-400"
              >
                Framer
              </motion.div>

              <Avatar size={150} src="./profile-photo.png" />
            </motion.div>

            {/* Morphing title */}
            <motion.div
              variants={fadeUp(2)}
              initial="hidden"
              animate="show"
              className="flex items-center justify-center lg:justify-start gap-2 mb-6 h-8"
            >
              <div className="h-px w-12 bg-linear-to-r from-transparent to-indigo-500" />
              <div className="relative overflow-hidden h-6 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="text-sm sm:text-base font-semibold text-indigo-500 dark:text-indigo-400 tracking-widest uppercase whitespace-nowrap"
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="h-px w-12 bg-linear-to-l from-transparent to-indigo-500" />
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={fadeUp(3)}
              initial="hidden"
              animate="show"
              className="max-w-2xl mx-auto lg:mx-0 text-lg sm:text-xl text-gray-500 dark:text-gray-400 mb-4"
            >
              {personal.tagline}
            </motion.p>

            {/* Location */}
            <motion.div
              variants={fadeUp(4)}
              initial="hidden"
              animate="show"
              className="flex items-center justify-center lg:justify-start gap-1.5 text-sm text-gray-400 dark:text-gray-500 mb-10"
            >
              <MapPin size={14} />
              {personal.location}
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={fadeUp(5)}
              initial="hidden"
              animate="show"
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-14"
            >
              <MagneticButton
                href="#projects"
                className="group relative inline-flex items-center gap-2 px-8 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-0.5 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  View My Work
                  <ArrowDown
                    size={16}
                    className="group-hover:translate-y-0.5 transition-transform"
                  />
                </span>
                {/* Shine sweep */}
                <motion.span
                  className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent skew-x-12"
                  animate={{ x: ["−100%", "200%"] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    repeatDelay: 3,
                    ease: "easeInOut",
                  }}
                />
              </MagneticButton>
              <MagneticButton
                href={personal.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-8 py-3.5 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Download
                  size={16}
                  className="group-hover:-translate-y-0.5 transition-transform"
                />
                Resume
              </MagneticButton>
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={fadeUp(6)}
              initial="hidden"
              animate="show"
              className="flex items-center justify-center lg:justify-start gap-4 mb-16"
            >
              {[
                {
                  icon: GitHubIcon,
                  href: personal.links.github,
                  label: "GitHub",
                },
                {
                  icon: LinkedInIcon,
                  href: personal.links.linkedin,
                  label: "LinkedIn",
                },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-colors duration-200"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeUp(7)}
              initial="hidden"
              animate="show"
              className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4"
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ y: -3, scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-indigo-200 dark:hover:border-indigo-800 hover:shadow-lg hover:shadow-indigo-500/10 transition-shadow duration-300 cursor-default"
                >
                  <div className="text-2xl font-black gradient-text">
                    <AnimatedCounter
                      target={stat.numericValue}
                      suffix={stat.suffix}
                      formatFn={
                        stat.numericValue >= 1000
                          ? (v: number) => `${(v / 1000).toFixed(1)}k`
                          : undefined
                      }
                    />
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Avatar */}
          <motion.div
            style={{ y: avatarY, scale: avatarScale }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            className="hidden lg:flex flex-col items-center justify-center relative py-16"
          >
            <div
              className="absolute w-72 h-72 rounded-full border border-indigo-200/30 dark:border-indigo-700/20 animate-spin"
              style={{ animationDuration: "20s" }}
            />
            <div
              className="absolute w-96 h-96 rounded-full border border-purple-200/20 dark:border-purple-700/15 animate-spin"
              style={{
                animationDuration: "30s",
                animationDirection: "reverse",
              }}
            />
            {/* Subtle glow behind avatar */}
            <div className="absolute w-64 h-64 rounded-full bg-indigo-500/10 blur-3xl" />

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-6 right-10 px-3 py-1.5 rounded-lg bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-lg shadow-indigo-500/10 text-xs font-semibold text-indigo-600 dark:text-indigo-400"
            >
              React 19
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute bottom-10 left-4 px-3 py-1.5 rounded-lg bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-lg shadow-purple-500/10 text-xs font-semibold text-purple-600 dark:text-purple-400"
            >
              TypeScript
            </motion.div>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="absolute top-1/3 left-0 px-3 py-1.5 rounded-lg bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-lg shadow-cyan-500/10 text-xs font-semibold text-cyan-600 dark:text-cyan-400"
            >
              Next.js
            </motion.div>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{
                duration: 3.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.5,
              }}
              className="absolute bottom-1/3 right-2 px-3 py-1.5 rounded-lg bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-lg shadow-green-500/10 text-xs font-semibold text-green-600 dark:text-green-400"
            >
              Framer
            </motion.div>

            <Avatar size={320} src="./profile-photo.png" />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity: indicatorOpacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-gray-300 dark:border-gray-600 flex items-start justify-center pt-2"
        >
          <motion.div
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-indigo-500"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
