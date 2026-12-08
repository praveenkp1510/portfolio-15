import React from 'react';
import { motion as Motion } from 'framer-motion';
import { personalInfo } from '../../data/personalInfo';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { Magnetic } from '../motion/Magnetic';
import { MOTION_CONFIG, getTransition } from '../../config/motion';
import { useMotion } from '../../hooks/useMotion';

export const Footer = () => {
  const { prefersReducedMotion } = useMotion();

  return (
    <footer className="relative z-10 w-full border-t border-[#ABB2BF]/20 bg-[#282C33]/95 pt-8 sm:pt-10 pb-8 px-4 sm:px-6 lg:px-8 font-mono overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Top Section */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8">
          {/* Left: Logo & Email */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="w-4 h-4 border-2 border-[#C778DD] rotate-45 flex items-center justify-center">
                <div className="w-1 h-1 bg-white" />
              </div>
              <span className="font-bold text-white text-base">
                {personalInfo.shortName || 'Praveen'}
              </span>
              <a
                href={`mailto:${personalInfo.contact.email}`}
                className="nav-link-underline text-xs text-[#ABB2BF] hover:text-white transition-colors break-all"
              >
                {personalInfo.contact.email}
              </a>
            </div>
            <p className="text-xs text-[#ABB2BF]">Front-End Developer</p>
          </div>

          {/* Right: Magnetic Media Icons */}
          <div className="space-y-2 sm:text-right">
            <div className="text-white text-xs sm:text-sm font-bold tracking-wider">
              Media
            </div>
            <div className="flex items-center gap-4">
              <Magnetic strength={0.28}>
                <Motion.a
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.18, y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  href={personalInfo.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#ABB2BF] hover:text-[#C778DD] transition-colors p-1 focus-visible:outline-2 focus-visible:outline-[#C778DD]"
                  aria-label="GitHub"
                >
                  <FaGithub className="w-5 h-5 drop-shadow-sm" />
                </Motion.a>
              </Magnetic>

              <Magnetic strength={0.28}>
                <Motion.a
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.18, y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  href={personalInfo.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#ABB2BF] hover:text-[#C778DD] transition-colors p-1 focus-visible:outline-2 focus-visible:outline-[#C778DD]"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="w-5 h-5 drop-shadow-sm" />
                </Motion.a>
              </Magnetic>

              <Magnetic strength={0.28}>
                <Motion.a
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.18, y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  href={`mailto:${personalInfo.contact.email}`}
                  className="text-[#ABB2BF] hover:text-[#C778DD] transition-colors p-1 focus-visible:outline-2 focus-visible:outline-[#C778DD]"
                  aria-label="Email"
                >
                  <FaEnvelope className="w-5 h-5 drop-shadow-sm" />
                </Motion.a>
              </Magnetic>
            </div>
          </div>
        </div>

        {/* Large Architectural Display Name with Subtle Reveal */}
        <Motion.div
          initial={prefersReducedMotion ? { opacity: 0.14 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={MOTION_CONFIG.viewport}
          transition={getTransition(0.8, 0, prefersReducedMotion)}
          aria-hidden="true"
          className="py-4 sm:py-6 border-t border-[#ABB2BF]/10 select-none text-center overflow-hidden"
        >
          <Motion.div
            whileHover={prefersReducedMotion ? undefined : { letterSpacing: '0.16em' }}
            transition={{ duration: 0.45, ease: MOTION_CONFIG.ease }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-[0.1em] uppercase text-white/[0.06] hover:text-[#C778DD]/25 transition-colors duration-500"
          >
            {personalInfo.name}
          </Motion.div>
        </Motion.div>

        {/* Bottom Copyright */}
        <div className="text-center pt-4 border-t border-[#ABB2BF]/10 text-xs text-[#ABB2BF]">
          &copy; Copyright {new Date().getFullYear()}. Made by {personalInfo.name}
        </div>
      </div>
    </footer>
  );
};
