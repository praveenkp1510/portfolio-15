import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

/**
 * Animated numeric count-up that preserves prefixes/suffixes (e.g. "2+", "30%").
 * Runs once when scrolled into view.
 */
export const CountUp = ({ value, durationMs = 1100, className = '' }) => {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  const parsed = useMemo(() => {
    const str = String(value ?? '');
    const match = str.match(/^([^\d.-]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      return { isNumeric: false, raw: str };
    }
    return {
      isNumeric: true,
      prefix: match[1],
      target: parseFloat(match[2]),
      decimals: (match[2].split('.')[1] || '').length,
      suffix: match[3],
    };
  }, [value]);

  const [displayValue, setDisplayValue] = useState(() =>
    parsed.isNumeric ? (prefersReducedMotion ? parsed.target : 0) : parsed.raw
  );

  useEffect(() => {
    if (!parsed.isNumeric || !isInView) return;
    if (prefersReducedMotion) {
      setDisplayValue(parsed.target);
      return;
    }

    let rafId;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      // Cubic-out easing matching 0.22, 1, 0.36, 1 feel
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = parsed.target * eased;
      setDisplayValue(
        parsed.decimals > 0 ? current.toFixed(parsed.decimals) : Math.round(current)
      );
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, parsed, durationMs, prefersReducedMotion]);

  return (
    <span ref={ref} className={className}>
      {parsed.isNumeric
        ? `${parsed.prefix}${displayValue}${parsed.suffix}`
        : parsed.raw}
    </span>
  );
};
