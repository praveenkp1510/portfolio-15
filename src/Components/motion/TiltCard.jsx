import React, { useEffect, useRef, useState } from 'react';
import { motion as Motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Lightweight 3D perspective tilt wrapper (GPU transforms only, zero mousemove state).
 * Disabled automatically on touch devices and prefers-reduced-motion.
 */
export const TiltCard = ({
  children,
  maxTilt = 4.5,
  className = '',
  cursorLabel,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef(null);
  const [isFinePointer, setIsFinePointer] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springRX = useSpring(rotateX, { stiffness: 220, damping: 24 });
  const springRY = useSpring(rotateY, { stiffness: 220, damping: 24 });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(pointer: fine)');
    setIsFinePointer(mq.matches);
    const onChange = (e) => setIsFinePointer(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const enabled = isFinePointer && !prefersReducedMotion;

  const handleMouseMove = (e) => {
    if (!enabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rotateX.set((0.5 - py) * (maxTilt * 2));
    rotateY.set((px - 0.5) * (maxTilt * 2));
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <Motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor={cursorLabel || undefined}
      style={
        enabled
          ? {
              transformPerspective: 950,
              rotateX: springRX,
              rotateY: springRY,
            }
          : undefined
      }
      className={`relative ${className}`}
    >
      {children}
    </Motion.div>
  );
};
