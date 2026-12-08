import React, { useState, useEffect, useRef } from 'react';
import { motion as Motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { HiArrowUp } from 'react-icons/hi';
import { useMotion } from '../../hooks/useMotion';

export const BackgroundEffects = () => {
  const { scrollTo, prefersReducedMotion } = useMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  const auraRef = useRef(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Zero-re-render pointer aura via direct GPU transform inside RAF
  useEffect(() => {
    let rafId = null;
    let targetX = -9999;
    let targetY = -9999;

    const handleMouseMove = (e) => {
      if (prefersReducedMotion || !auraRef.current) return;
      targetX = e.clientX - 260;
      targetY = e.clientY - 260;
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        if (auraRef.current) {
          auraRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
        }
        rafId = null;
      });
    };

    const handleScroll = () => {
      const next = window.scrollY > 300;
      setShowScrollTop((prev) => (prev === next ? prev : next));
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <Motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#C778DD] via-[#61AFEF] to-[#98C379] origin-left z-[70] pointer-events-none"
      />

      {/* Zero-rerender GPU Cursor Aura */}
      {!prefersReducedMotion && (
        <div
          ref={auraRef}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 w-[520px] h-[520px] rounded-full z-10 hidden md:block will-change-transform"
          style={{
            transform: 'translate3d(-9999px, -9999px, 0)',
            background:
              'radial-gradient(circle, rgba(199, 120, 221, 0.055) 0%, transparent 70%)',
          }}
        />
      )}

      {/* Floating Retro Back to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <Motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => scrollTo(0)}
            className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-40 p-2 sm:p-2.5 bg-[#282C33] border border-[#C778DD] text-[#C778DD] hover:bg-[#C778DD] hover:text-white transition-colors shadow-[0_0_12px_rgba(199,120,221,0.25)] flex items-center justify-center cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#C778DD]"
            aria-label="Back to top"
          >
            <HiArrowUp className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-y-0.5 transition-transform" />
          </Motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
