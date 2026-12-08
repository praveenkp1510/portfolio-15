import React, { useEffect, useRef, useState } from 'react';
import { motion as Motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { HiOutlineCheck, HiOutlineDownload } from 'react-icons/hi';
import { personalInfo } from '../../data/personalInfo';
import { MOTION_CONFIG } from '../../config/motion';
import { useMotion } from '../../hooks/useMotion';

/**
 * Bulletproof Resume Download Button.
 * - Uses a real native <a> as the topmost interactive element (never blocked by overlays).
 * - Preserves GitHub Pages subpath via Vite's BASE_URL.
 * - Enhances with magnetic pull, animated download arrow, shimmer sweep,
 *   "Downloaded" checkmark confirmation, HEAD/blob fallback verification,
 *   and inline error toast if the PDF is unreachable.
 */
export const ResumeButton = ({
  variant = 'primary', // 'primary' | 'compact'
  className = '',
  label = 'Download Resume',
  onClickComplete,
}) => {
  const { prefersReducedMotion } = useMotion();
  const anchorRef = useRef(null);
  const timerRef = useRef(null);

  const [isFinePointer, setIsFinePointer] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [errorToast, setErrorToast] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.25 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.25 });

  const resumeUrl = personalInfo.resume.downloadUrl;
  const filename = personalInfo.resume.filename || 'K_P_Praveen_Resume.pdf';

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(pointer: fine)');
    setIsFinePointer(mq.matches);
    const onChange = (e) => setIsFinePointer(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const magneticEnabled = isFinePointer && !prefersReducedMotion;

  const handleMouseMove = (e) => {
    if (!magneticEnabled || !anchorRef.current) return;
    const rect = anchorRef.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.2);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const triggerBlobFallback = async () => {
    const separator = resumeUrl.includes('?') ? '&' : '?';
    const fallbackUrl = `${resumeUrl}${separator}dl=1`;
    let response = await fetch(fallbackUrl);
    if (response.status === 204) {
      await new Promise((r) => setTimeout(r, 250));
      response = await fetch(`${resumeUrl}${separator}dl=2`);
    }
    if (!response.ok || response.status === 204) {
      throw new Error(`HTTP ${response.status}`);
    }
    const contentType = response.headers.get('content-type') || '';
    const blob = await response.blob();
    const headerSlice = await blob.slice(0, 5).text();
    const isPdf = blob.size > 0 && (contentType.includes('pdf') || headerSlice === '%PDF-');
    if (!isPdf) {
      throw new Error('Response is not a valid PDF document');
    }

    const objectUrl = URL.createObjectURL(blob);
    const fallbackLink = document.createElement('a');
    fallbackLink.href = objectUrl;
    fallbackLink.download = filename;
    fallbackLink.style.display = 'none';
    document.body.appendChild(fallbackLink);
    fallbackLink.click();
    setTimeout(() => {
      fallbackLink.remove();
      URL.revokeObjectURL(objectUrl);
    }, 2500);
  };

  const handleClick = async () => {
    setErrorToast(false);
    setDownloaded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setDownloaded(false), 2400);

    if (onClickComplete) {
      onClickComplete();
    }

    // Non-blocking verification & blob download fallback (never calls preventDefault)
    try {
      let needsFallback = false;
      try {
        const res = await fetch(resumeUrl, { method: 'HEAD', cache: 'no-store' });
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || (contentType && !contentType.includes('pdf'))) {
          needsFallback = true;
        }
      } catch {
        needsFallback = true;
      }

      if (needsFallback) {
        await triggerBlobFallback();
      }
    } catch (err) {
      console.error('Resume download failed:', err);
      setDownloaded(false);
      setErrorToast(true);
    }
  };

  const handleKeyDown = (e) => {
    // Native <a> activates on Enter; also support Spacebar for button-like keyboard operability
    if (e.key === ' ') {
      e.preventDefault();
      anchorRef.current?.click();
    }
  };

  const sizeClasses =
    variant === 'compact'
      ? 'text-[11px] sm:text-xs py-1.5 px-3'
      : 'text-xs sm:text-sm py-2.5 px-4';

  return (
    <div className={`relative inline-flex flex-col items-start ${className}`}>
      <Motion.a
        ref={anchorRef}
        href={resumeUrl}
        download={filename}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download resume PDF"
        data-resume-download="true"
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={magneticEnabled ? { x: springX, y: springY } : undefined}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        className={`retro-btn retro-ripple relative z-20 cursor-pointer justify-center text-center group shadow-[0_0_12px_rgba(199,120,221,0.2)] focus-visible:outline-2 focus-visible:outline-[#C778DD] ${sizeClasses}`}
      >
        <span className="pointer-events-none">
          {downloaded ? 'Downloaded' : label}
        </span>

        {downloaded ? (
          <HiOutlineCheck
            aria-hidden="true"
            className="w-4 h-4 text-[#98C379] pointer-events-none flex-shrink-0"
          />
        ) : (
          <HiOutlineDownload
            aria-hidden="true"
            className="w-4 h-4 text-[#C778DD] group-hover:translate-y-0.5 transition-transform duration-200 pointer-events-none flex-shrink-0"
          />
        )}
      </Motion.a>

      <AnimatePresence>
        {errorToast && (
          <Motion.div
            role="alert"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.2, ease: MOTION_CONFIG.ease }}
            className="mt-2 px-2.5 py-1.5 border border-[#E06C75] bg-[#1E1F29] text-[11px] text-[#E06C75] z-30"
          >
            Resume unavailable, please{' '}
            <a
              href={`mailto:${personalInfo.contact.email}`}
              className="underline text-white hover:text-[#C778DD]"
            >
              email me
            </a>
            .
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
