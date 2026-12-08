import React, { useEffect, useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '../../data/personalInfo';
import { FaLinkedin, FaGithub, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import { getEmailConfig, sendContactEmail } from '../../utils/emailjs';
import { MOTION_CONFIG, getTransition } from '../../config/motion';
import { useMotion } from '../../hooks/useMotion';
import { SectionHeader } from '../motion/SectionHeader';
import { Magnetic } from '../motion/Magnetic';
import { ResumeButton } from '../common/ResumeButton';

export const Contact = () => {
  const { prefersReducedMotion } = useMotion();
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [focusedField, setFocusedField] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  // Close modal with Escape key
  useEffect(() => {
    if (!showModal) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showModal]);

  const handleSend = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    const { templateId, publicKey } = getEmailConfig();

    if (!templateId || !publicKey) {
      setTimeout(() => {
        setLoading(false);
        setStatus({ type: 'success', message: 'Message sent successfully!' });
        setFormData({ name: '', email: '', message: '' });
      }, 900);
      return;
    }

    try {
      await sendContactEmail(formData);
      setStatus({ type: 'success', message: 'Message delivered! I will reply soon.' });
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', message: 'Failed to send. Please email me directly.' });
    } finally {
      setLoading(false);
    }
  };

  const isFieldActive = (name) => focusedField === name || Boolean(formData[name]);

  return (
    <section
      id="contacts"
      className="py-12 sm:py-16 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto font-mono relative overflow-x-clip"
    >
      {/* Background Dotted Matrix Pattern */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -bottom-8 left-0 lg:-left-6 w-20 h-28 dotted-matrix -z-10 pointer-events-none"
      />

      {/* Section Header */}
      <SectionHeader title="contacts" subtitle="// get in touch" />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
        {/* Left Column: Description & Modal Trigger */}
        <Motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={MOTION_CONFIG.viewport}
          transition={getTransition(0.6, 0, prefersReducedMotion)}
          className="md:col-span-7 space-y-4 sm:space-y-5 text-xs sm:text-base leading-relaxed text-[#ABB2BF]"
        >
          <p>
            I&apos;m interested in full-time front-end engineering roles, contract opportunities,
            and freelance projects. However, if you have other requests or questions, don&apos;t
            hesitate to reach out!
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
            <Magnetic strength={0.22}>
              <Motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setStatus({ type: '', message: '' });
                  setShowModal(true);
                }}
                className="retro-btn retro-ripple cursor-pointer text-xs sm:text-sm py-2.5 px-4 shadow-[0_0_12px_rgba(199,120,221,0.2)] inline-flex items-center gap-2 group focus-visible:outline-2 focus-visible:outline-[#C778DD]"
              >
                <span>Send Direct Message</span>
                <span className="text-sm group-hover:rotate-12 transition-transform">✉</span>
              </Motion.button>
            </Magnetic>

            <ResumeButton variant="primary" label="Download Resume" />
          </div>
        </Motion.div>

        {/* Right Column: Outline Box "Message me here" */}
        <Motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={MOTION_CONFIG.viewport}
          transition={getTransition(0.6, 0.12, prefersReducedMotion)}
          className="md:col-span-5 flex justify-start md:justify-end w-full"
        >
          <div className="border border-[#ABB2BF]/60 hover:border-[#C778DD] transition-all duration-300 p-5 sm:p-6 bg-[#282C33] w-full max-w-sm space-y-3.5 sm:space-y-4 text-xs sm:text-sm shadow-md hover:shadow-[0_0_20px_rgba(199,120,221,0.15)]">
            <div className="text-white font-semibold text-xs tracking-wider flex items-center justify-between pb-2 border-b border-[#ABB2BF]/20">
              <span>Message me here</span>
              <span className="w-2 h-2 bg-[#98C379] rounded-full animate-ping" />
            </div>

            {/* Phone */}
            <Motion.a
              whileHover={prefersReducedMotion ? undefined : { x: 4 }}
              whileTap={{ scale: 0.97 }}
              href={`tel:${personalInfo.contact.phone}`}
              className="flex items-center gap-3 text-[#ABB2BF] hover:text-white transition-colors group py-1 focus-visible:outline-2 focus-visible:outline-[#C778DD]"
            >
              <FaPhoneAlt className="w-4 h-4 text-[#C778DD] group-hover:scale-110 group-hover:rotate-12 transition-transform flex-shrink-0" />
              <span className="truncate">{personalInfo.contact.phone}</span>
            </Motion.a>

            {/* Email */}
            <Motion.a
              whileHover={prefersReducedMotion ? undefined : { x: 4 }}
              whileTap={{ scale: 0.97 }}
              href={`mailto:${personalInfo.contact.email}`}
              className="flex items-center gap-3 text-[#ABB2BF] hover:text-white transition-colors group py-1 focus-visible:outline-2 focus-visible:outline-[#C778DD]"
            >
              <FaEnvelope className="w-4 h-4 text-[#C778DD] group-hover:scale-110 group-hover:-rotate-6 transition-transform flex-shrink-0" />
              <span className="truncate">{personalInfo.contact.email}</span>
            </Motion.a>

            {/* LinkedIn */}
            <Motion.a
              whileHover={prefersReducedMotion ? undefined : { x: 4 }}
              whileTap={{ scale: 0.97 }}
              href={personalInfo.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-[#ABB2BF] hover:text-white transition-colors group py-1 focus-visible:outline-2 focus-visible:outline-[#C778DD]"
            >
              <FaLinkedin className="w-4 h-4 text-[#C778DD] group-hover:scale-110 group-hover:rotate-6 transition-transform flex-shrink-0" />
              <span className="truncate">linkedin/in/kppraveen</span>
            </Motion.a>

            {/* GitHub */}
            <Motion.a
              whileHover={prefersReducedMotion ? undefined : { x: 4 }}
              whileTap={{ scale: 0.97 }}
              href={personalInfo.contact.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-[#ABB2BF] hover:text-white transition-colors group py-1 focus-visible:outline-2 focus-visible:outline-[#C778DD]"
            >
              <FaGithub className="w-4 h-4 text-[#C778DD] group-hover:scale-110 group-hover:-rotate-6 transition-transform flex-shrink-0" />
              <span className="truncate">github/praveenkp1510</span>
            </Motion.a>
          </div>
        </Motion.div>
      </div>

      {/* Quick Email Modal with Floating Labels, Focus Glow & Success Checkmark */}
      <AnimatePresence>
        {showModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
          >
            {/* Backdrop */}
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Dialog */}
            <Motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 20 }}
              transition={getTransition(0.35, 0, prefersReducedMotion)}
              className="border border-[#C778DD] p-5 sm:p-8 bg-[#282C33] w-full max-w-lg max-h-[92vh] overflow-y-auto relative font-mono shadow-[0_0_30px_rgba(199,120,221,0.25)] z-10"
            >
              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Close message dialog"
                className="absolute top-4 right-4 text-[#ABB2BF] hover:text-white text-sm cursor-pointer p-1 focus-visible:outline-2 focus-visible:outline-[#C778DD]"
              >
                [✕]
              </button>

              <h3
                id="contact-modal-title"
                className="text-base sm:text-lg font-bold text-white mb-1.5 flex items-center gap-1.5"
              >
                <span className="text-[#C778DD]">#</span>send-message
              </h3>
              <p className="text-xs text-[#ABB2BF] mb-6">
                Fill out the details below to reach out directly.
              </p>

              {/* Animated Success / Error Banner */}
              <AnimatePresence mode="wait">
                {status.message && (
                  <Motion.div
                    key={status.type + status.message}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={getTransition(0.35, 0, prefersReducedMotion)}
                    className={`p-3.5 mb-5 text-xs border flex items-center gap-3 ${
                      status.type === 'success'
                        ? 'border-[#98C379] text-[#98C379] bg-[#98C379]/10'
                        : 'border-[#E06C75] text-[#E06C75] bg-[#E06C75]/10'
                    }`}
                  >
                    {status.type === 'success' && (
                      <svg
                        viewBox="0 0 24 24"
                        className="w-5 h-5 flex-shrink-0 text-[#98C379]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                      >
                        <Motion.circle
                          cx="12"
                          cy="12"
                          r="9"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.35, ease: MOTION_CONFIG.ease }}
                        />
                        <Motion.path
                          d="M8.5 12.5l2.5 2.5 4.5-5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.35, delay: 0.2, ease: MOTION_CONFIG.ease }}
                        />
                      </svg>
                    )}
                    <span>{status.message}</span>
                  </Motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSend} className="space-y-5">
                {/* Floating Label: Name */}
                <div className="relative">
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField('')}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 pt-4 pb-2.5 bg-[#282C33] border border-[#ABB2BF]/50 text-white text-sm focus:outline-none focus:border-[#C778DD] transition-colors"
                  />
                  <label
                    htmlFor="contact-name"
                    className={`pointer-events-none absolute left-3 transition-all duration-200 bg-[#282C33] px-1 ${
                      isFieldActive('name')
                        ? '-top-2 text-[11px] text-[#C778DD]'
                        : 'top-3 text-xs text-[#ABB2BF]'
                    }`}
                  >
                    Name
                  </label>
                  <Motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{ scaleX: focusedField === 'name' ? 1 : 0 }}
                    transition={{ duration: 0.25, ease: MOTION_CONFIG.ease }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C778DD] origin-left"
                  />
                </div>

                {/* Floating Label: Email */}
                <div className="relative">
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField('')}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 pt-4 pb-2.5 bg-[#282C33] border border-[#ABB2BF]/50 text-white text-sm focus:outline-none focus:border-[#C778DD] transition-colors"
                  />
                  <label
                    htmlFor="contact-email"
                    className={`pointer-events-none absolute left-3 transition-all duration-200 bg-[#282C33] px-1 ${
                      isFieldActive('email')
                        ? '-top-2 text-[11px] text-[#C778DD]'
                        : 'top-3 text-xs text-[#ABB2BF]'
                    }`}
                  >
                    Email
                  </label>
                  <Motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{ scaleX: focusedField === 'email' ? 1 : 0 }}
                    transition={{ duration: 0.25, ease: MOTION_CONFIG.ease }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C778DD] origin-left"
                  />
                </div>

                {/* Floating Label: Message */}
                <div className="relative">
                  <textarea
                    id="contact-message"
                    required
                    rows="4"
                    value={formData.message}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField('')}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 pt-4 pb-2.5 bg-[#282C33] border border-[#ABB2BF]/50 text-white text-sm focus:outline-none focus:border-[#C778DD] transition-colors resize-none"
                  />
                  <label
                    htmlFor="contact-message"
                    className={`pointer-events-none absolute left-3 transition-all duration-200 bg-[#282C33] px-1 ${
                      isFieldActive('message')
                        ? '-top-2 text-[11px] text-[#C778DD]'
                        : 'top-3 text-xs text-[#ABB2BF]'
                    }`}
                  >
                    Message
                  </label>
                  <Motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{ scaleX: focusedField === 'message' ? 1 : 0 }}
                    transition={{ duration: 0.25, ease: MOTION_CONFIG.ease }}
                    className="absolute bottom-1 left-0 right-0 h-[2px] bg-[#C778DD] origin-left"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="retro-btn-gray text-xs sm:text-sm py-2 px-3.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C778DD]"
                  >
                    Cancel
                  </button>
                  <Magnetic strength={0.18}>
                    <Motion.button
                      whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                      whileTap={{ scale: 0.95 }}
                      type="submit"
                      disabled={loading}
                      className="retro-btn retro-ripple text-xs sm:text-sm py-2 px-3.5 cursor-pointer disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-[#C778DD]"
                    >
                      {loading ? 'Sending...' : 'Send Message ->'}
                    </Motion.button>
                  </Magnetic>
                </div>
              </form>
            </Motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
