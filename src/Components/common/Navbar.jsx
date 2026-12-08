import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '../../data/personalInfo';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { useMotion } from '../../hooks/useMotion';
import { MOTION_CONFIG } from '../../config/motion';
import { Magnetic } from '../motion/Magnetic';
import { ResumeButton } from './ResumeButton';

export const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    scrollDirection,
    isScrolled,
    activeSection,
    scrollTo,
    prefersReducedMotion,
  } = useMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'home', isRoute: true, path: '/' },
    { id: 'about-me', label: 'about-me', isRoute: false, hash: '#about-me' },
    { id: 'skills', label: 'skills', isRoute: false, hash: '#skills' },
    { id: 'projects', label: 'projects', isRoute: true, path: '/projects' },
    { id: 'experience', label: 'experience', isRoute: false, hash: '#experience' },
    { id: 'contacts', label: 'contacts', isRoute: false, hash: '#contacts' },
  ];

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (item) => {
    setMobileMenuOpen(false);
    if (item.isRoute) {
      if (location.pathname === item.path) {
        scrollTo(0);
      } else {
        navigate(item.path);
        scrollTo(0);
      }
      return;
    }

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        scrollTo(item.id);
      }, 260);
    } else {
      scrollTo(item.id);
    }
  };

  const isActive = (item) => {
    if (location.pathname === '/projects') {
      return item.id === 'projects';
    }
    return activeSection === item.id;
  };

  const shouldHideNavbar =
    !mobileMenuOpen && isScrolled && scrollDirection === 'down' && !prefersReducedMotion;

  const overlayVariants = {
    closed: {
      opacity: 0,
      clipPath: prefersReducedMotion ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)',
      transition: { duration: 0.3, ease: MOTION_CONFIG.ease, when: 'afterChildren' },
    },
    open: {
      opacity: 1,
      clipPath: 'inset(0 0 0% 0)',
      transition: {
        duration: 0.42,
        ease: MOTION_CONFIG.ease,
        staggerChildren: 0.06,
        delayChildren: 0.1,
      },
    },
  };

  const menuItemVariants = {
    closed: { opacity: 0, y: 18 },
    open: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.35, ease: MOTION_CONFIG.ease },
    },
  };

  return (
    <>
      <Motion.header
        initial={false}
        animate={{ y: shouldHideNavbar ? '-100%' : '0%' }}
        transition={{ duration: 0.35, ease: MOTION_CONFIG.ease }}
        className={`sticky top-0 z-50 transition-colors duration-300 border-b ${
          isScrolled
            ? 'bg-[#282C33]/95 border-[#ABB2BF]/20 shadow-[0_8px_30px_rgba(0,0,0,0.28)]'
            : 'bg-[#282C33] border-[#ABB2BF]/10'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Logo / Name */}
          <Link
            to="/"
            onClick={() => scrollTo(0)}
            className="flex items-center gap-2.5 group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C778DD] flex-shrink-0"
          >
            <div className="w-5 h-5 border-2 border-[#C778DD] rotate-45 flex items-center justify-center group-hover:rotate-[225deg] transition-transform duration-500 shadow-[0_0_8px_rgba(199,120,221,0.4)]">
              <div className="w-1.5 h-1.5 bg-white" />
            </div>
            <span className="font-bold text-white text-base tracking-wide font-mono group-hover:text-[#C778DD] transition-colors">
              {personalInfo.shortName || 'Praveen'}
            </span>
          </Link>

          {/* Desktop Nav Items + Resume CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <nav aria-label="Main navigation" className="flex items-center gap-6 font-mono text-sm">
              {navItems.map((item) => {
                const active = isActive(item);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    aria-current={active ? 'page' : undefined}
                    className={`nav-link-underline relative py-1 transition-colors hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C778DD] whitespace-nowrap ${
                      active ? 'text-white font-semibold' : 'text-[#ABB2BF]'
                    }`}
                  >
                    <span className="text-[#C778DD]">#</span>
                    <span>{item.label}</span>
                    {active && (
                      <Motion.div
                        layoutId="navbarActiveIndicator"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#C778DD] shadow-[0_0_8px_rgba(199,120,221,0.8)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <ResumeButton variant="compact" label="Resume" />
          </div>

          {/* Mobile Hamburger Menu Toggle */}
          <Motion.button
            type="button"
            whileTap={{ scale: 0.88 }}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden relative z-[60] p-2 text-[#ABB2BF] hover:text-white cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#C778DD]"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <HiX className="w-6 h-6 text-[#C778DD]" />
            ) : (
              <HiMenu className="w-6 h-6" />
            )}
          </Motion.button>
        </div>
      </Motion.header>

      {/* Full-Screen Animated Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <Motion.div
            variants={overlayVariants}
            initial="closed"
            animate="open"
            exit="closed"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="lg:hidden fixed inset-0 z-40 bg-[#282C33]/98 backdrop-blur-xl pt-24 pb-8 px-6 font-mono flex flex-col justify-between overflow-y-auto"
          >
            <div className="space-y-6">
              <div className="text-xs text-[#C778DD]/80 pb-2 border-b border-[#ABB2BF]/15 flex items-center justify-between">
                <span>// menu.sh</span>
                <span className="text-[#ABB2BF]/60">esc to close</span>
              </div>

              <nav className="flex flex-col space-y-2">
                {navItems.map((item, idx) => {
                  const active = isActive(item);
                  return (
                    <Motion.button
                      key={item.id}
                      type="button"
                      variants={menuItemVariants}
                      whileTap={{ scale: 0.98, x: 4 }}
                      onClick={() => handleNavClick(item)}
                      className={`flex items-center justify-between w-full text-left py-3 px-3 border transition-colors ${
                        active
                          ? 'text-white border-[#C778DD] bg-[#C778DD]/15 font-semibold'
                          : 'text-[#ABB2BF] border-transparent hover:border-[#ABB2BF]/30 hover:text-white hover:bg-white/[0.03]'
                      }`}
                    >
                      <span className="text-xl flex items-center gap-1.5">
                        <span className="text-[#C778DD]">#</span>
                        <span>{item.label}</span>
                      </span>
                      <span className="text-xs text-[#ABB2BF]/50">0{idx + 1}</span>
                    </Motion.button>
                  );
                })}
              </nav>

              <Motion.div variants={menuItemVariants} className="pt-2">
                <ResumeButton variant="primary" label="Download Resume" className="w-full" />
              </Motion.div>
            </div>

            {/* Bottom Social Strip */}
            <Motion.div
              variants={menuItemVariants}
              className="pt-6 border-t border-[#ABB2BF]/20 flex items-center justify-between text-xs text-[#ABB2BF]"
            >
              <span className="text-[#ABB2BF]/70">// connect</span>
              <div className="flex items-center gap-4">
                <Magnetic strength={0.2}>
                  <a
                    href={personalInfo.contact.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="p-2 border border-[#ABB2BF]/30 text-[#ABB2BF] hover:text-[#C778DD] hover:border-[#C778DD] transition-colors"
                  >
                    <FaGithub className="w-5 h-5" />
                  </a>
                </Magnetic>
                <Magnetic strength={0.2}>
                  <a
                    href={personalInfo.contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="p-2 border border-[#ABB2BF]/30 text-[#ABB2BF] hover:text-[#C778DD] hover:border-[#C778DD] transition-colors"
                  >
                    <FaLinkedin className="w-5 h-5" />
                  </a>
                </Magnetic>
                <Magnetic strength={0.2}>
                  <a
                    href={`mailto:${personalInfo.contact.email}`}
                    aria-label="Email"
                    className="p-2 border border-[#ABB2BF]/30 text-[#ABB2BF] hover:text-[#C778DD] hover:border-[#C778DD] transition-colors"
                  >
                    <FaEnvelope className="w-5 h-5" />
                  </a>
                </Magnetic>
              </div>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
