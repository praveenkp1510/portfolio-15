import React, { memo } from 'react';
import { motion as Motion } from 'framer-motion';
import { Hero } from '../Components/sections/Hero';
import { Skills } from '../Components/sections/Skills';
import { About } from '../Components/sections/About';
import { Projects } from '../Components/sections/Projects';
import { Experience } from '../Components/sections/Experience';
import { Contact } from '../Components/sections/Contact';
import { routeTransitionVariants } from '../config/motion';
import { useMotion } from '../hooks/useMotion';

const Home = memo(() => {
  const { prefersReducedMotion } = useMotion();

  return (
    <Motion.div
      custom={prefersReducedMotion}
      variants={routeTransitionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <Hero />
      <About />
      <Skills />
      <Projects previewMode />
      <Experience />
      <Contact />
    </Motion.div>
  );
});

Home.displayName = 'Home';

export default Home;
