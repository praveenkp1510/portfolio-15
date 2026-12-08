import React from 'react';
import { motion as Motion } from 'framer-motion';
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaDatabase,
  FaMobileAlt,
  FaGooglePlay,
  FaLaptopCode,
  FaServer,
  // COMMENTED OUT (Figma — uncomment to re-enable): FaFigma,
} from 'react-icons/fa';
import {
  SiJavascript,
  SiTailwindcss,
  SiNextdotjs,
  SiTypescript,
  SiExpress,
  SiFramer,
  SiBootstrap,
  SiPostman,
  SiVite,
  // COMMENTED OUT (Redux — uncomment to re-enable): SiRedux,
} from 'react-icons/si';
import { skills } from '../../data/skills';
// COMMENTED OUT (uncomment when re-enabling Tile Grid / Proficiency Matrix):
// import { skillCategories } from '../../data/skills';
// import { MOTION_CONFIG, getTransition } from '../../config/motion';
// import { TiltCard } from '../motion/TiltCard';
// import { CountUp } from '../motion/CountUp';
import { useMotion } from '../../hooks/useMotion';
import { SectionHeader } from '../motion/SectionHeader';

const SKILL_ICON_MAP = {
  react: { icon: FaReact, color: 'text-[#61DAFB]' },
  'react-native': { icon: FaReact, color: 'text-[#61DAFB]' },
  javascript: { icon: SiJavascript, color: 'text-[#F7DF1E]' },
  nextjs: { icon: SiNextdotjs, color: 'text-white' },
  html: { icon: FaHtml5, color: 'text-[#E44D26]' },
  css: { icon: FaCss3Alt, color: 'text-[#264DE4]' },
  typescript: { icon: SiTypescript, color: 'text-[#3178C6]' },
  mobile: { icon: FaMobileAlt, color: 'text-[#61AFEF]' },
  play: { icon: FaGooglePlay, color: 'text-[#98C379]' },
  tailwind: { icon: SiTailwindcss, color: 'text-[#38BDF8]' },
  express: { icon: SiExpress, color: 'text-white' },
  framer: { icon: SiFramer, color: 'text-[#C778DD]' },
  responsive: { icon: FaLaptopCode, color: 'text-[#61AFEF]' },
  ui: { icon: SiBootstrap, color: 'text-[#7952B3]' },
  api: { icon: FaServer, color: 'text-[#98C379]' },
  git: { icon: FaGitAlt, color: 'text-[#F05032]' },
  nodejs: { icon: FaNodeJs, color: 'text-[#68A063]' },
  database: { icon: FaDatabase, color: 'text-[#61AFEF]' },
  postman: { icon: SiPostman, color: 'text-[#FF6C37]' },
  vite: { icon: SiVite, color: 'text-[#C778DD]' },
  // COMMENTED OUT (Redux — uncomment to re-enable): redux: { icon: SiRedux, color: 'text-[#764ABC]' },
  // COMMENTED OUT (Figma — uncomment to re-enable): figma: { icon: FaFigma, color: 'text-[#F24E1E]' },
};

/*
// COMMENTED OUT (Pasted-image Skills Tile Grid — uncomment along with JSX below to re-enable):
const featuredSkillTiles = skills.filter(
  (item, idx, arr) =>
    item.iconKey &&
    arr.findIndex((other) => other.name === item.name) === idx
).slice(0, 12);
*/

export const Skills = () => {
  const { prefersReducedMotion } = useMotion();

  return (
    <section
      id="skills"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto font-mono relative overflow-x-clip"
    >
      {/* Background Dotted Matrix Decoration */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute top-12 left-0 w-20 sm:w-24 h-24 sm:h-28 dotted-matrix -z-10 pointer-events-none"
      />

      {/* Section Header */}
      <SectionHeader title="skills" subtitle="// stack & proficiency" />

      {/* Infinite Pausable Marquee Strip derived from single active skills array */}
      <Motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="border border-[#ABB2BF]/30 bg-[#1E1F29]/90 overflow-hidden relative"
      >
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-r from-[#282C33] to-transparent z-10 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute right-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-l from-[#282C33] to-transparent z-10 pointer-events-none"
        />

        <div
          className={`flex w-max items-center gap-3 py-3.5 px-2 ${
            prefersReducedMotion
              ? 'flex-wrap w-full justify-center'
              : 'animate-marquee-track hover:[animation-play-state:paused]'
          }`}
        >
          {(prefersReducedMotion ? skills : [...skills, ...skills]).map((skill, idx) => {
            const meta = SKILL_ICON_MAP[skill.iconKey] || SKILL_ICON_MAP.react;
            const Icon = meta.icon;
            return (
              <div
                key={`${skill.name}-${idx}`}
                className="flex items-center gap-2 px-3.5 py-1.5 border border-[#ABB2BF]/25 bg-[#282C33] hover:border-[#C778DD] transition-colors group select-none"
              >
                <Icon
                  className={`w-4 h-4 ${meta.color} group-hover:rotate-12 transition-transform duration-300`}
                />
                <span className="text-xs text-[#ABB2BF] group-hover:text-white transition-colors">
                  #{skill.name}
                </span>
              </div>
            );
          })}
        </div>
      </Motion.div>

      {/*
        ====================================================================
        COMMENTED OUT SECTION 1: Skills Tile Grid (pasted screenshot section)
        Uncomment featuredSkillTiles above and this block to restore tile grid.
        ====================================================================
      <Motion.div
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: prefersReducedMotion ? 0 : MOTION_CONFIG.stagger.word },
          },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={MOTION_CONFIG.viewport}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 mt-8 mb-10 sm:mb-12"
      >
        {featuredSkillTiles.map((skill) => {
          const meta = SKILL_ICON_MAP[skill.iconKey] || SKILL_ICON_MAP.react;
          const Icon = meta.icon;
          return (
            <Motion.div
              key={skill.name}
              variants={{
                hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: getTransition(0.45, 0, prefersReducedMotion),
                },
              }}
            >
              <TiltCard maxTilt={5} className="h-full">
                <Motion.div
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { y: -4, boxShadow: '0 0 18px rgba(199, 120, 221, 0.24)' }
                  }
                  whileTap={{ scale: 0.96 }}
                  className="relative h-full flex flex-col items-center justify-center p-3.5 sm:p-5 border border-[#ABB2BF]/40 bg-[#282C33]/90 hover:border-[#C778DD] transition-colors duration-300 group overflow-hidden select-none text-center"
                >
                  <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-[#C778DD] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center mb-2 sm:mb-3">
                    <Icon className={`w-7 h-7 sm:w-8 sm:h-8 ${meta.color} group-hover:scale-120 group-hover:-rotate-6 transition-transform duration-300`} />
                  </div>
                  <span className="text-[11px] sm:text-xs font-mono text-[#ABB2BF] group-hover:text-white transition-colors tracking-wide leading-tight">
                    {skill.name}
                  </span>
                </Motion.div>
              </TiltCard>
            </Motion.div>
          );
        })}
      </Motion.div>
      */}

      {/*
        ====================================================================
        COMMENTED OUT SECTION 2: Category Proficiency Matrix ("N modules")
        Uncomment skillCategories / TiltCard / CountUp imports and this block to restore.
        Note: "{group.skills.length} modules" computes dynamically from active items in skills.js.
        ====================================================================
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mt-10">
        {skillCategories.map((group, groupIndex) => (
          <Motion.div
            key={group.category}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={MOTION_CONFIG.viewport}
            transition={getTransition(MOTION_CONFIG.durations.base, groupIndex * 0.08, prefersReducedMotion)}
          >
            <TiltCard maxTilt={3.5} className="h-full">
              <div className="h-full border border-[#ABB2BF]/35 bg-[#282C33]/90 hover:border-[#C778DD] hover:shadow-[0_0_20px_rgba(199,120,221,0.18)] transition-all duration-300 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#ABB2BF]/20">
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    <span className="text-[#C778DD]">#</span> {group.category}
                  </h3>
                  <span className="text-[10px] text-[#ABB2BF]/80">
                    {group.skills.length} modules
                  </span>
                </div>

                <div className="space-y-3">
                  {group.skills.map((item, skillIdx) => (
                    <div key={item.name} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className={item.highlight ? 'text-white font-medium' : 'text-[#ABB2BF]'}>
                          {item.name}
                        </span>
                        <CountUp value={`${item.level}%`} durationMs={850} className="text-[#C778DD] tabular-nums" />
                      </div>
                      <div
                        role="progressbar"
                        aria-label={`${item.name} proficiency`}
                        aria-valuenow={item.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="w-full h-1.5 bg-[#1E1F29] border border-[#ABB2BF]/20 overflow-hidden"
                      >
                        <Motion.div
                          initial={{ scaleX: prefersReducedMotion ? item.level / 100 : 0 }}
                          whileInView={{ scaleX: item.level / 100 }}
                          viewport={MOTION_CONFIG.viewport}
                          transition={getTransition(0.75, skillIdx * 0.055, prefersReducedMotion)}
                          className={`h-full origin-left will-change-transform ${
                            item.highlight ? 'bg-gradient-to-r from-[#C778DD] to-[#61AFEF]' : 'bg-[#C778DD]/80'
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard>
          </Motion.div>
        ))}
      </div>
      */}
    </section>
  );
};
