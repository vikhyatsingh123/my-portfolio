import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Award, X, ZoomIn } from "lucide-react";
import { competitiveProgramming } from "../data/portfolio";

// ─── Certificate Modal ────────────────────────────────────────────────────────

function CertModal({
  name,
  cert,
  onClose,
}: {
  name: string;
  cert: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.88, opacity: 0 }}
          transition={{ type: "spring", stiffness: 280, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl bg-gray-900 border border-white/10"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Award size={16} className="text-indigo-400" />
              <span className="text-sm font-semibold text-white">
                {name} — Certificate
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>

          {/* Certificate image */}
          <div className="relative bg-gray-950">
            <img
              src={`/certs/${cert}`}
              alt={`${name} Certificate`}
              className="w-full object-contain max-h-[70vh]"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
                (e.currentTarget
                  .nextElementSibling as HTMLElement)!.style.display = "flex";
              }}
            />
            {/* Fallback when image is missing */}
            <div
              className="hidden w-full h-64 items-center justify-center text-center p-8"
              style={{ display: "none" }}
            >
              <div>
                <Award size={40} className="text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400 text-sm mb-1">
                  Certificate image not found.
                </p>
                <p className="text-gray-600 text-xs font-mono">
                  Place it at:{" "}
                  <span className="text-indigo-400">public/certs/{cert}</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function PercentileBadge({ percentile }: { percentile: number }) {
  const top = 100 - percentile;
  return (
    <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
      Top {top}%
    </span>
  );
}

function ContestCard({
  contest,
  index,
  onViewCert,
}: {
  contest: (typeof competitiveProgramming.contests)[0];
  index: number;
  onViewCert: (name: string, cert: string) => void;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 card-hover flex flex-col"
    >
      <div className={`h-2 bg-linear-to-r ${contest.color}`} />
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-4">
          {contest.name}
        </h3>
        <div className="space-y-3 flex-1">
          {contest.results.map((result) => (
            <div
              key={result.round}
              className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-gray-800 last:border-0"
            >
              <div>
                <div className="text-sm font-medium text-gray-800 dark:text-gray-200">
                  {result.round}
                </div>
                <div className="text-xs text-gray-400 dark:text-gray-500">
                  Rank {result.rank.toLocaleString()} of{" "}
                  {result.participants.toLocaleString()}{" "}
                  {result.rank === 2 || result.rank === 13
                    ? "teams"
                    : "participants"}
                </div>
              </div>
              <PercentileBadge percentile={result.percentile} />
            </div>
          ))}
        </div>

        {contest.cert && (
          <button
            onClick={() => onViewCert(contest.name, contest.cert!)}
            className="mt-5 w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-indigo-400 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-all group"
          >
            <Award
              size={13}
              className="group-hover:scale-110 transition-transform"
            />
            View Certificate
            <ZoomIn size={12} className="opacity-50" />
          </button>
        )}
      </div>
    </motion.div>
  );
}

function RatingBar({ rating, max = 3000 }: { rating: number; max?: number }) {
  const pct = Math.min((rating / max) * 100, 100);
  return (
    <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden mt-2">
      <div
        className="h-full rounded-full bg-linear-to-r from-indigo-500 to-purple-500 transition-all duration-700"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

function ProfileCard({
  profile,
  index,
}: {
  profile: (typeof competitiveProgramming.profiles)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 card-hover"
    >
      <div className={`h-2 bg-linear-to-r ${profile.bg}`} />
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="font-bold text-gray-900 dark:text-white">
            {profile.platform}
          </span>
          <span className="text-xs text-gray-400 dark:text-gray-500">
            @{profile.username}
          </span>
        </div>
        <div className="text-3xl font-black text-gray-900 dark:text-white mb-0.5">
          {profile.rating}
        </div>
        <RatingBar rating={profile.rating} />
        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="font-semibold text-indigo-600 dark:text-indigo-400">
            {profile.badge}
          </span>
          <span className="text-gray-500 dark:text-gray-400">
            {profile.solved} solved
          </span>
        </div>
        {profile.streak > 0 && (
          <div className="mt-2 text-xs text-orange-500 font-medium">
            {profile.streak} day streak
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─── Main section ─────────────────────────────────────────────────────────────

export default function CodingProfiles() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeCert, setActiveCert] = useState<{
    name: string;
    cert: string;
  } | null>(null);

  return (
    <section
      id="competitive"
      className="section-padding bg-gray-50 dark:bg-gray-900/50"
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
            Algorithms
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
            Competitive <span className="gradient-text">Programming</span>
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Top percentile finishes in global competitive programming contests
            and online judges.
          </p>
        </motion.div>

        {/* Contest cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {competitiveProgramming.contests.map((contest, i) => (
            <ContestCard
              key={contest.name}
              contest={contest}
              index={i}
              onViewCert={(name, cert) => setActiveCert({ name, cert })}
            />
          ))}
        </div>

        {/* Online judge profiles */}
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-xl font-bold text-gray-900 dark:text-white mb-6"
        >
          Online Judge Profiles
        </motion.h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {competitiveProgramming.profiles.map((profile, i) => (
            <ProfileCard key={profile.platform} profile={profile} index={i} />
          ))}
        </div>
      </div>

      {/* Certificate modal */}
      {activeCert && (
        <CertModal
          name={activeCert.name}
          cert={activeCert.cert}
          onClose={() => setActiveCert(null)}
        />
      )}
    </section>
  );
}
