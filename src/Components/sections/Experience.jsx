import React, { useEffect, useRef } from 'react';
import { motion as Motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experiences, education, certifications } from '../../data/experiences';
import {
  HiOutlineBriefcase,
  HiOutlineAcademicCap,
  HiOutlineBadgeCheck,
  HiOutlineLocationMarker,
  HiOutlineCalendar,
} from 'react-icons/hi';
import { MOTION_CONFIG, getTransition } from '../../config/motion';
import { useMotion } from '../../hooks/useMotion';
import { SectionHeader } from '../motion/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export const Experience = () => {
  const { prefersReducedMotion } = useMotion();
  const timelineRef = useRef(null);
  const progressLineRef = useRef(null);

  // Scroll-drawn vertical timeline spine via GSAP ScrollTrigger
  useEffect(() => {
    if (prefersReducedMotion || !timelineRef.current || !progressLineRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 75%',
            end: 'bottom 70%',
            scrub: 0.4,
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="experience"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto font-mono relative overflow-x-clip"
    >
      {/* Background Decorative Matrix */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute top-16 right-0 lg:-right-4 w-20 h-24 dotted-matrix -z-10 pointer-events-none"
      />

      {/* Section Header */}
      <SectionHeader title="experience" subtitle="// career & credentials" />

      {/* Scroll-Drawn Vertical Experience Timeline */}
      <div ref={timelineRef} className="relative pl-6 md:pl-0 mb-12 sm:mb-14">
        {/* Static Track Line (left on mobile, center on desktop) */}
        <div
          aria-hidden="true"
          className="absolute left-2 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[1px] bg-[#ABB2BF]/25"
        />

        {/* Animated Drawing Line */}
        <div
          ref={progressLineRef}
          aria-hidden="true"
          style={prefersReducedMotion ? { transform: 'scaleY(1)' } : undefined}
          className="timeline-progress-line absolute left-2 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#C778DD] via-[#61AFEF] to-[#98C379] origin-top shadow-[0_0_10px_rgba(199,120,221,0.55)] will-change-transform"
        />

        <div className="space-y-8 sm:space-y-12">
          {experiences.map((exp, index) => {
            const fromLeft = index % 2 === 0;
            return (
              <div
                key={exp.id}
                className="relative grid grid-cols-1 md:grid-cols-2 md:gap-10 items-start"
              >
                {/* Timeline Node Diamond */}
                <Motion.div
                  aria-hidden="true"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={MOTION_CONFIG.viewport}
                  transition={getTransition(0.4, 0.08, prefersReducedMotion)}
                  className="absolute -left-6 md:left-1/2 md:-translate-x-1/2 top-5 w-4 h-4 bg-[#282C33] border-2 border-[#C778DD] rotate-45 z-10 flex items-center justify-center shadow-[0_0_12px_rgba(199,120,221,0.6)]"
                >
                  <span className="w-1.5 h-1.5 bg-white" />
                </Motion.div>

                {/* Alternating Left / Right Card */}
                <Motion.article
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: fromLeft ? -36 : 36, y: 12 }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={MOTION_CONFIG.viewport}
                  transition={getTransition(0.65, 0.06, prefersReducedMotion)}
                  className={`border border-[#ABB2BF]/40 bg-[#282C33] hover:border-[#C778DD] transition-colors duration-300 p-5 sm:p-6 shadow-md hover:shadow-[0_0_20px_rgba(199,120,221,0.16)] ${
                    fromLeft ? 'md:col-start-1' : 'md:col-start-2'
                  }`}
                >
                  {/* Header Row */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-3 mb-4 border-b border-[#ABB2BF]/20">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#C778DD] font-semibold">
                        <HiOutlineBriefcase className="w-4 h-4" />
                        <span>{exp.role}</span>
                        <span className="px-2 py-0.5 border border-[#C778DD]/50 bg-[#C778DD]/10 text-[10px] text-white">
                          {exp.type}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-white mt-1.5">
                        {exp.company}
                      </h3>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1 text-[11px] text-[#ABB2BF]">
                      <span className="inline-flex items-center gap-1.5 text-white border border-[#ABB2BF]/30 bg-[#1E1F29] px-2.5 py-1">
                        <HiOutlineCalendar className="w-3.5 h-3.5 text-[#C778DD]" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#ABB2BF]/80">
                        <HiOutlineLocationMarker className="w-3.5 h-3.5 text-[#61AFEF]" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#ABB2BF] leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  {/* Achievements */}
                  <ul className="space-y-2 mb-5">
                    {exp.achievements.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs text-[#ABB2BF] leading-relaxed"
                      >
                        <span className="text-[#C778DD] mt-0.5 flex-shrink-0">&gt;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Chips */}
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-[#ABB2BF]/15">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 border border-[#ABB2BF]/30 bg-[#1E1F29] text-[10px] sm:text-[11px] text-[#ABB2BF] hover:border-[#C778DD] hover:text-white transition-colors"
                      >
                        #{skill}
                      </span>
                    ))}
                  </div>
                </Motion.article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Education & Certifications Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
        {/* Education */}
        <Motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={MOTION_CONFIG.viewport}
          transition={getTransition(0.6, 0, prefersReducedMotion)}
          className="border border-[#ABB2BF]/40 bg-[#282C33] hover:border-[#C778DD] transition-colors p-5 sm:p-6"
        >
          <div className="flex items-center gap-2.5 text-[#61AFEF] text-xs font-semibold uppercase tracking-wider mb-3 pb-2 border-b border-[#ABB2BF]/20">
            <HiOutlineAcademicCap className="w-4 h-4" />
            <span>Formal Education</span>
          </div>

          <h4 className="text-base sm:text-lg font-bold text-white mb-1.5">
            {education.degree}
          </h4>
          <p className="text-xs sm:text-sm text-[#C778DD] font-medium mb-1">
            {education.institution}
          </p>
          <div className="text-xs text-[#ABB2BF]/80 mb-3">
            {education.period} • {education.location}
          </div>
          <p className="text-xs text-[#ABB2BF] leading-relaxed pt-3 border-t border-[#ABB2BF]/15">
            {education.highlights}
          </p>
        </Motion.div>

        {/* Certifications */}
        <Motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={MOTION_CONFIG.viewport}
          transition={getTransition(0.6, 0.08, prefersReducedMotion)}
          className="border border-[#ABB2BF]/40 bg-[#282C33] hover:border-[#C778DD] transition-colors p-5 sm:p-6"
        >
          <div className="flex items-center gap-2.5 text-[#98C379] text-xs font-semibold uppercase tracking-wider mb-3 pb-2 border-b border-[#ABB2BF]/20">
            <HiOutlineBadgeCheck className="w-4 h-4" />
            <span>Certifications</span>
          </div>

          <div className="space-y-3">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="p-3.5 border border-[#ABB2BF]/25 bg-[#1E1F29]/70 hover:border-[#C778DD]/60 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="text-xs sm:text-sm font-bold text-white">
                    {cert.name}
                  </span>
                  <span className="text-[11px] text-[#98C379]">
                    {cert.issuer} • {cert.date}
                  </span>
                </div>
                <p className="text-xs text-[#ABB2BF] leading-relaxed">
                  {cert.description}
                </p>
              </div>
            ))}
          </div>
        </Motion.div>
      </div>
    </section>
  );
};
