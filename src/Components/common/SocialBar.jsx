import React, { useState, useEffect } from 'react';
import { motion as Motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { personalInfo } from '../../data/personalInfo';
import { Magnetic } from '../motion/Magnetic';
import { useMotion } from '../../hooks/useMotion';
import { MOTION_CONFIG } from '../../config/motion';

export const SocialBar = () => {
  const { prefersReducedMotion, scrollDirection } = useMotion();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isNearBottom =
        window.innerHeight + currentScrollY >= document.documentElement.scrollHeight - 350;

      if (isNearBottom) {
        setIsVisible(false);
      } else if (currentScrollY < 80) {
        setIsVisible(true);
      } else {
        setIsVisible(scrollDirection !== 'down');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollDirection]);

  return (
    <Motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{
        opacity: isVisible ? 1 : 0,
        y: isVisible || prefersReducedMotion ? 0 : -24,
        pointerEvents: isVisible ? 'auto' : 'none',
      }}
      transition={{ duration: 0.35, ease: MOTION_CONFIG.ease }}
      className="hidden lg:flex fixed left-8 top-0 z-40 flex-col items-center gap-4"
    >
      {/* Top vertical connecting line */}
      <div className="w-[1px] h-32 bg-gradient-to-b from-[#C778DD]/60 via-[#ABB2BF]/30 to-[#ABB2BF]/40" />

      <Magnetic strength={0.3}>
        <a
          href={personalInfo.contact.github}
          target="_blank"
          rel="noreferrer"
          className="text-[#ABB2BF] hover:text-[#C778DD] transition-colors p-1 focus-visible:outline-2 focus-visible:outline-[#C778DD]"
          aria-label="GitHub"
        >
          <FaGithub className="w-5 h-5 drop-shadow-[0_0_8px_rgba(199,120,221,0)] hover:drop-shadow-[0_0_8px_rgba(199,120,221,0.5)] transition-all" />
        </a>
      </Magnetic>

      <Magnetic strength={0.3}>
        <a
          href={personalInfo.contact.linkedin}
          target="_blank"
          rel="noreferrer"
          className="text-[#ABB2BF] hover:text-[#C778DD] transition-colors p-1 focus-visible:outline-2 focus-visible:outline-[#C778DD]"
          aria-label="LinkedIn"
        >
          <FaLinkedin className="w-5 h-5 drop-shadow-[0_0_8px_rgba(199,120,221,0)] hover:drop-shadow-[0_0_8px_rgba(199,120,221,0.5)] transition-all" />
        </a>
      </Magnetic>

      <Magnetic strength={0.3}>
        <a
          href={`mailto:${personalInfo.contact.email}`}
          className="text-[#ABB2BF] hover:text-[#C778DD] transition-colors p-1 focus-visible:outline-2 focus-visible:outline-[#C778DD]"
          aria-label="Email"
        >
          <FaEnvelope className="w-5 h-5 drop-shadow-[0_0_8px_rgba(199,120,221,0)] hover:drop-shadow-[0_0_8px_rgba(199,120,221,0.5)] transition-all" />
        </a>
      </Magnetic>
    </Motion.div>
  );
};
