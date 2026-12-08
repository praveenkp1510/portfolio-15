import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { personalInfo } from '../../data/personalInfo';
import { FaReact } from 'react-icons/fa';
import { SiTailwindcss } from 'react-icons/si';
import { useMotion } from '../../hooks/useMotion';
import { MOTION_CONFIG, getTransition } from '../../config/motion';
import { SplitText } from '../motion/SplitText';
import { Magnetic } from '../motion/Magnetic';
import { ParallaxLayer } from '../motion/ParallaxLayer';
import { ResumeButton } from '../common/ResumeButton';

const ROTATING_STACKS = ['React.js', 'React Native', 'Tailwind CSS', 'Express.js'];

export const Hero = () => {
  const { scrollTo, preloaderDone, prefersReducedMotion } = useMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  // Rotating focus tech stack words
  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_STACKS.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
        delayChildren: prefersReducedMotion ? 0 : 0.06,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: getTransition(MOTION_CONFIG.durations.base, 0, prefersReducedMotion),
    },
  };

  return (
    <section
      id="home"
      className="pt-10 sm:pt-16 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto font-mono relative overflow-x-clip"
    >
      {/* Soft floating accent gradient blobs */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-visible">
          <Motion.div
            animate={{ y: [0, -16, 0], x: [0, 10, 0], scale: [1, 1.06, 1] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-12 left-8 w-56 h-56 rounded-full bg-[#C778DD]/[0.08] blur-3xl"
          />
          <Motion.div
            animate={{ y: [0, 14, 0], x: [0, -12, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute bottom-0 right-4 w-64 h-64 rounded-full bg-[#61AFEF]/[0.06] blur-3xl"
          />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
        {/* Left Column */}
        <Motion.div
          variants={containerVariants}
          initial="hidden"
          animate={preloaderDone ? 'visible' : 'hidden'}
          className="md:col-span-7 flex flex-col items-start text-left"
        >
          {/* Terminal prompt tag */}
          <Motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1 mb-4 border border-[#C778DD]/40 bg-[#C778DD]/10 text-[11px] sm:text-xs text-[#C778DD]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C778DD] animate-ping" />
            <span>&gt; whoami --{personalInfo.name}</span>
          </Motion.div>

          {/* Masked Split-Text Heading */}
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-snug mb-3 sm:mb-4 tracking-tight">
            <SplitText
              text="Hi, I'm a"
              by="word"
              trigger="mount"
              animateNow={preloaderDone}
              delay={0.05}
              className="mr-2"
            />
            <SplitText
              text="web developer"
              by="char"
              trigger="mount"
              animateNow={preloaderDone}
              delay={0.14}
              tokenClassName="text-[#C778DD] drop-shadow-[0_0_12px_rgba(199,120,221,0.35)]"
              className="mr-2"
            />
            <SplitText
              text="and"
              by="word"
              trigger="mount"
              animateNow={preloaderDone}
              delay={0.28}
              className="mr-2"
            />
            <SplitText
              text="front-end engineer"
              by="word"
              trigger="mount"
              animateNow={preloaderDone}
              delay={0.34}
              tokenClassName="text-[#61AFEF]"
            />
          </h1>

          {/* Animated Rotating Stack Line */}
          <Motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#ABB2BF] mb-4 sm:mb-5"
          >
            <span className="text-[#C778DD]">const</span>
            <span className="text-white">focus</span>
            <span>=</span>
            <span className="inline-flex items-center min-w-[125px] h-6 px-2 border border-[#ABB2BF]/30 bg-[#1E1F29] overflow-hidden relative">
              <AnimatePresence mode="wait">
                <Motion.span
                  key={ROTATING_STACKS[roleIndex]}
                  initial={prefersReducedMotion ? { opacity: 0 } : { y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { y: -14, opacity: 0 }}
                  transition={{ duration: 0.35, ease: MOTION_CONFIG.ease }}
                  className="text-[#98C379] font-semibold"
                >
                  &quot;{ROTATING_STACKS[roleIndex]}&quot;
                </Motion.span>
              </AnimatePresence>
            </span>
            <span className="text-[#ABB2BF]/60">;</span>
          </Motion.div>

          {/* Summary */}
          <Motion.p
            variants={itemVariants}
            className="text-[#ABB2BF] text-xs sm:text-base leading-relaxed max-w-xl mb-6 sm:mb-8"
          >
            Results-driven Front-End Developer with{' '}
            <span className="text-white font-semibold">2+ years of experience</span> architecting
            scalable web and mobile applications across{' '}
            <span className="text-white">Fintech, Booking Systems, and Enterprise SaaS</span>.
          </Motion.p>

          {/* Magnetic CTA Buttons */}
          <Motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto"
          >
            <Magnetic strength={0.22} className="w-full sm:w-auto">
              <Motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => scrollTo('contacts')}
                className="retro-btn retro-ripple w-full sm:w-auto cursor-pointer justify-center text-center group shadow-[0_0_15px_rgba(199,120,221,0.2)] text-xs sm:text-sm py-2.5 px-4 focus-visible:outline-2 focus-visible:outline-[#C778DD]"
              >
                <span>Contact me !!</span>
                <span className="group-hover:translate-x-1.5 transition-transform duration-200">
                  →
                </span>
              </Motion.button>
            </Magnetic>

            <ResumeButton variant="primary" label="Download Resume" className="w-full sm:w-auto" />

            <Magnetic strength={0.22} className="w-full sm:w-auto">
              <Motion.a
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                href="#skills"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('skills');
                }}
                className="retro-btn-gray retro-ripple w-full sm:w-auto cursor-pointer justify-center text-center text-xs sm:text-sm py-2.5 px-4 focus-visible:outline-2 focus-visible:outline-[#C778DD]"
              >
                <span>#view-stack</span>
                <span className="text-xs text-[#ABB2BF]">&gt;&gt;</span>
              </Motion.a>
            </Magnetic>
          </Motion.div>
        </Motion.div>

        {/* Right Column: Photo with Parallax Retro Shapes & Dotted Grid */}
        <div className="md:col-span-5 flex flex-col items-center relative mt-4 md:mt-0">
          {/* Background Floating Decorative Outline Box with Parallax */}
          <ParallaxLayer
            offset={16}
            className="hidden sm:block absolute -top-6 -left-6 -z-10 pointer-events-none"
          >
            <div className="w-28 sm:w-32 h-28 sm:h-32 border border-[#C778DD]/50" />
          </ParallaxLayer>

          {/* Background Dotted Matrix */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -bottom-6 -right-6 w-24 sm:w-28 h-24 sm:h-28 dotted-matrix -z-10 pointer-events-none"
          />

          {/* Floating Micro Badge: React */}
          <Motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-3 right-0 sm:-right-4 z-20 px-2 sm:px-2.5 py-0.5 sm:py-1 bg-[#282C33] border border-[#61AFEF]/60 text-[#61AFEF] text-[10px] sm:text-xs flex items-center gap-1 sm:gap-1.5 shadow-[0_0_12px_rgba(97,175,239,0.25)] select-none"
          >
            <FaReact
              className={`${prefersReducedMotion ? '' : 'animate-spin'} text-[#61AFEF]`}
              style={{ animationDuration: '8s' }}
            />
            <span>React</span>
          </Motion.div>

          {/* Floating Micro Badge: Tailwind */}
          <Motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute bottom-6 left-0 sm:-left-6 z-20 px-2 sm:px-2.5 py-0.5 sm:py-1 bg-[#282C33] border border-[#38BDF8]/60 text-[#38BDF8] text-[10px] sm:text-xs flex items-center gap-1 sm:gap-1.5 shadow-[0_0_12px_rgba(56,189,248,0.25)] select-none"
          >
            <SiTailwindcss className="text-[#38BDF8]" />
            <span>Tailwind</span>
          </Motion.div>

          {/* Photo Container */}
          <Motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 16 }}
            animate={
              preloaderDone
                ? { opacity: 1, scale: 1, y: 0 }
                : prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.94, y: 16 }
            }
            transition={getTransition(0.75, 0.15, prefersReducedMotion)}
            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            className="relative w-56 sm:w-72 h-72 sm:h-92 bg-[#282C33] overflow-hidden border border-[#ABB2BF]/40 hover:border-[#C778DD] transition-colors duration-300 group shadow-lg"
          >
            {/* Retro Corner HUD Marks */}
            <div className="absolute top-2 left-2 w-2 h-2 border-t-2 border-l-2 border-[#C778DD] z-10" />
            <div className="absolute top-2 right-2 w-2 h-2 border-t-2 border-r-2 border-[#C778DD] z-10" />
            <div className="absolute bottom-2 left-2 w-2 h-2 border-b-2 border-l-2 border-[#C778DD] z-10" />
            <div className="absolute bottom-2 right-2 w-2 h-2 border-b-2 border-r-2 border-[#C778DD] z-10" />

            <img
              src={personalInfo.profileImage}
              alt={`${personalInfo.name} - ${personalInfo.title}`}
              width={288}
              height={368}
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
            />

            {/* Subtle overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#282C33]/60 via-transparent to-transparent pointer-events-none opacity-80 group-hover:opacity-40 transition-opacity" />
          </Motion.div>
        </div>
      </div>
    </section>
  );
};
