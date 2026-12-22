'use client';

import { useState, useEffect, useMemo } from 'react';
import { Pattern } from '@/lib/types';
import PatternCard from '@/components/PatternCard';
import PatternActionModal from '@/components/PatternActionModal';
import Link from 'next/link';
import { ArrowLeft, Search, X } from 'lucide-react';

interface BestSellersClientProps {
  initialPatterns: Pattern[];
}

export default function BestSellersClient({
  initialPatterns,
}: BestSellersClientProps) {
  const [patterns, setPatterns] = useState<Pattern[]>(initialPatterns);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPattern, setSelectedPattern] = useState<Pattern | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = localStorage.getItem('trendy_crochet_patterns');
        if (saved !== null) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setPatterns(parsed);
          }
        }
      } catch {}
    });

    fetch('/api/patterns?t=' + Date.now())
      .then((res) => res.json())
      .then((data) => {
        if (data.patterns && Array.isArray(data.patterns)) {
          setPatterns(data.patterns);
          try {
            localStorage.setItem(
              'trendy_crochet_patterns',
              JSON.stringify(data.patterns)
            );
          } catch {}
        }
      })
      .catch(() => {});

    const syncFromStorage = () => {
      try {
        const saved = localStorage.getItem('trendy_crochet_patterns');
        if (saved !== null) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setPatterns(parsed);
          }
        }
      } catch {}
    };

    window.addEventListener('storage', syncFromStorage);
    window.addEventListener('crochet_patterns_updated', syncFromStorage);
    return () => {
      window.removeEventListener('storage', syncFromStorage);
      window.removeEventListener('crochet_patterns_updated', syncFromStorage);
    };
  }, []);

  const bestSellers = useMemo(() => {
    const base = patterns.filter((p) => p.is_best_seller);
    const query = searchQuery.trim().toLowerCase();
    if (!query) return base;
    return base.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.difficulty_tag?.toLowerCase().includes(query)
    );
  }, [patterns, searchQuery]);

  return (
    <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 w-full">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 hover:border-blue-300 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 hover:text-[#2563EB] shadow-xs transition-all mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              Most Popular
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Best Sellers
            </h1>
            <p className="text-sm text-slate-600">
              Top-rated crochet PDFs—unlock free in 30 seconds or buy direct for $2.00.
            </p>
          </div>

          <div className="w-full md:w-72">
            <label htmlFor="best-sellers-search" className="sr-only">
              Search best sellers
            </label>
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                id="best-sellers-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search best sellers..."
                className="w-full pl-10 pr-9 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] min-h-[42px]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-800"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {bestSellers.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {bestSellers.map((pattern) => (
            <PatternCard
              key={pattern.id}
              pattern={pattern}
              onSelectPattern={setSelectedPattern}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-3xl py-12 px-6 text-center space-y-3 shadow-xs">
          <p className="font-display text-lg font-bold text-slate-900">
            No best sellers found
          </p>
          <p className="text-sm text-slate-600">
            Try clearing your search or browse our full library.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-bold rounded-xl transition-colors"
          >
            Browse All Patterns
          </Link>
        </div>
      )}

      <PatternActionModal
        pattern={selectedPattern}
        onClose={() => setSelectedPattern(null)}
      />
    </main>
  );
}
