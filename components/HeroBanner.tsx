'use client';

import { Search, X } from 'lucide-react';
import HeroVectorArtwork from './HeroVectorArtwork';

interface HeroBannerProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalPatterns: number;
  visibleCount: number;
}

export default function HeroBanner({
  searchQuery,
  onSearchChange,
  totalPatterns,
  visibleCount,
}: HeroBannerProps) {
  const isFiltered = visibleCount !== totalPatterns;

  const scrollToPatterns = () => {
    const el = document.getElementById('patterns');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="w-full bg-gradient-to-b from-white via-[#F5F9FF] to-[#EBF2FE] border-b border-slate-200/90 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
          {/* Left Column: Clean Count Label + Headline + Live Search */}
          <div className="lg:col-span-6 xl:col-span-5 space-y-3 text-center lg:text-left">
            <div className="space-y-1.5">
              <p className="text-[11px] sm:text-xs font-bold text-[#2563EB] tracking-wide uppercase tabular-nums">
                {isFiltered
                  ? `${visibleCount} of ${totalPatterns} Printable Patterns`
                  : `${totalPatterns} Printable PDF Patterns`}
              </p>

              <h1 className="font-display text-2xl sm:text-3xl lg:text-[32px] xl:text-[36px] font-extrabold text-slate-900 leading-[1.1] tracking-tight text-balance">
                Printable Crochet PDFs{' '}
                <span className="text-[#2563EB]">Ready in Seconds</span>
              </h1>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md mx-auto lg:mx-0">
                Easy-to-follow guides for all skill levels. Unlock any pattern free in 30 seconds or download instantly for $2.
              </p>
            </div>

            {/* Search Input — Filters Product Grid Live While Typing */}
            <div id="search" className="max-w-md mx-auto lg:mx-0 pt-0.5">
              <label htmlFor="pattern-search" className="sr-only">
                Search crochet patterns
              </label>
              <div className="relative">
                <Search
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="pattern-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      onSearchChange('');
                    } else if (e.key === 'Enter' && searchQuery.trim()) {
                      e.preventDefault();
                      scrollToPatterns();
                    }
                  }}
                  placeholder="Search capybara, snowman, coaster, plushie..."
                  className="w-full pl-10 pr-10 py-2.5 min-h-[42px] bg-white border border-slate-200 rounded-xl text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/10 shadow-[0_4px_14px_rgba(15,23,42,0.04)] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-900 rounded-lg transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Compact Panoramic Brand Vector Illustration Aligned Flush with Grid Right Edge */}
          <div className="hidden lg:block lg:col-span-6 xl:col-span-7">
            <HeroVectorArtwork />
          </div>
        </div>
      </div>
    </section>
  );
}

