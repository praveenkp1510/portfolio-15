import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { projects } from '../../data/projects';
import { FaGooglePlay, FaExternalLinkAlt } from 'react-icons/fa';
import { MOTION_CONFIG, getTransition } from '../../config/motion';
import { useMotion } from '../../hooks/useMotion';
import { SectionHeader } from '../motion/SectionHeader';
import { TiltCard } from '../motion/TiltCard';
import { Magnetic } from '../motion/Magnetic';

export const Projects = ({ previewMode = false }) => {
  const { prefersReducedMotion, scrollTo } = useMotion();
  const [filter, setFilter] = useState('all');

  const sourceProjects = previewMode
    ? projects.filter((p) => p.featured).slice(0, 6)
    : projects;

  const filtered =
    previewMode || filter === 'all'
      ? sourceProjects
      : sourceProjects.filter((p) => p.category === filter);

  const filterTabs = [
    { id: 'all', label: '#all' },
    { id: 'web', label: '#web-apps' },
    { id: 'mobile', label: '#mobile-apps' },
    { id: 'enterprise', label: '#enterprise' },
  ];

  const rightHeaderLink = previewMode ? (
    <Link
      to="/projects"
      onClick={() => scrollTo(0)}
      className="nav-link-underline text-xs sm:text-sm text-[#ABB2BF] hover:text-[#C778DD] transition-colors whitespace-nowrap flex items-center gap-1.5 group focus-visible:outline-2 focus-visible:outline-[#C778DD]"
    >
      <span>View all</span>
      <span className="text-[#C778DD] group-hover:translate-x-1 transition-transform">
        ~~&gt;
      </span>
    </Link>
  ) : null;

  return (
    <section
      id="projects"
      className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto font-mono relative overflow-x-clip"
    >
      {/* Background Dotted Matrix */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute top-10 right-4 w-20 sm:w-24 h-28 sm:h-32 dotted-matrix -z-10 pointer-events-none"
      />

      {/* Section Header */}
      <SectionHeader
        title="projects"
        subtitle={previewMode ? undefined : '// curated production apps'}
        rightAction={rightHeaderLink}
        maxLineWidthClass="max-w-[120px] sm:max-w-xs"
        className="mb-6 sm:mb-8"
      />

      {/* Filter Tabs on full /projects view */}
      {!previewMode && (
        <div className="flex items-center gap-2 sm:gap-3 mb-8 sm:mb-10 text-xs overflow-x-auto pb-2 scrollbar-none">
          {filterTabs.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <Motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`relative px-3 sm:px-3.5 py-2 transition-all cursor-pointer select-none font-medium whitespace-nowrap flex-shrink-0 focus-visible:outline-2 focus-visible:outline-[#C778DD] ${
                  isActive
                    ? 'text-white border border-[#C778DD] bg-[#C778DD]/15 shadow-[0_0_12px_rgba(199,120,221,0.25)]'
                    : 'text-[#ABB2BF] hover:text-white border border-[#ABB2BF]/30 hover:border-[#ABB2BF]/60 bg-transparent'
                }`}
              >
                <span>{tab.label}</span>
                {isActive && (
                  <Motion.span
                    layoutId="activeFilterIndicator"
                    className="absolute -bottom-1 left-2 right-2 h-0.5 bg-[#C778DD]"
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  />
                )}
              </Motion.button>
            );
          })}
        </div>
      )}

      {/* Projects Grid with staggered entrance, 3D tilt & animated gradient border */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, index) => (
            <Motion.div
              key={project.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.94, y: 24 }
              }
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.94, y: 16 }
              }
              viewport={MOTION_CONFIG.viewport}
              transition={getTransition(
                0.5,
                Math.min(index, 5) * MOTION_CONFIG.stagger.item,
                prefersReducedMotion
              )}
              className="h-full"
            >
              <TiltCard maxTilt={4.5} cursorLabel="view" className="h-full">
                <article className="gradient-border-card h-full border border-[#ABB2BF]/40 bg-[#282C33] flex flex-col justify-between transition-colors duration-300 group shadow-md hover:shadow-[0_12px_32px_rgba(199,120,221,0.18)]">
                  {/* Top Project Screenshot Banner */}
                  <div>
                    <div className="relative h-44 sm:h-48 w-full bg-[#1E1F29] border-b border-[#ABB2BF]/40 overflow-hidden flex items-center justify-center">
                      {project.imageUrl ? (
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-[#1E1F29] relative dotted-matrix select-none p-4 text-center">
                          <span className="font-mono text-3xl text-[#C778DD]/70 mb-1 group-hover:scale-110 transition-transform duration-300">
                            &lt;/&gt;
                          </span>
                          <span className="text-[11px] font-mono text-[#ABB2BF]/70 tracking-wider">
                            #no-preview
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#282C33]/45 via-transparent to-transparent pointer-events-none" />

                      {/* Category tag */}
                      <span className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-[#282C33]/95 border border-[#ABB2BF]/40 text-[10px] text-[#C778DD] uppercase tracking-wider z-10">
                        {project.category}
                      </span>
                    </div>

                    {/* Tech Stack Bar */}
                    <div className="p-2 sm:p-2.5 border-b border-[#ABB2BF]/40 text-[10px] sm:text-[11px] text-[#ABB2BF] truncate font-mono bg-[#282C33]/80 group-hover:text-white transition-colors">
                      {project.technologies.map((t) => `#${t.name}`).join(' ')}
                    </div>
                  </div>

                  {/* Content Body */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#C778DD] transition-colors mb-2">
                        {project.title}
                      </h3>
                      <p className="text-xs text-[#ABB2BF] leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                      {project.metrics && (
                        <p className="mt-2.5 text-[11px] text-[#98C379]/90 truncate">
                          // {project.metrics}
                        </p>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2">
                      {project.liveLink && project.liveLink !== '#' && (
                        <Magnetic strength={0.18}>
                          <Motion.a
                            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                            whileTap={{ scale: 0.95 }}
                            href={project.liveLink}
                            target="_blank"
                            rel="noreferrer"
                            className="retro-btn retro-ripple text-xs px-3 py-2 inline-flex items-center gap-1.5 group/btn focus-visible:outline-2 focus-visible:outline-[#C778DD]"
                          >
                            <span>Live</span>
                            <FaExternalLinkAlt className="w-2.5 h-2.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                          </Motion.a>
                        </Magnetic>
                      )}

                      {project.appStoreLink && (
                        <Magnetic strength={0.18}>
                          <Motion.a
                            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                            whileTap={{ scale: 0.95 }}
                            href={project.appStoreLink}
                            target="_blank"
                            rel="noreferrer"
                            className="retro-btn-gray retro-ripple text-xs px-3 py-2 flex items-center gap-1.5 group/btn focus-visible:outline-2 focus-visible:outline-[#C778DD]"
                          >
                            <FaGooglePlay className="w-3 h-3 text-[#98C379] group-hover/btn:scale-110 transition-transform" />
                            <span>Play Store</span>
                          </Motion.a>
                        </Magnetic>
                      )}
                    </div>
                  </div>
                </article>
              </TiltCard>
            </Motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
};
