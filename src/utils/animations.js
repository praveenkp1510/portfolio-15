import { MOTION_CONFIG, getTransition } from '../config/motion';

export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: MOTION_CONFIG.stagger.item,
    },
  },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: getTransition(MOTION_CONFIG.durations.base),
  },
};

export const slideInFromLeft = {
  hidden: { opacity: 0, x: -36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: getTransition(MOTION_CONFIG.durations.base),
  },
};

export const slideInFromRight = {
  hidden: { opacity: 0, x: 36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: getTransition(MOTION_CONFIG.durations.base),
  },
};

export const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: getTransition(MOTION_CONFIG.durations.slow),
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: getTransition(MOTION_CONFIG.durations.base),
  },
};
