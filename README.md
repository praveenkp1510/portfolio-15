# K P Praveen — Front-End Developer Portfolio

Animated developer portfolio built with React, Vite, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, Lenis smooth scrolling, and a scroll-reactive Canvas 2D Solar System background — preserving a One Dark retro-terminal visual identity (`#282C33` / `#C778DD` / `#ABB2BF` / `Fira Code`).

## Setup & Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure EmailJS environment variables** (optional for live contact form delivery)
   Copy `.env.example` to `.env` and fill in your credentials:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

3. **Start the dev server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/portfolio-15/`.

## Production Build & GitHub Pages Deployment

`vite.config.js` sets `base: '/portfolio-15/'` so all assets and the resume PDF resolve under the GitHub Pages subpath.

1. **Build locally**
   ```bash
   npm run build
   ```
2. **Preview production bundle**
   ```bash
   npm run preview
   ```
   Open `http://localhost:4173/portfolio-15/`.
3. **Deploy to GitHub Pages** (`predeploy` runs `npm run build`, then `gh-pages -d dist` publishes to `gh-pages`)
   ```bash
   npm run deploy
   ```

## Resume PDF & DOCX (`npm run build:resume`)

- **Published PDF path:** [public/resume/K_P_Praveen_Resume.pdf](public/resume/K_P_Praveen_Resume.pdf) (copied to `dist/resume/K_P_Praveen_Resume.pdf` on build and referenced via `${import.meta.env.BASE_URL}resume/K_P_Praveen_Resume.pdf` in [src/data/personalInfo.js](src/data/personalInfo.js)).
- **Editable source & archive outputs:**
  - [resume/resume.json](resume/resume.json) — single JSON source of truth for all resume content
  - [resume/K_P_Praveen_Resume.pdf](resume/K_P_Praveen_Resume.pdf) — generated ATS-safe PDF
  - [resume/K_P_Praveen_Resume.docx](resume/K_P_Praveen_Resume.docx) — generated ATS-safe Word document
- **Rebuild & verify ATS text extraction:**
  ```bash
  npm run build:resume
  ```
  Runs [scripts/build-resume.mjs](scripts/build-resume.mjs), generates both PDF (via headless Chrome + `pdf-lib` metadata) and `.docx`, and verifies reading order and headings using `pdfjs-dist`.

## Customizing Colors, Text, Skills & Animation Speed

- **Animation speed, easing, preloader, cursor, Lenis & Solar System config:** edit `MOTION_CONFIG`, `SOLAR_CONFIG`, and `THEME_COLORS` in [src/config/motion.js](src/config/motion.js) (`speedScale` scales all durations and staggers globally).
- **Theme colors & utility classes:** edit `:root` variables in [src/styles/globals.css](src/styles/globals.css).
- **Portfolio content & copy:** edit [src/data/personalInfo.js](src/data/personalInfo.js), [src/data/skills.js](src/data/skills.js), [src/data/projects.js](src/data/projects.js), and [src/data/experiences.js](src/data/experiences.js).
- **Re-enabling commented-out Redux, Figma, or Skills sections:**
  1. In [src/data/skills.js](src/data/skills.js), uncomment the `Redux / Redux Toolkit` and `Figma (UI/UX Design)` entries (and `coreCompetencies` lines).
  2. Also uncomment the saved `Redux` / `Figma` entries in [src/data/projects.js](src/data/projects.js), [src/data/experiences.js](src/data/experiences.js), [src/data/personalInfo.js](src/data/personalInfo.js), and [src/Components/sections/Marquee.jsx](src/Components/sections/Marquee.jsx) if desired.
  3. In [src/Components/sections/Skills.jsx](src/Components/sections/Skills.jsx), uncomment `FaFigma` / `SiRedux` in `SKILL_ICON_MAP`, and uncomment **Section 1 (Skills Tile Grid)** and/or **Section 2 (Category Proficiency Matrix)**. Category `"N modules"` counts compute automatically from active items in `src/data/skills.js`.

## Project Structure

```text
├── public/resume/K_P_Praveen_Resume.pdf   # Served statically under /portfolio-15/resume/
├── resume/
│   ├── resume.json                        # Single editable resume content source
│   ├── K_P_Praveen_Resume.pdf             # ATS PDF output copy
│   └── K_P_Praveen_Resume.docx            # ATS Word output
├── scripts/
│   └── build-resume.mjs                   # Generates PDF + DOCX & verifies ATS text extraction
└── src/
    ├── Components/
    │   ├── common/
    │   │   ├── BackgroundEffects.jsx      # Scroll progress bar, GPU cursor aura, back-to-top
    │   │   ├── CustomCursor.jsx           # Desktop dot + spring ring ("View" pill on project cards)
    │   │   ├── Footer.jsx                 # Magnetic media links + animated display signature
    │   │   ├── Navbar.jsx                 # Auto-hide on scroll down, ResumeButton, full-screen mobile menu
    │   │   ├── Preloader.jsx              # <2s KPP SVG emblem draw + counter + curtain reveal
    │   │   ├── ResumeButton.jsx           # Bulletproof <a> download + HEAD/blob fallback + error toast
    │   │   ├── SocialBar.jsx              # Fixed desktop social rail with magnetic hover
    │   │   └── SolarBackground.jsx        # Scroll-reactive Canvas 2D solar system (opacity: 0.3)
    │   ├── motion/
    │   │   ├── CountUp.jsx                # Viewport-triggered stat count-up
    │   │   ├── Magnetic.jsx               # Pointer-fine magnetic pull wrapper
    │   │   ├── ParallaxLayer.jsx          # Scroll-linked Y-parallax transform
    │   │   ├── Reveal.jsx                 # Reusable fade/slide/clip reveal primitive
    │   │   ├── SectionHeader.jsx          # Clip-path #title + drawing accent rule
    │   │   ├── SplitText.jsx              # Masked word/character reveal
    │   │   └── TiltCard.jsx               # Lightweight 3D perspective tilt
    │   └── sections/
    │       ├── About.jsx                  # Word-by-word reveal, CountUp stats, SVG avatar, ResumeButton
    │       ├── Contact.jsx                # Magnetic modal trigger, ResumeButton, floating-label form
    │       ├── Experience.jsx             # GSAP scroll-drawn vertical spine + alternating cards
    │       ├── Hero.jsx                   # Split-text reveal, rotating stack, ResumeButton, magnetic CTAs
    │       ├── Projects.jsx               # Filter tabs, 3D tilt cards, animated gradient border, WebP zoom
    │       └── Skills.jsx                 # Pausable infinite marquee from skills.js (grid/matrix commented)
    ├── config/motion.js                   # MOTION_CONFIG, SOLAR_CONFIG & THEME_COLORS
    ├── context/MotionContext.jsx          # Lenis + GSAP ScrollTrigger sync, activeSection & preloader state
    ├── context/motionStore.js             # MotionContext store
    ├── hooks/useMotion.js                 # Hook accessor for MotionContext
    ├── data/                              # personalInfo, projects, skills, experiences
    ├── pages/
    │   ├── Home.jsx                       # Hero -> About -> Skills -> Projects (preview) -> Experience -> Contact
    │   └── Projects.jsx                   # Full filterable /projects route
    ├── styles/globals.css                 # Theme vars, retro-btn, ripples, gradient border, reduced-motion
    └── utils/                             # animations.js, emailjs.js
```

## Animations Per Section

- **Global**: `<2s` preloader curtain reveal, Lenis smooth scroll synced with GSAP `ScrollTrigger`, 30%-opacity scroll-reactive Canvas 2D Solar System (`SolarBackground`), top scroll-progress bar, desktop dot+ring custom cursor (`View` pill on project cards), route transitions (`AnimatePresence`), and full `prefers-reduced-motion` fallbacks.
- **Navbar**: Hides on scroll down, shows on scroll up, hover underline sweep, spring `layoutId` active section indicator, compact Resume button on desktop, and full-screen staggered mobile overlay.
- **Hero**: Masked split-text entrance synced to preloader exit, rotating focus tech chip (`React.js`, `React Native`, `Tailwind CSS`, `Express.js`), soft floating accent glow blobs, parallax portrait frame, and magnetic CTA + Resume buttons.
- **About**: Staggered word-by-word reveal on view, viewport-triggered `CountUp` stats (`2+`, `30%`, `8+`, `100%`), floating code particles, and Resume button.
- **Skills**: Infinite CSS-GPU marquee driven by active entries in `skills.js`, pausing on hover (with the tile grid & proficiency matrix preserved in comments for instant re-enabling).
- **Projects**: Staggered entrance, 3D tilt, animated `#C778DD/#61AFEF/#98C379` gradient border on hover, lazy-loaded WebP grayscale-to-color zoom, and spring-animated category filter tabs on `/projects`.
- **Experience**: GSAP ScrollTrigger scrub-drawn vertical spine, alternating left/right card entrances, and staggered Education/Certifications cards.
- **Contact & Footer**: Magnetic message trigger, Resume button, floating-label modal inputs with focus underline draw, animated SVG checkmark on submit, and animated display name signature in the footer.
