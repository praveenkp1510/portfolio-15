import React, { useEffect, useRef, useState } from 'react';
import { motion as Motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { MOTION_CONFIG } from '../../config/motion';

/**
 * Desktop-only precision cursor: GPU-only transform dot + spring-lagged ring.
 * Scales smoothly over links/buttons and displays a "View" pill on project cards.
 */
export const CustomCursor = () => {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState('default'); // 'default' | 'pointer' | 'view'

  const modeRef = useRef('default');
  const visibleRef = useRef(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 28, mass: 0.25 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 28, mass: 0.25 });

  useEffect(() => {
    if (!MOTION_CONFIG.cursor.enabled || prefersReducedMotion || typeof window === 'undefined') {
      setEnabled(false);
      return undefined;
    }

    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncPointerCapability = () => setEnabled(mediaQuery.matches);
    syncPointerCapability();
    mediaQuery.addEventListener?.('change', syncPointerCapability);

    return () => {
      mediaQuery.removeEventListener?.('change', syncPointerCapability);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return undefined;

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = e.target;
      if (!(target instanceof Element)) return;

      let nextMode = 'default';
      if (target.closest('[data-cursor="view"]')) {
        nextMode = 'view';
      } else if (
        target.closest('a, button, input, textarea, select, [role="button"], [data-cursor="pointer"]')
      ) {
        nextMode = 'pointer';
      }

      if (modeRef.current !== nextMode) {
        modeRef.current = nextMode;
        setCursorMode(nextMode);
      }
    };

    const handleLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };
    const handleEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const isView = cursorMode === 'view';
  const isPointer = cursorMode === 'pointer';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      {/* Trailing Ring (GPU scale only — zero layout width/height thrash) */}
      <Motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          width: MOTION_CONFIG.cursor.ringSize,
          height: MOTION_CONFIG.cursor.ringSize,
        }}
        animate={{
          opacity: visible && !isView ? 1 : 0,
          scale: isPointer ? 1.35 : 1,
          backgroundColor: isPointer ? 'rgba(199, 120, 221, 0.1)' : 'rgba(199, 120, 221, 0)',
          borderColor: isPointer ? '#C778DD' : 'rgba(199, 120, 221, 0.55)',
        }}
        transition={{ duration: 0.16, ease: MOTION_CONFIG.ease }}
        className="fixed top-0 left-0 rounded-full border will-change-transform"
      />

      {/* Project "View" Pill (separate GPU badge) */}
      <Motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && isView ? 1 : 0,
          scale: isView ? 1 : 0.75,
        }}
        transition={{ duration: 0.16, ease: MOTION_CONFIG.ease }}
        className="fixed top-0 left-0 px-2.5 py-1 bg-[#282C33]/95 border border-[#C778DD] shadow-[0_0_12px_rgba(199,120,221,0.28)] will-change-transform"
      >
        <span className="font-mono text-[10px] font-semibold tracking-wider text-white uppercase block">
          View
        </span>
      </Motion.div>

      {/* Precision Center Dot */}
      <Motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          width: MOTION_CONFIG.cursor.dotSize,
          height: MOTION_CONFIG.cursor.dotSize,
        }}
        animate={{
          opacity: visible && !isView ? 1 : 0,
          scale: isPointer ? 0.65 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 rounded-full bg-[#C778DD] will-change-transform"
      />
    </div>
  );
};
