'use client';

import { useState } from 'react';
import { Pattern } from '@/lib/types';
import PatternCard from './PatternCard';
import PatternActionModal from './PatternActionModal';

interface PatternGridProps {
  patterns: Pattern[];
  searchQuery: string;
  onResetSearch?: () => void;
}

export default function PatternGrid({
  patterns,
  searchQuery,
  onResetSearch,
}: PatternGridProps) {
  const [selectedPattern, setSelectedPattern] = useState<Pattern | null>(null);

  return (
    <section
      id="patterns"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6"
    >
      {searchQuery.trim() && (
        <div className="flex items-center justify-between bg-white border border-slate-200 rounded-xl px-4 py-2.5 mb-4 shadow-xs">
          <p className="text-xs sm:text-sm text-slate-700">
            Results for{' '}
            <span className="font-bold text-slate-900">
              &ldquo;{searchQuery}&rdquo;
            </span>{' '}
            ({patterns.length})
          </p>
          {onResetSearch && (
            <button
              type="button"
              onClick={onResetSearch}
              className="text-xs font-bold text-[#2563EB] hover:underline cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      )}

      {/* Pattern Grid */}
      {patterns.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {patterns.map((pattern) => (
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
            No patterns found
          </p>
          <p className="text-sm text-slate-600">
            Try clearing your search to browse all printable patterns.
          </p>
          {onResetSearch && (
            <button
              type="button"
              onClick={onResetSearch}
              className="inline-flex items-center justify-center px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-bold rounded-xl transition-colors cursor-pointer"
            >
              Show All Patterns
            </button>
          )}
        </div>
      )}

      {/* Quick Guided Unlock / Buy Modal */}
      <PatternActionModal
        pattern={selectedPattern}
        onClose={() => setSelectedPattern(null)}
      />
    </section>
  );
}
