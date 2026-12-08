import React, { memo } from 'react';
import { motion as Motion } from 'framer-motion';
import { Projects as ProjectsSection } from '../Components/sections/Projects';
import { routeTransitionVariants } from '../config/motion';
import { useMotion } from '../hooks/useMotion';

const Projects = memo(() => {
  const { prefersReducedMotion } = useMotion();

  return (
    <Motion.div
      custom={prefersReducedMotion}
      variants={routeTransitionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen pt-10 sm:pt-14 pb-12"
    >
      <ProjectsSection />
    </Motion.div>
  );
});

Projects.displayName = 'Projects';

export default Projects;
