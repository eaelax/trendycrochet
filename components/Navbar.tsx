'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export default function Navbar() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev === 0 ? 1 : 0));
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <header className="w-full sticky top-0 z-40 bg-[#1E293B] border-b border-slate-700/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-center">
          <Link
            href="/"
            className="font-display text-2xl sm:text-[26px] font-extrabold tracking-tight text-white whitespace-nowrap select-none"
          >
            Trendy <span className="text-blue-400">Crochet</span>
          </Link>
        </div>
      </header>

      {/* Flat Soft-Red Editorial Notification Bar — Zero Gradients, Zero Shadows */}
      <div
        role="region"
        aria-label="Seasonal promotion and pattern access notice"
        className="w-full bg-[#FECACA] border-b border-[#FCA5A5] text-[#0F172A] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[42px] py-2 flex items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            {activeIndex === 0 ? (
              <motion.div
                key="sale-offer"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center text-xs sm:text-sm leading-snug"
              >
                <span className="font-extrabold uppercase tracking-wider text-[#B91C1C]">
                  60% Off
                </span>
                <span className="text-[#B91C1C]/50" aria-hidden="true">
                  ·
                </span>
                <span className="font-semibold text-slate-900">
                  Christmas &amp; New Year Sale on Instant PDFs
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                  <span className="line-through text-slate-600 font-medium">
                    $5.00
                  </span>
                  <span className="font-extrabold text-[#B91C1C]">$2.00</span>
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="instant-access"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center text-xs sm:text-sm leading-snug"
              >
                <span className="font-extrabold uppercase tracking-wider text-[#1D4ED8]">
                  Instant PDF
                </span>
                <span className="text-slate-600/60" aria-hidden="true">
                  ·
                </span>
                <span className="font-semibold text-slate-900">
                  Unlock any pattern free in 30s or download immediately for{' '}
                  <span className="font-mono font-extrabold text-[#B91C1C] tabular-nums">
                    $2.00
                  </span>
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
