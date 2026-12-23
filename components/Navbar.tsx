'use client';

import Link from 'next/link';

export default function Navbar() {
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

      {/* Christmas & New Year Red Announcement Bar */}
      <div
        role="region"
        aria-label="Christmas and New Year promotion offer"
        className="w-full bg-[#DC2626] border-b border-[#B91C1C] text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-center text-center">
          <p className="text-xs sm:text-sm font-bold tracking-wide leading-snug">
            <span className="font-extrabold uppercase">
              Christmas &amp; New Year Sale:
            </span>{' '}
            Save 60% on all Instant PDFs —{' '}
            <span className="line-through opacity-80 font-mono font-bold">
              $5.00
            </span>{' '}
            <span className="font-mono font-extrabold">$2.00</span>
          </p>
        </div>
      </div>
    </>
  );
}
