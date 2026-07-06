import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const dotX = useMotionValue(-200);
  const dotY = useMotionValue(-200);

  // Ring lags behind with spring physics
  const ringX = useSpring(dotX, { stiffness: 90, damping: 15, mass: 0.4 });
  const ringY = useSpring(dotY, { stiffness: 90, damping: 15, mass: 0.4 });

  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const over = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      setHovering(
        !!el.closest('a, button, [role="button"], input, textarea, select, label, [data-interactive]')
      );
    };

    const down = () => setClicking(true);
    const up = () => setClicking(false);
    const leave = () => setVisible(false);
    const enter = () => setVisible(true);

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    document.documentElement.addEventListener('mouseleave', leave);
    document.documentElement.addEventListener('mouseenter', enter);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      document.documentElement.removeEventListener('mouseleave', leave);
      document.documentElement.removeEventListener('mouseenter', enter);
    };
  }, [dotX, dotY, visible]);

  return (
    <>
      {/* Outer ring — spring lagged, expands + glows on interactive hover */}
      <motion.div
        className="hidden lg:block fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border-2"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hovering ? 54 : 34,
          height: hovering ? 54 : 34,
          scale: clicking ? 0.72 : 1,
          opacity: visible ? 1 : 0,
          borderColor: hovering
            ? 'rgba(168, 85, 247, 0.85)'
            : 'rgba(99, 102, 241, 0.6)',
          backgroundColor: hovering
            ? 'rgba(99, 102, 241, 0.1)'
            : 'transparent',
          boxShadow: hovering
            ? '0 0 18px 3px rgba(99,102,241,0.4), inset 0 0 12px 1px rgba(168,85,247,0.15)'
            : '0 0 0px 0px transparent',
        }}
        transition={{
          width: { type: 'spring', stiffness: 220, damping: 22 },
          height: { type: 'spring', stiffness: 220, damping: 22 },
          scale: { type: 'spring', stiffness: 450, damping: 22 },
          opacity: { duration: 0.15 },
          borderColor: { duration: 0.2 },
          backgroundColor: { duration: 0.2 },
          boxShadow: { duration: 0.3 },
        }}
      />

      {/* Inner gradient dot — instant follow, shrinks when hovering interactive */}
      <motion.div
        className="hidden lg:block fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          width: 9,
          height: 9,
          background: 'linear-gradient(135deg, #6366F1 0%, #A855F7 60%, #22D3EE 100%)',
          boxShadow: '0 0 10px 2px rgba(99,102,241,0.65)',
        }}
        animate={{
          scale: clicking ? 2.2 : hovering ? 0 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 600, damping: 30 }}
      />
    </>
  );
}
