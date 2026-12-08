import React, { useMemo } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { MOTION_CONFIG, scaleDuration } from '../../config/motion';

/**
 * Masked split-text reveal (per word or character) with screen-reader safe semantics.
 */
export const SplitText = ({
  text,
  by = 'word',
  delay = 0,
  stagger,
  duration = 0.55,
  trigger = 'view',
  animateNow = true,
  className = '',
  tokenClassName = '',
  as = 'span',
}) => {
  const prefersReducedMotion = useReducedMotion();

  const tokens = useMemo(() => {
    if (!text) return [];
    if (by === 'char') {
      return text.split('');
    }
    return text.split(' ');
  }, [text, by]);

  const effectiveStagger =
    stagger ?? (by === 'char' ? MOTION_CONFIG.stagger.char : MOTION_CONFIG.stagger.word);

  const Tag = as;

  if (prefersReducedMotion) {
    return (
      <Tag className={className}>
        {text}
      </Tag>
    );
  }

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: effectiveStagger * MOTION_CONFIG.speedScale,
        delayChildren: delay * MOTION_CONFIG.speedScale,
      },
    },
  };

  const itemVariants = {
    hidden: {
      y: '115%',
      opacity: 0,
    },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: scaleDuration(duration),
        ease: MOTION_CONFIG.ease,
      },
    },
  };

  const triggerProps =
    trigger === 'mount'
      ? { initial: 'hidden', animate: animateNow ? 'visible' : 'hidden' }
      : { initial: 'hidden', whileInView: 'visible', viewport: MOTION_CONFIG.viewport };

  return (
    <Tag className={`inline-block ${className}`} aria-label={text}>
      <Motion.span
        variants={containerVariants}
        className="inline-flex flex-wrap"
        aria-hidden="true"
        {...triggerProps}
      >
        {tokens.map((token, idx) => (
          <span
            key={`${token}-${idx}`}
            className="inline-block overflow-hidden align-bottom"
          >
            <Motion.span
              variants={itemVariants}
              className={`inline-block will-change-transform ${tokenClassName}`}
            >
              {token === ' ' ? '\u00A0' : token}
            </Motion.span>
            {by === 'word' && idx < tokens.length - 1 ? '\u00A0' : null}
          </span>
        ))}
      </Motion.span>
    </Tag>
  );
};
