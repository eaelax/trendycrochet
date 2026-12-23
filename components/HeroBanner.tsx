'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, X, ArrowRight, Star } from 'lucide-react';
import { Pattern } from '@/lib/types';
import studioFallbackImg from '@/src/assets/images/studio_pattern_fallback_1797909394286.jpg';

interface HeroBannerProps {
  patterns: Pattern[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalPatterns: number;
  visibleCount: number;
}

function cleanImageUrl(url?: string): string {
  if (!url) return '';
  let clean = url.trim();
  clean = clean.replace(/\[img\]/gi, '').replace(/\[\/img\]/gi, '').trim();
  if (!clean) return '';
  if (/^(https?:\/\/|data:)/i.test(clean)) {
    return clean;
  }
  clean = clean.replace(/^\/?public\//i, '/');
  if (!clean.startsWith('/')) {
    clean = '/' + clean;
  }
  return clean;
}

export default function HeroBanner({
  patterns,
  searchQuery,
  onSearchChange,
  totalPatterns,
  visibleCount,
}: HeroBannerProps) {
  const showcasePatterns = useMemo(() => {
    const withImages = patterns.filter((p) => Boolean(cleanImageUrl(p.image_url)));
    const bestSellers = withImages.filter((p) => p.is_best_seller);
    const others = withImages.filter((p) => !p.is_best_seller);
    const ordered = [...bestSellers, ...others];
    return (ordered.length > 0 ? ordered : patterns).slice(0, 12);
  }, [patterns]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedSlugs, setFailedSlugs] = useState<Record<string, boolean>>({});

  const safeIndex =
    showcasePatterns.length > 0 ? activeIndex % showcasePatterns.length : 0;
  const activePattern = showcasePatterns[safeIndex];

  useEffect(() => {
    if (showcasePatterns.length <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % showcasePatterns.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [showcasePatterns.length, isPaused]);

  const activeImageUrl = activePattern ? cleanImageUrl(activePattern.image_url) : '';
  const useFallback =
    !activePattern || !activeImageUrl || Boolean(failedSlugs[activePattern.slug]);

  const isFiltered = visibleCount !== totalPatterns;

  return (
    <section className="w-full bg-gradient-to-b from-white via-[#F5F9FF] to-[#EBF2FE] border-b border-slate-200/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left Column: Clean Count Label + Headline + Search */}
          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-2.5">
              <p className="text-xs sm:text-sm font-bold text-[#2563EB] tracking-wide uppercase tabular-nums">
                {isFiltered
                  ? `${visibleCount} of ${totalPatterns} Printable Patterns`
                  : `${totalPatterns} Printable PDF Patterns`}
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-slate-900 leading-[1.08] tracking-tight">
                Printable Crochet PDFs{' '}
                <span className="text-[#2563EB]">Ready in Seconds</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                Easy-to-follow guides for all skill levels. Unlock any pattern free in 30 seconds or download instantly for $2.
              </p>
            </div>

            {/* Search Input */}
            <div id="search" className="max-w-lg pt-1">
              <label htmlFor="pattern-search" className="sr-only">
                Search crochet patterns
              </label>
              <div className="relative">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="pattern-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search capybara, snowman, coaster, plushie..."
                  className="w-full pl-11 pr-10 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-blue-500/10 shadow-[0_6px_20px_rgba(15,23,42,0.05)] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-900 rounded-lg transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Auto-Rotating Real Product Card (hidden on mobile) */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="hidden lg:block lg:col-span-5 bg-white p-2.5 rounded-3xl border border-slate-200/90 shadow-[0_14px_34px_rgba(15,23,42,0.08)]"
          >
            <div className="relative rounded-2xl overflow-hidden bg-slate-100 h-[250px] sm:h-[280px]">
              <Image
                key={activePattern ? activePattern.slug : 'fallback'}
                src={useFallback ? studioFallbackImg : activeImageUrl}
                alt={activePattern ? activePattern.title : 'Crochet pattern preview'}
                fill
                unoptimized={!useFallback}
                priority
                referrerPolicy="no-referrer"
                className="object-cover transition-opacity duration-300"
                onError={() => {
                  if (activePattern) {
                    setFailedSlugs((prev) => ({
                      ...prev,
                      [activePattern.slug]: true,
                    }));
                  }
                }}
                sizes="(max-width: 1024px) 100vw, 42vw"
              />

              {/* Subtle Bottom Contrast Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />

              {/* Top-Left Rating & Price Tag */}
              {activePattern && (
                <div className="absolute top-3 left-3 inline-flex items-center gap-2 bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-xl shadow-xs text-xs font-extrabold tabular-nums">
                  <span className="inline-flex items-center gap-1 text-slate-900">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    {activePattern.rating ?? 5}
                  </span>
                  <span className="text-slate-300">·</span>
                  <span className="text-[#059669]">FREE</span>
                  <span className="text-slate-300">/</span>
                  <span className="text-[#DC2626] line-through font-mono font-extrabold">
                    $5
                  </span>
                  <span className="text-[#2563EB] font-mono font-extrabold">$2</span>
                </div>
              )}

              {/* Bottom Product Title + Action CTA */}
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                <div className="min-w-0 space-y-0.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
                    {activePattern?.is_best_seller ? 'Best Seller Pattern' : 'Featured Pattern'}
                  </p>
                  <p className="font-display text-base sm:text-lg font-bold text-white truncate">
                    {activePattern ? activePattern.title : 'Printable PDF Guides'}
                  </p>
                </div>
                {activePattern && (
                  <Link
                    href={`/${activePattern.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-sm"
                  >
                    <span>Get Pattern</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
