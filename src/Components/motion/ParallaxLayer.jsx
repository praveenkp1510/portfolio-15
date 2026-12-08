import React, { useRef } from 'react';
import { motion as Motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Scroll-driven GPU Y-parallax container for decorative background shapes & imagery.
 */
export const ParallaxLayer = ({
  children,
  offset = 24,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <Motion.div style={{ y }} className="will-change-transform">
        {children}
      </Motion.div>
    </div>
  );
};
