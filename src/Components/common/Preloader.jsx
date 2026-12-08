import React, { useEffect, useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { MOTION_CONFIG } from '../../config/motion';
import { useMotion } from '../../hooks/useMotion';

/**
 * Branded terminal preloader (< 2.5s) with animated diamond emblem,
 * initials SVG draw, progress counter, and upward curtain reveal into Hero.
 */
export const Preloader = () => {
  const { preloaderDone, markPreloaderDone, prefersReducedMotion } = useMotion();
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || preloaderDone) {
      markPreloaderDone();
      return undefined;
    }

    const totalMs = Math.min(MOTION_CONFIG.durations.preloaderMs, 2200);
    const start = performance.now();
    let rafId;
    let finishTimeout;

    const update = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / (totalMs * 0.72), 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(update);
      } else {
        setExiting(true);
        finishTimeout = setTimeout(() => {
          markPreloaderDone();
        }, 520);
      }
    };

    rafId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(finishTimeout);
    };
  }, [prefersReducedMotion, preloaderDone, markPreloaderDone]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {!preloaderDone && (
        <Motion.div
          key="portfolio-preloader"
          initial={{ y: '0%' }}
          animate={{ y: exiting ? '-100%' : '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: MOTION_CONFIG.ease }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] bg-[#1E1F29] flex flex-col items-center justify-center px-6 font-mono select-none overflow-hidden"
        >
          {/* Subtle background dotted grid */}
          <div className="absolute inset-0 dotted-matrix opacity-20 pointer-events-none" />

          {/* Center Emblem + Initials */}
          <div className="relative flex flex-col items-center gap-6 z-10">
            <div className="relative w-20 h-20 flex items-center justify-center">
              {/* Outer rotating diamond frame */}
              <Motion.svg
                viewBox="0 0 80 80"
                className="w-20 h-20"
                fill="none"
              >
                <Motion.rect
                  x="16"
                  y="16"
                  width="48"
                  height="48"
                  transform="rotate(45 40 40)"
                  stroke="#C778DD"
                  strokeWidth="2"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.9, ease: MOTION_CONFIG.ease }}
                />
                <Motion.rect
                  x="24"
                  y="24"
                  width="32"
                  height="32"
                  transform="rotate(45 40 40)"
                  stroke="#ABB2BF"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.15, ease: MOTION_CONFIG.ease }}
                />
              </Motion.svg>

              {/* Initials */}
              <Motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.25, ease: MOTION_CONFIG.ease }}
                className="absolute text-sm font-bold tracking-widest text-white"
              >
                KPP
              </Motion.span>
            </div>

            {/* Boot line + percentage counter */}
            <div className="w-56 sm:w-64 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#ABB2BF]">
                  <span className="text-[#C778DD]">#</span>init-portfolio
                </span>
                <span className="text-white font-semibold tabular-nums">
                  {String(progress).padStart(3, '0')}%
                </span>
              </div>

              <div className="w-full h-[2px] bg-[#ABB2BF]/20 overflow-hidden">
                <Motion.div
                  className="h-full bg-gradient-to-r from-[#C778DD] via-[#61AFEF] to-[#C778DD]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Bottom edge accent line */}
          <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#C778DD] to-transparent opacity-70" />
        </Motion.div>
      )}
    </AnimatePresence>
  );
};
