/**
 * Single Source of Truth for Portfolio Skills
 * ---------------------------------------------------------------------------
 * Comment out any object below to disable it everywhere (marquee, tiles,
 * category cards, and computed "N modules" counts).
 *
 * To re-enable Redux or Figma later, simply uncomment their entries below
 * and in src/Components/sections/Skills.jsx.
 */

export const CATEGORY_META = [
  {
    category: 'Frontend & Core',
    description: 'Building responsive, lightning-fast client-side web architectures.',
  },
  {
    category: 'Mobile & State Management',
    description: 'Developing cross-platform mobile apps and robust state pipelines.',
  },
  {
    category: 'Styling & UI Frameworks',
    description: 'Crafting visually captivating, accessible, and polished user interfaces.',
  },
  {
    category: 'Backend & Dev Tools',
    description: 'Integrating APIs, managing databases, and production workflows.',
  },
];

export const skills = [
  // Frontend & Core
  { name: 'React.js', level: 95, category: 'Frontend & Core', highlight: true, iconKey: 'react' },
  { name: 'JavaScript (ES6+)', level: 95, category: 'Frontend & Core', highlight: true, iconKey: 'javascript' },
  { name: 'Next.js', level: 82, category: 'Frontend & Core', highlight: false, iconKey: 'nextjs' },
  { name: 'HTML5 / Semantic Web', level: 95, category: 'Frontend & Core', highlight: false, iconKey: 'html' },
  { name: 'CSS3 / Modern Layouts', level: 92, category: 'Frontend & Core', highlight: false, iconKey: 'css' },
  { name: 'TypeScript Basics', level: 75, category: 'Frontend & Core', highlight: false, iconKey: 'typescript' },

  // Mobile & State Management
  { name: 'React Native', level: 90, category: 'Mobile & State Management', highlight: true, iconKey: 'react-native' },
  // COMMENTED OUT (keep in code, do not delete): { name: 'Redux / Redux Toolkit', level: 90, category: 'Mobile & State Management', highlight: true, iconKey: 'redux' },
  { name: 'Context API & Custom Hooks', level: 92, category: 'Mobile & State Management', highlight: false, iconKey: 'react' },
  { name: 'Mobile UI / Navigation', level: 88, category: 'Mobile & State Management', highlight: false, iconKey: 'mobile' },
  { name: 'Google Play Console', level: 80, category: 'Mobile & State Management', highlight: false, iconKey: 'play' },

  // Styling & UI Frameworks
  { name: 'Tailwind CSS', level: 95, category: 'Styling & UI Frameworks', highlight: true, iconKey: 'tailwind' },
  // COMMENTED OUT (keep in code, do not delete): { name: 'Figma (UI/UX Design)', level: 88, category: 'Styling & UI Frameworks', highlight: true, iconKey: 'figma' },
  { name: 'Express.js', level: 80, category: 'Styling & UI Frameworks', highlight: true, iconKey: 'express' },
  { name: 'Framer Motion', level: 85, category: 'Styling & UI Frameworks', highlight: false, iconKey: 'framer' },
  { name: 'Responsive & Mobile-First', level: 95, category: 'Styling & UI Frameworks', highlight: false, iconKey: 'responsive' },
  { name: 'Bootstrap / Ant Design', level: 82, category: 'Styling & UI Frameworks', highlight: false, iconKey: 'ui' },

  // Backend & Dev Tools
  { name: 'REST APIs Integration', level: 92, category: 'Backend & Dev Tools', highlight: true, iconKey: 'api' },
  { name: 'Git & GitHub Workflows', level: 90, category: 'Backend & Dev Tools', highlight: true, iconKey: 'git' },
  { name: 'Node.js & Express Basics', level: 75, category: 'Backend & Dev Tools', highlight: false, iconKey: 'nodejs' },
  { name: 'PostgreSQL & Firebase', level: 80, category: 'Backend & Dev Tools', highlight: false, iconKey: 'database' },
  { name: 'Postman & API Testing', level: 90, category: 'Backend & Dev Tools', highlight: false, iconKey: 'postman' },
  { name: 'Vite / Webpack Tools', level: 88, category: 'Backend & Dev Tools', highlight: false, iconKey: 'vite' },
];

/** Dynamically grouped from the single active skills array above */
export const skillCategories = CATEGORY_META.map((meta) => ({
  ...meta,
  skills: skills.filter((item) => item.category === meta.category),
})).filter((group) => group.skills.length > 0);

export const coreCompetencies = [
  'Component-Driven Architecture',
  'Performance Profiling & Bundle Optimization',
  // COMMENTED OUT (Figma — uncomment to re-enable): 'Figma to Pixel-Perfect Code',
  // COMMENTED OUT (Redux — uncomment to re-enable): 'State Management (Redux Toolkit)',
  'Context API & Modular State Design',
  'Cross-Browser & Device Compatibility',
  'Agile / Scrum Collaboration',
];
