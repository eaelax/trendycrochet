import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Pattern } from "./types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function cleanImageUrl(url?: string): string {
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

export function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function filterPatternsByQuery(patterns: Pattern[], rawQuery: string): Pattern[] {
  const normalizedQuery = normalizeSearchText(rawQuery);
  if (!normalizedQuery) return patterns;

  const tokens = normalizedQuery.split(' ').filter(Boolean);
  if (tokens.length === 0) return patterns;

  const scored: { pattern: Pattern; rank: number; index: number }[] = [];

  patterns.forEach((pattern, index) => {
    const normalizedTitle = normalizeSearchText(pattern.title || '');
    const titleWords = normalizedTitle.split(' ').filter(Boolean);

    const allTokensInTitle = tokens.every((token) => normalizedTitle.includes(token));
    if (!allTokensInTitle) return;

    let rank = 2;
    if (normalizedTitle.startsWith(normalizedQuery)) {
      rank = 0;
    } else if (
      tokens.every((token) => titleWords.some((word) => word.startsWith(token)))
    ) {
      rank = 1;
    }

    scored.push({ pattern, rank, index });
  });

  scored.sort((a, b) => a.rank - b.rank || a.index - b.index);
  return scored.map((item) => item.pattern);
}

