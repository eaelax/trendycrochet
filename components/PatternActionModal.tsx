'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  X,
  ShoppingBag,
  Download,
  Lock,
  FileCheck2,
  Star,
} from 'lucide-react';
import { Pattern } from '@/lib/types';
import studioFallbackImg from '@/src/assets/images/studio_pattern_fallback_1797909394286.jpg';

interface PatternActionModalProps {
  pattern: Pattern | null;
  onClose: () => void;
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

export default function PatternActionModal({
  pattern,
  onClose,
}: PatternActionModalProps) {
  const [failedPatternId, setFailedPatternId] = useState<string | null>(null);

  useEffect(() => {
    if (!pattern) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pattern, onClose]);

  if (!pattern) return null;

  const rawUrl = cleanImageUrl(pattern.image_url);
  const useFallback = failedPatternId === pattern.id || !rawUrl;
  const directBuyUrl =
    pattern.gumroad_url?.trim() || `https://gumroad.com/l/${pattern.slug}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-pattern-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl space-y-5 my-4"
      >
        {/* Top Row: Thumbnail + Title + Close */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
              <Image
                src={useFallback ? studioFallbackImg : rawUrl}
                alt={pattern.title}
                fill
                unoptimized={!useFallback}
                className="object-cover"
                onError={() => setFailedPatternId(pattern.id)}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 tabular-nums">
                <span className="inline-flex items-center gap-1 text-slate-900">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  {pattern.rating ?? 5}
                </span>
                <span>·</span>
                <span className="font-mono">{pattern.pdf_size || '3.5 MB'} PDF</span>
              </div>
              <h2
                id="modal-pattern-title"
                className="font-display text-lg sm:text-xl font-extrabold text-slate-900 leading-snug line-clamp-2 mt-0.5"
              >
                {pattern.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close popup"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Choice 1: Instant Paid Checkout ($2.00) */}
        <div className="bg-[#EFF6FF] border border-blue-200 rounded-2xl p-4 space-y-3">
          <div className="space-y-1 pb-2.5 border-b border-blue-200/70">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
              Fastest Option · Zero Steps
            </p>
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-extrabold text-slate-900 leading-snug">
                Instant Printable PDF
              </h3>
              <div className="flex items-baseline gap-2 shrink-0 font-mono tabular-nums">
                <span className="font-display text-xl sm:text-2xl font-extrabold text-[#DC2626] line-through">
                  $5.00
                </span>
                <span className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                  $2.00
                </span>
              </div>
            </div>
          </div>

          <a
            href={directBuyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-base font-extrabold tracking-wide rounded-xl flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all min-h-[50px]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span>BUY NOW</span>
          </a>
        </div>

        {/* Choice 2: Guided Free CPA Offer Unlock */}
        <div className="bg-[#ECFDF5] border border-emerald-200 rounded-2xl p-4 space-y-3">
          <div className="space-y-1 pb-2.5 border-b border-emerald-200/70">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#047857]">
              Free Access Option · 30 Seconds
            </p>
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-extrabold text-slate-900 leading-snug">
                Unlock 100% Free PDF
              </h3>
              <span className="font-display text-2xl font-extrabold text-[#059669] font-mono tabular-nums shrink-0">
                $0.00
              </span>
            </div>
          </div>

          {/* Clear mini-steps so users finish the offer */}
          <ol className="text-xs text-slate-700 space-y-1 font-medium pl-1">
            <li>1. Click &ldquo;FREE DOWNLOAD&rdquo; below to open verification</li>
            <li>2. Complete 1 quick sponsor step (takes ~30 seconds)</li>
            <li>3. Your printable PDF guide unlocks automatically</li>
          </ol>

          <a
            href={pattern.cpa_locker_url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-4 bg-[#059669] hover:bg-[#047857] text-white text-base font-extrabold tracking-wide rounded-xl flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all min-h-[50px]"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>FREE DOWNLOAD</span>
          </a>
        </div>

        {/* Footer Trust + Link to Full Details */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-[#059669]" />
              SSL Safe
            </span>
            <span className="inline-flex items-center gap-1">
              <FileCheck2 className="w-3.5 h-3.5 text-[#2563EB]" />
              Verified PDF
            </span>
          </div>

          <Link
            href={`/${pattern.slug}`}
            onClick={onClose}
            className="font-bold text-[#2563EB] hover:underline"
          >
            View full pattern details →
          </Link>
        </div>
      </div>
    </div>
  );
}
