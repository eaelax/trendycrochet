'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="w-full sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-center">
        <Link
          href="/"
          className="font-display text-2xl sm:text-[26px] font-extrabold tracking-tight text-slate-900 whitespace-nowrap select-none"
        >
          Trendy <span className="text-[#2563EB]">Patterns</span>
        </Link>
      </div>
    </header>
  );
}
