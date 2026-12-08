import profilePic from '../assets/praveenimg.webp';

export const personalInfo = {
  name: "K P Praveen",
  shortName: "Praveen",
  title: "Front-End Developer",
  tagline: "Building high-performance, pixel-perfect web & mobile applications with modern React architecture.",
  greeting: "Hello, World! 👋 I'm",
  status: "Available for Full-time Roles & Contracts",
  profileImage: profilePic,
  yearsOfExperience: "2+",
  hero: {
    badge: "Open for Opportunities • Front-End Engineer",
    title: "Crafting scalable web & mobile interfaces that elevate user experiences.",
    subtitle: "Front-End Developer with 2+ years of battle-tested experience building high-traffic booking platforms, fintech solutions, and enterprise SaaS dashboards.",
    // COMMENTED OUT (Redux & Figma — uncomment to restore original text):
    // description: "Specialized in React.js, React Native, Redux Toolkit, and Tailwind CSS. Proven track record of boosting performance by 25–30% and delivering robust, production-grade applications from Figma to deployment."
    description: "Specialized in React.js, React Native, Tailwind CSS, and Express.js. Proven track record of boosting performance by 25–30% and delivering robust, production-grade applications from concept to deployment."
  },
  stats: [
    { label: "Years Experience", value: "2+" },
    { label: "Performance Boost", value: "30%" },
    { label: "Production Apps", value: "8+" },
    { label: "Code Quality", value: "100%" }
  ],
  about: {
    summary: "I am a passionate Front-End Developer with 2+ years of professional engineering experience across fintech, logistics, booking engines, and enterprise HRMS platforms.",
    highlights: [
      "Engineered high-converting booking engines and financial platforms used by thousands daily.",
      "Delivered 20–30% performance gains through code-splitting, memoization, and bundle optimization.",
      "Published production cross-platform apps on Google Play Store with 4.5+ star user ratings.",
      // COMMENTED OUT (Figma — uncomment to restore original highlight):
      // "Comfortable owning the entire front-end lifecycle: Figma translation, state architecture, API contracts, and CI/CD deployment."
      "Comfortable owning the entire front-end lifecycle: responsive UI implementation, state architecture, API contracts, and CI/CD deployment."
    ],
    location: "Salem, Tamil Nadu, India",
    openToRelocate: true,
    workPreferences: "Remote / Hybrid / On-site"
  },
  contact: {
    email: "praveen1510kp@gmail.com",
    phone: "+91 96885 53316",
    location: "Salem, Tamil Nadu, India - 636030",
    linkedin: "https://www.linkedin.com/in/kppraveen",
    github: "https://github.com/praveenkp1510"
  },
  resume: {
    // Served from public/resume/K_P_Praveen_Resume.pdf using Vite BASE_URL for GitHub Pages (/portfolio-15/) compatibility
    downloadUrl: `${import.meta.env.BASE_URL}resume/K_P_Praveen_Resume.pdf`,
    filename: "K_P_Praveen_Resume.pdf"
  }
};
