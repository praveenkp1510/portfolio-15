import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION_CONFIG } from '../config/motion';
import { MotionContext } from './motionStore';

gsap.registerPlugin(ScrollTrigger);

export const MotionProvider = ({ children }) => {
  const prefersReducedMotion = useReducedMotion();
  const location = useLocation();
  const lenisRef = useRef(null);

  const [preloaderDone, setPreloaderDone] = useState(() => Boolean(prefersReducedMotion));
  const [scrollDirection, setScrollDirection] = useState('up');
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Initialize Lenis smooth scroll and sync with GSAP ScrollTrigger
  useEffect(() => {
    if (prefersReducedMotion) {
      setPreloaderDone(true);
      return undefined;
    }

    const lenis = new Lenis({
      lerp: MOTION_CONFIG.lenis.lerp,
      duration: MOTION_CONFIG.lenis.duration,
      smoothWheel: MOTION_CONFIG.lenis.smoothWheel,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  // Lock body scroll while preloader curtain is active
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    document.body.style.overflow = preloaderDone ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [preloaderDone]);

  // Track scroll direction, scrolled glass state, and active section on Home
  useEffect(() => {
    let lastY = window.scrollY;
    let rafId = null;

    const updateScrollState = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 24);

      if (currentY < 64) {
        setScrollDirection('up');
      } else if (Math.abs(currentY - lastY) > 6) {
        setScrollDirection(currentY > lastY ? 'down' : 'up');
        lastY = currentY;
      }

      if (location.pathname === '/') {
        const sectionIds = ['home', 'about-me', 'skills', 'projects', 'experience', 'contacts'];
        const offset = window.innerHeight * 0.35;
        let currentActive = 'home';

        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            currentActive = id;
          }
        }
        setActiveSection(currentActive);
      } else if (location.pathname === '/projects') {
        setActiveSection('projects');
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        updateScrollState();
        rafId = null;
      });
    };

    updateScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [location.pathname]);

  // Refresh ScrollTrigger when route changes or preloader finishes
  useEffect(() => {
    if (!preloaderDone) return;
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);
    return () => clearTimeout(timer);
  }, [location.pathname, preloaderDone]);

  const scrollTo = useCallback(
    (target, options = {}) => {
      if (typeof target === 'number') {
        if (lenisRef.current && !prefersReducedMotion) {
          lenisRef.current.scrollTo(target, { offset: 0, ...options });
        } else {
          window.scrollTo({
            top: target,
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
          });
        }
        return;
      }

      const element =
        typeof target === 'string'
          ? document.getElementById(target.replace(/^#/, ''))
          : target;

      if (!element) return;

      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(element, { offset: -72, ...options });
      } else {
        element.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [prefersReducedMotion]
  );

  const markPreloaderDone = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const value = useMemo(
    () => ({
      prefersReducedMotion: Boolean(prefersReducedMotion),
      preloaderDone,
      markPreloaderDone,
      scrollDirection,
      isScrolled,
      activeSection,
      scrollTo,
      lenis: lenisRef,
    }),
    [
      prefersReducedMotion,
      preloaderDone,
      markPreloaderDone,
      scrollDirection,
      isScrolled,
      activeSection,
      scrollTo,
    ]
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
};
