import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_CONFIG, getTransition } from '../../config/motion';

const VARIANT_MAP = {
  up: {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0 },
  },
  down: {
    hidden: { opacity: 0, y: -24 },
    visible: { opacity: 1, y: 0 },
  },
  left: {
    hidden: { opacity: 0, x: -32 },
    visible: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 32 },
    visible: { opacity: 1, x: 0 },
  },
  clip: {
    hidden: { opacity: 0, clipPath: 'inset(0 0 100% 0)', y: 12 },
    visible: { opacity: 1, clipPath: 'inset(0 0 0% 0)', y: 0 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
};

/**
 * Scroll-triggered reveal wrapper that animates only once using GPU-friendly
 * transforms/opacity and gracefully degrades under prefers-reduced-motion.
 */
export const Reveal = ({
  children,
  variant = 'up',
  delay = 0,
  duration = MOTION_CONFIG.durations.base,
  className = '',
  as = 'div',
  trigger = 'view',
  ...rest
}) => {
  const prefersReducedMotion = useReducedMotion();
  const MotionTag = motion[as] || motion.div;
  const activeVariants = prefersReducedMotion ? VARIANT_MAP.fade : VARIANT_MAP[variant] || VARIANT_MAP.up;

  const animationProps =
    trigger === 'mount'
      ? { initial: 'hidden', animate: 'visible' }
      : { initial: 'hidden', whileInView: 'visible', viewport: MOTION_CONFIG.viewport };

  return (
    <MotionTag
      variants={activeVariants}
      transition={getTransition(duration, delay, Boolean(prefersReducedMotion))}
      className={className}
      {...animationProps}
      {...rest}
    >
      {children}
    </MotionTag>
  );
};
