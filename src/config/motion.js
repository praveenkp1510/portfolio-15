/**
 * Central Motion & Design System Configuration
 * ---------------------------------------------------------------------------
 * Edit this file to tune global animation timing, easing, smooth scroll,
 * custom cursor behavior, and reference palette tokens in one place.
 */

export const THEME_COLORS = {
  background: '#282C33',
  surface: '#1E1F29',
  surfaceAlt: '#23272E',
  primaryText: '#FFFFFF',
  mutedText: '#ABB2BF',
  accent: '#C778DD',
  accentInfo: '#61AFEF',
  accentCyan: '#38BDF8',
  accentSuccess: '#98C379',
  accentError: '#E06C75',
};

export const MOTION_CONFIG = {
  /** Global speed multiplier (1 = default, 0.7 = snappier, 1.3 = slower) */
  speedScale: 1,

  /** Standard award-grade deceleration curve */
  ease: [0.22, 1, 0.36, 1],
  gsapEase: 'power3.out',

  /** Base durations in seconds */
  durations: {
    fast: 0.4,
    base: 0.65,
    slow: 0.85,
    preloaderMs: 1750, // Under 2.5s branded intro before hero curtain reveal
  },

  /** Stagger intervals in seconds */
  stagger: {
    char: 0.025,
    word: 0.05,
    item: 0.08,
    section: 0.12,
  },

  /** Standard scroll trigger viewport (triggers once) */
  viewport: {
    once: true,
    amount: 0.15,
  },

  /** Lenis smooth-scroll configuration */
  lenis: {
    lerp: 0.14,
    duration: 0.9,
    smoothWheel: true,
  },

  /** Custom desktop pointer cursor */
  cursor: {
    enabled: true,
    dotSize: 6,
    ringSize: 34,
  },
};

/**
 * Scroll-reactive Solar System Canvas Background configuration
 */
export const SOLAR_CONFIG = {
  opacity: 0.3,
  desktop: {
    planets: 7,
    stars: 110,
    asteroids: 65,
  },
  mobile: {
    planets: 5,
    stars: 48,
    asteroids: 24,
  },
  idleOrbitSpeed: 0.16,
  scrollSpeedBoost: 2.6,
  colors: {
    sunCore: '#FFFFFF',
    sunMid: '#E5C07B',
    sunHalo: '#C778DD',
    orbitLine: '#ABB2BF',
    star: '#FFFFFF',
    starAccent: '#C778DD',
    asteroid: '#ABB2BF',
    planets: [
      { primary: '#E5C07B', secondary: '#E06C75' }, // Inner warm
      { primary: '#C778DD', secondary: '#7C3A94' }, // Accent violet
      { primary: '#61AFEF', secondary: '#98C379' }, // Earth-like (+ moon)
      { primary: '#E06C75', secondary: '#ABB2BF' }, // Crimson inner-outer
      { primary: '#C778DD', secondary: '#61AFEF' }, // Banded gas giant
      { primary: '#E5C07B', secondary: '#C778DD' }, // Ringed planet
      { primary: '#38BDF8', secondary: '#61AFEF' }, // Distant ice giant
    ],
  },
};

/**
 * Compute a duration scaled by MOTION_CONFIG.speedScale.
 * Returns a tiny fade duration when prefers-reduced-motion is enabled.
 */
export function scaleDuration(seconds, reducedMotion = false) {
  if (reducedMotion) return 0.15;
  return Number((seconds * MOTION_CONFIG.speedScale).toFixed(3));
}

export function getTransition(duration = MOTION_CONFIG.durations.base, delay = 0, reducedMotion = false) {
  return {
    duration: scaleDuration(duration, reducedMotion),
    delay: reducedMotion ? 0 : Number((delay * MOTION_CONFIG.speedScale).toFixed(3)),
    ease: MOTION_CONFIG.ease,
  };
}

export const routeTransitionVariants = {
  initial: (reducedMotion) =>
    reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 },
  animate: (reducedMotion) => ({
    opacity: 1,
    y: 0,
    transition: getTransition(MOTION_CONFIG.durations.fast, 0, reducedMotion),
  }),
  exit: (reducedMotion) =>
    reducedMotion
      ? { opacity: 0, transition: { duration: 0.15 } }
      : {
          opacity: 0,
          y: -12,
          transition: getTransition(0.28, 0, reducedMotion),
        },
};
