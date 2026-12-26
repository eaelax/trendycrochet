'use client';

import { useState, useEffect, useMemo } from 'react';
import { Pattern } from '@/lib/types';
import { filterPatternsByQuery } from '@/lib/utils';
import HeroBanner from './HeroBanner';
import PatternGrid from './PatternGrid';
import DownloadSteps from './DownloadSteps';

interface HomeClientProps {
  initialPatterns: Pattern[];
}

export default function HomeClient({ initialPatterns }: HomeClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [patterns, setPatterns] = useState<Pattern[]>(initialPatterns);

  useEffect(() => {
    // 1. Sync from localStorage after client hydration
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

    // 2. Fetch live server data so other devices instantly see updates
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

    // 3. Synchronize across local tabs/windows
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

  const filteredPatterns = useMemo(() => {
    return filterPatternsByQuery(patterns, searchQuery);
  }, [patterns, searchQuery]);

  return (
    <>
      <HeroBanner
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalPatterns={patterns.length}
        visibleCount={filteredPatterns.length}
      />

      <PatternGrid
        patterns={filteredPatterns}
        searchQuery={searchQuery}
        onResetSearch={() => setSearchQuery('')}
      />

      <DownloadSteps />
    </>
  );
}
