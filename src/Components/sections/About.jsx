import React from 'react';
import { motion as Motion } from 'framer-motion';
import { personalInfo } from '../../data/personalInfo';
import { MOTION_CONFIG, getTransition } from '../../config/motion';
import { useMotion } from '../../hooks/useMotion';
import { SectionHeader } from '../motion/SectionHeader';
import { CountUp } from '../motion/CountUp';
import { ResumeButton } from '../common/ResumeButton';

const BIO_PARAGRAPH_1 =
  "I'm a front-end developer based in Salem, Tamil Nadu. I develop responsive, accessible websites and mobile apps from scratch and raise them into modern, scalable user experiences.";

const BIO_PARAGRAPH_2 =
  'With 2+ years of professional experience across fintech, booking platforms, and enterprise accounting systems, I specialize in React.js, React Native, and Tailwind CSS. I have delivered 20–30% performance gains through state management and bundle optimization.';

const HIGHLIGHT_TOKENS = [
  '2+',
  'years',
  'professional',
  'experience',
  'React.js,',
  'React',
  'Native,',
  'Tailwind',
  'CSS.',
];

export const About = () => {
  const { prefersReducedMotion } = useMotion();

  const renderAnimatedWords = (text, baseDelay = 0, checkHighlight = false) => {
    const words = text.split(' ');
    return (
      <Motion.p
        aria-label={text}
        initial="hidden"
        whileInView="visible"
        viewport={MOTION_CONFIG.viewport}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: prefersReducedMotion ? 0 : 0.018,
              delayChildren: prefersReducedMotion ? 0 : baseDelay,
            },
          },
        }}
      >
        {words.map((word, idx) => {
          const isHighlighted =
            checkHighlight && HIGHLIGHT_TOKENS.some((token) => word.includes(token));
          return (
            <Motion.span
              key={`${word}-${idx}`}
              variants={{
                hidden: prefersReducedMotion ? { opacity: 0.7 } : { opacity: 0.15, y: 6 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.35, ease: MOTION_CONFIG.ease },
                },
              }}
              className={`inline-block mr-1.5 ${
                isHighlighted ? 'text-white font-semibold' : ''
              }`}
            >
              {word}
            </Motion.span>
          );
        })}
      </Motion.p>
    );
  };

  return (
    <section
      id="about-me"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto font-mono relative overflow-x-clip"
    >
      {/* Background Decorative Outline Box */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute top-20 left-0 lg:-left-4 w-20 sm:w-24 h-36 sm:h-48 border border-[#ABB2BF]/20 -z-10 pointer-events-none"
      />

      {/* Section Header */}
      <SectionHeader title="about-me" subtitle="// profile & impact" />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
        {/* Left Column: Word-by-Word Scroll Reveal Text & Stats & Resume Button */}
        <div className="md:col-span-7 space-y-4 sm:space-y-5 text-xs sm:text-base leading-relaxed text-[#ABB2BF]">
          <Motion.p
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={MOTION_CONFIG.viewport}
            transition={getTransition(0.55, 0, prefersReducedMotion)}
            className="text-white font-medium text-base sm:text-lg flex items-center gap-2"
          >
            <span>Hello, I&apos;m {personalInfo.shortName || 'Praveen'}!</span>
            <span className={prefersReducedMotion ? '' : 'inline-block animate-bounce text-base'}>
              👋
            </span>
          </Motion.p>

          <div className="space-y-4">
            {renderAnimatedWords(BIO_PARAGRAPH_1, 0.05, false)}
            {renderAnimatedWords(BIO_PARAGRAPH_2, 0.2, true)}
          </div>

          {/* Animated Count-Up Stats from personalInfo.stats */}
          {personalInfo.stats?.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {personalInfo.stats.map((stat, idx) => (
                <Motion.div
                  key={stat.label}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={MOTION_CONFIG.viewport}
                  transition={getTransition(0.5, idx * 0.08, prefersReducedMotion)}
                  className="border border-[#ABB2BF]/35 bg-[#1E1F29]/85 hover:border-[#C778DD] transition-colors p-3"
                >
                  <div className="text-lg sm:text-xl font-bold text-[#C778DD] tabular-nums">
                    <CountUp value={stat.value} />
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-[#ABB2BF] mt-0.5 leading-tight">
                    {stat.label}
                  </div>
                </Motion.div>
              ))}
            </div>
          )}

          <div className="pt-2 sm:pt-3">
            <ResumeButton variant="primary" label="Download Resume" />
          </div>
        </div>

        {/* Right Column: Stylized Coder Avatar with Floating Code Particles */}
        <div className="md:col-span-5 flex justify-center relative mt-4 md:mt-0">
          <div
            aria-hidden="true"
            className="absolute top-2 sm:top-4 left-2 sm:left-4 w-16 h-20 sm:h-24 dotted-matrix -z-10 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-2 sm:bottom-4 right-0 w-20 sm:w-24 h-20 sm:h-24 dotted-matrix -z-10 pointer-events-none"
          />

          {/* Floating Code Particles */}
          {!prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center"
            >
              <Motion.span
                animate={{
                  y: [0, -36, -60],
                  x: [0, -14, -24],
                  opacity: [0, 0.85, 0],
                  scale: [0.6, 1, 0.8],
                }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeOut', delay: 0.2 }}
                className="absolute text-[10px] sm:text-[11px] font-mono text-[#C778DD] font-bold z-20"
              >
                &lt;React /&gt;
              </Motion.span>

              <Motion.span
                animate={{
                  y: [0, -44, -72],
                  x: [0, 16, 28],
                  opacity: [0, 0.9, 0],
                  scale: [0.6, 1, 0.8],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeOut', delay: 1.5 }}
                className="absolute text-[10px] sm:text-[11px] font-mono text-[#61AFEF] font-bold z-20"
              >
                {'{ CSS }'}
              </Motion.span>

              <Motion.span
                animate={{
                  y: [0, -50, -76],
                  x: [0, 2, 4],
                  opacity: [0, 0.85, 0],
                  scale: [0.6, 1, 0.7],
                }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeOut', delay: 2.8 }}
                className="absolute text-[9px] sm:text-[10px] font-mono text-[#98C379] font-bold z-20"
              >
                010110
              </Motion.span>
            </div>
          )}

          {/* Floating SVG Vector Graphic Illustration */}
          <Motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="relative w-56 sm:w-64 h-56 sm:h-64 flex items-center justify-center cursor-pointer group"
          >
            <svg
              viewBox="0 0 200 200"
              role="img"
              aria-label="Stylized developer working at a laptop"
              className="w-full h-full max-w-[210px] sm:max-w-[240px] drop-shadow-[0_10px_25px_rgba(0,0,0,0.6)] group-hover:drop-shadow-[0_15px_30px_rgba(199,120,221,0.25)] transition-all duration-300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M50 140 C50 65, 150 65, 150 140"
                fill="#282C33"
                stroke="#ABB2BF"
                strokeWidth="2"
              />
              <path
                d="M60 110 C60 60, 140 60, 140 110 C140 120, 130 130, 100 130 C70 130, 60 120, 60 110 Z"
                fill="#E06B75"
              />
              <circle cx="100" cy="105" r="32" fill="#F8CBA6" />
              <circle cx="90" cy="102" r="3.5" fill="#282C33" />
              <circle cx="110" cy="102" r="3.5" fill="#282C33" />
              <path
                d="M96 112 Q100 116 104 112"
                stroke="#282C33"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M45 190 C45 140, 155 140, 155 190"
                fill="#1E1F29"
                stroke="#C778DD"
                strokeWidth="2"
              />
              <rect
                x="65"
                y="145"
                width="70"
                height="42"
                rx="4"
                fill="#ABB2BF"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              <rect x="70" y="150" width="60" height="32" rx="2" fill="#282C33" />
              <path d="M55 187 H145 L150 192 H50 Z" fill="#808B96" />
              <rect x="72" y="152" width="56" height="28" rx="1" fill="#C778DD" fillOpacity="0.15" />
              <circle cx="100" cy="164" r="6" fill="#C778DD" />
              <rect x="98" y="167" width="4" height="4" fill="#C778DD" />
            </svg>
          </Motion.div>
        </div>
      </div>
    </section>
  );
};
