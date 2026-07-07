import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FIRST = "VIKHYAT";
const LAST = "SINGH";

interface Props {
  onComplete: () => void;
}

export default function PageLoader({ onComplete }: Props) {
  const [phase, setPhase] = useState<"enter" | "hold" | "exit">("enter");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("hold"), 1600);
    const t2 = setTimeout(() => setPhase("exit"), 2300);
    const t3 = setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 3000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Top curtain panel */}
          <motion.div
            key="curtain-top"
            className="fixed inset-x-0 top-0 h-1/2 z-[100] bg-gray-950"
            initial={{ y: 0 }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Bottom curtain panel */}
          <motion.div
            key="curtain-bottom"
            className="fixed inset-x-0 bottom-0 h-1/2 z-[100] bg-gray-950"
            initial={{ y: 0 }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Content layer — sits above both panels */}
          <motion.div
            key="content"
            className="fixed inset-0 z-[101] flex flex-col items-center justify-center pointer-events-none select-none"
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.35 }}
          >
            {/* Decorative ring */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: 0.1,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute w-48 h-48 sm:w-72 sm:h-72 rounded-full border border-indigo-500/20"
            />
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: 0.2,
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute w-64 h-64 sm:w-96 sm:h-96 rounded-full border border-purple-500/10"
            />

            {/* Glow behind text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === "enter" ? 0 : 1 }}
              transition={{ duration: 0.8 }}
              className="absolute w-96 h-24 bg-indigo-600/20 blur-3xl rounded-full"
            />

            {/* VIKHYAT */}
            <div className="flex overflow-hidden mb-1 sm:mb-2">
              {FIRST.split("").map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: 0.15 + i * 0.06,
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-5xl sm:text-7xl lg:text-8xl font-black text-white tracking-tight leading-none"
                  style={{ display: "inline-block" }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* SINGH — gradient color */}
            <div className="flex overflow-hidden">
              {LAST.split("").map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: 0.55 + i * 0.07,
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-none"
                  style={{
                    display: "inline-block",
                    background:
                      "linear-gradient(135deg, #6366f1, #a855f7, #22d3ee)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{
                opacity: phase === "enter" ? 0 : 1,
                y: phase === "enter" ? 8 : 0,
              }}
              transition={{ duration: 0.5 }}
              className="mt-5 flex items-center gap-3"
            >
              <div className="h-px w-10 bg-indigo-500/50" />
              <span className="text-xs sm:text-sm tracking-[0.3em] uppercase text-gray-400 font-medium">
                Frontend Developer
              </span>
              <div className="h-px w-10 bg-indigo-500/50" />
            </motion.div>

            {/* Progress bar */}
            <motion.div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-32 sm:w-48 h-2 bg-gray-800 overflow-hidden rounded-full">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 2.0, ease: "easeInOut" }}
                className="h-full bg-linear-to-r from-indigo-500 to-purple-500"
              />
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
