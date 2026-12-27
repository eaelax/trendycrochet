'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import { Pattern } from '@/lib/types';
import studioFallbackImg from '@/src/assets/images/studio_pattern_fallback_1797909394286.jpg';

interface PatternCardProps {
  pattern: Pattern;
  onSelectPattern?: (pattern: Pattern) => void;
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

export default function PatternCard({
  pattern,
  onSelectPattern,
}: PatternCardProps) {
  const [imageError, setImageError] = useState(false);

  const rawUrl = cleanImageUrl(pattern.image_url);
  const useFallback = imageError || !rawUrl;
  const ratingValue = pattern.rating ?? 5;
  const reviewCount = pattern.reviews_count ?? 128;

  return (
    <article className="group flex flex-col h-full bg-white rounded-2xl border border-slate-200/90 shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-colors transition-shadow duration-150 hover:border-blue-400 hover:shadow-[0_8px_20px_rgba(37,99,235,0.10)] overflow-hidden">
      {/* Gallery Inset Pattern Preview — static frame, no zoom/shift on hover */}
      <div className="p-2 pb-0">
        <Link
          href={`/${pattern.slug}`}
          className="relative block w-full aspect-square rounded-xl bg-slate-100 overflow-hidden"
        >
          <Image
            src={useFallback ? studioFallbackImg : rawUrl}
            alt={pattern.title}
            fill
            unoptimized={!useFallback}
            className="object-cover"
            onError={() => setImageError(true)}
            referrerPolicy="no-referrer"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
          />

          {pattern.is_best_seller && (
            <span className="absolute top-2 left-2 bg-[#DC2626] text-white text-[10px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded-md shadow-sm">
              BEST SELLER
            </span>
          )}
        </Link>
      </div>

      {/* Uniformly Aligned Card Body */}
      <div className="p-2.5 sm:p-3 flex flex-col flex-1 gap-2">
        <div className="space-y-0.5">
          {/* Fixed 2-line title container so metadata, rating bar, and CTA align across every card in a row */}
          <Link href={`/${pattern.slug}`} className="block min-h-[2.45rem]">
            <h3 className="font-display text-sm font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-[#2563EB] transition-colors">
              {pattern.title}
            </h3>
          </Link>
          <p className="text-[11px] font-medium text-slate-500 truncate">
            {pattern.difficulty_tag || 'Beginner Friendly'} · {pattern.pdf_size || '3.5 MB'} PDF
          </p>
        </div>

        {/* Anchored Rating + Uniform Price Bar with $5 strikethrough offer */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-lg px-2 py-1.5 flex items-center justify-between gap-1.5 tabular-nums text-xs">
          <span className="inline-flex items-center gap-1 font-extrabold text-slate-900 min-w-0">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
            <span>{ratingValue}</span>
            <span className="text-slate-500 font-semibold truncate">
              ({reviewCount})
            </span>
          </span>

          <div className="inline-flex items-center gap-1 font-extrabold shrink-0">
            <span className="text-[#059669]">FREE</span>
            <span className="text-slate-300 font-semibold">/</span>
            <span className="text-[#DC2626] line-through font-mono font-extrabold">
              $5
            </span>
            <span className="text-[#2563EB] font-mono font-extrabold">$2</span>
          </div>
        </div>

        {onSelectPattern ? (
          <button
            type="button"
            onClick={() => onSelectPattern(pattern)}
            className="mt-auto w-full py-2 px-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors min-h-[44px] sm:min-h-[40px] cursor-pointer shadow-xs"
          >
            <span>Get Pattern</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        ) : (
          <Link
            href={`/${pattern.slug}`}
            className="mt-auto w-full py-2 px-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors min-h-[44px] sm:min-h-[40px] shadow-xs"
          >
            <span>Get Pattern</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </Link>
        )}
      </div>
    </article>
  );
}
