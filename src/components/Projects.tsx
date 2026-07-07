import { useRef, useState } from "react";
import {
  motion,
  useInView,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import { ExternalLink, Star, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "./SocialIcons";
import { projects } from "../data/portfolio";

type Filter = "all" | "featured";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapperRef, { once: true, margin: "-60px" });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const shimmerX = useMotionValue(50);
  const shimmerY = useMotionValue(50);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 280,
    damping: 25,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 280,
    damping: 25,
  });

  const shimmerBg = useMotionTemplate`radial-gradient(220px circle at ${shimmerX}% ${shimmerY}%, rgba(255,255,255,0.07), transparent 70%)`;

  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    shimmerX.set(((e.clientX - rect.left) / rect.width) * 100);
    shimmerY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHovered(false);
  };

  return (
    <div ref={wrapperRef} style={{ perspective: "1000px" }}>
      <motion.div
        layout
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.5, delay: index * 0.08 }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={() => setHovered(true)}
        className="group relative flex flex-col rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 overflow-hidden cursor-default"
      >
        {/* Mouse-following shimmer */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: shimmerBg }}
        />

        {/* Gradient header */}
        <div
          className={`relative h-40 bg-linear-to-br ${project.gradient} overflow-hidden shrink-0`}
        >
          <div className="absolute inset-0 bg-black/10" />
          {/* Abstract pattern */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 80%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.2) 0%, transparent 50%)",
            }}
          />

          <div className="absolute top-3 left-3 flex items-center gap-2">
            {project.featured && (
              <span className="px-2 py-0.5 rounded-full bg-white/25 backdrop-blur-sm text-white text-xs font-bold tracking-wide">
                Featured
              </span>
            )}
          </div>

          <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/25 backdrop-blur-sm text-white text-xs font-semibold">
            <Star size={10} fill="currentColor" />
            {project.stars.toLocaleString()}
          </div>

          {/* Hover CTA */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0 flex items-center justify-center gap-3"
              >
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-bold hover:bg-white transition-colors shadow-lg"
                >
                  <GitHubIcon size={13} />
                  Source
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-bold hover:bg-white transition-colors shadow-lg"
                  >
                    <ArrowUpRight size={13} />
                    Live
                  </a>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Card body */}
        <div className="flex flex-col flex-1 p-6">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="font-bold text-gray-900 dark:text-white text-lg leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200">
              {project.name}
            </h3>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink
                size={14}
                className="shrink-0 mt-1 text-gray-300 dark:text-gray-600 group-hover:text-indigo-400 transition-colors duration-200"
              />
            </a>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed flex-1 mb-4">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-xs font-medium rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [filter, setFilter] = useState<Filter>("all");

  const filtered =
    filter === "featured" ? projects.filter((p) => p.featured) : projects;

  return (
    <section
      id="projects"
      className="section-padding bg-gray-50 dark:bg-gray-900/50"
    >
      <div className="max-container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold text-indigo-500 dark:text-indigo-400 uppercase tracking-widest">
            Work
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
            Things I've <span className="gradient-text">built</span>
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            A mix of open-source tools, side projects, and experiments. Hover
            cards to explore.
          </p>

          {/* Filter tabs */}
          <div className="mt-8 inline-flex items-center gap-1 p-1 rounded-xl bg-gray-100 dark:bg-gray-800">
            {(["all", "featured"] as Filter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`relative px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  filter === f
                    ? "text-gray-900 dark:text-white"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
              >
                {filter === f && (
                  <motion.span
                    layoutId="filterBg"
                    className="absolute inset-0 rounded-lg bg-white dark:bg-gray-700 shadow-sm"
                  />
                )}
                <span className="relative z-10">
                  {f === "all" ? "All Projects" : "Featured"}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
