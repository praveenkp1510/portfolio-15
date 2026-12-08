import React from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { MOTION_CONFIG, getTransition } from '../../config/motion';

/**
 * Shared #section-title header with clip-path text reveal and drawing accent line.
 */
export const SectionHeader = ({
  title,
  subtitle,
  rightAction,
  maxLineWidthClass = 'max-w-[140px] sm:max-w-xs',
  className = 'mb-8 sm:mb-12',
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={`flex items-center justify-between gap-4 ${className}`}>
      <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
        <Motion.h2
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, clipPath: 'inset(0 100% 0 0)', x: -12 }
          }
          whileInView={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 1, clipPath: 'inset(0 0% 0 0)', x: 0 }
          }
          viewport={MOTION_CONFIG.viewport}
          transition={getTransition(0.6, 0, Boolean(prefersReducedMotion))}
          className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center whitespace-nowrap"
        >
          <span className="text-[#C778DD]">#</span>
          <span>{title}</span>
        </Motion.h2>

        <Motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={MOTION_CONFIG.viewport}
          transition={getTransition(0.75, 0.1, Boolean(prefersReducedMotion))}
          className={`h-[1px] bg-gradient-to-r from-[#C778DD] via-[#C778DD]/70 to-transparent origin-left flex-1 ${maxLineWidthClass}`}
        />
      </div>

      {subtitle && (
        <Motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={MOTION_CONFIG.viewport}
          transition={getTransition(0.5, 0.15, Boolean(prefersReducedMotion))}
          className="text-xs text-[#ABB2BF] hidden sm:block whitespace-nowrap"
        >
          {subtitle}
        </Motion.div>
      )}

      {rightAction}
    </div>
  );
};
