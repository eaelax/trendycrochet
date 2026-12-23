'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Download,
  Star,
  ShoppingBag,
  FileText,
  Lock,
  ShieldCheck,
  FileCheck2,
} from 'lucide-react';
import { Pattern } from '@/lib/types';
import DownloadSteps from './DownloadSteps';
import PatternCard from './PatternCard';
import PatternActionModal from './PatternActionModal';
import studioFallbackImg from '@/src/assets/images/studio_pattern_fallback_1797909394286.jpg';

interface PatternDetailClientProps {
  pattern: Pattern;
  relatedPatterns?: Pattern[];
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

export default function PatternDetailClient({
  pattern,
  relatedPatterns = [],
}: PatternDetailClientProps) {
  const [imageError, setImageError] = useState(false);
  const [selectedRelated, setSelectedRelated] = useState<Pattern | null>(null);

  const rawUrl = cleanImageUrl(pattern.image_url);
  const useFallback = imageError || !rawUrl;
  const reviewCount = pattern.reviews_count ?? 128;
  const ratingValue = pattern.rating ?? 5;
  const directBuyUrl =
    pattern.gumroad_url?.trim() || `https://gumroad.com/l/${pattern.slug}`;

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
        <div className="mb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 hover:border-blue-300 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 hover:text-[#2563EB] shadow-xs transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Guided 2-Column Sales & Offer Showcase — Equal Column Height */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-start md:items-stretch">
          {/* LEFT: Gallery-Framed Pattern Visual matching right-column height */}
          <div className="md:col-span-5 flex w-full">
            <div className="w-full h-[280px] sm:h-[340px] md:h-full rounded-3xl bg-white border border-slate-200/90 shadow-sm p-2.5 flex">
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-slate-100">
                <Image
                  src={useFallback ? studioFallbackImg : rawUrl}
                  alt={pattern.title}
                  fill
                  unoptimized={!useFallback}
                  priority
                  className="object-cover"
                  onError={() => setImageError(true)}
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 768px) 100vw, 42vw"
                />
                {pattern.is_best_seller && (
                  <span className="absolute top-3 left-3 bg-[#DC2626] text-white text-xs font-extrabold uppercase tracking-wide px-2.5 py-1 rounded-lg shadow-sm">
                    BEST SELLER
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: Title + Guided $2 Buy & 30s Free Offer Completion */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-7 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 sm:gap-2.5 text-[11px] sm:text-xs font-semibold text-slate-500 whitespace-nowrap overflow-x-auto pb-0.5">
                  <span className="text-[#2563EB] font-bold uppercase tracking-wide shrink-0">
                    {pattern.difficulty_tag || 'Beginner Friendly'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-slate-900 tabular-nums shrink-0">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span>{ratingValue}</span>
                    <span className="text-slate-400 font-normal">
                      ({reviewCount})
                    </span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-mono text-slate-800 shrink-0">
                    <FileText className="w-3.5 h-3.5 text-[#2563EB]" />
                    {pattern.pdf_size || '3.5 MB'} PDF
                  </span>
                </div>

                <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight tracking-tight">
                  {pattern.title}
                </h1>
              </div>

              {/* Option 1: Instant Direct Purchase ($2.00) */}
              <div className="bg-[#EFF6FF] border border-blue-200 rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-xs">
                <div className="space-y-1 pb-3 border-b border-blue-200/70">
                  <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                    Fastest Option · Zero Steps
                  </p>
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-display text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                      Instant Printable PDF
                    </h2>
                    <div className="flex items-baseline gap-2.5 shrink-0 font-mono tabular-nums">
                      <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#DC2626] line-through">
                        $5.00
                      </span>
                      <span className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                        $2.00
                      </span>
                    </div>
                  </div>
                </div>

                <a
                  href={directBuyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-base font-extrabold tracking-wide rounded-xl flex items-center justify-center gap-2.5 shadow-sm hover:shadow-md transition-all min-h-[52px]"
                >
                  <ShoppingBag className="w-5 h-5 shrink-0" />
                  <span>BUY NOW</span>
                </a>
              </div>

              {/* Option 2: Guided Free CPA Offer Unlock */}
              <div className="bg-[#ECFDF5] border border-emerald-200 rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-xs">
                <div className="space-y-1 pb-3 border-b border-emerald-200/70">
                  <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#047857]">
                    Free Access Option · 30 Seconds
                  </p>
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-display text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                      Unlock 100% Free PDF
                    </h2>
                    <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#059669] font-mono tabular-nums shrink-0">
                      $0.00
                    </span>
                  </div>
                </div>

                <ol className="text-xs sm:text-sm text-slate-700 space-y-1 font-medium pl-1">
                  <li>1. Click &ldquo;FREE DOWNLOAD&rdquo; below</li>
                  <li>2. Complete 1 quick sponsor verification (~30 seconds)</li>
                  <li>3. Your printable PDF file unlocks automatically</li>
                </ol>

                <a
                  href={pattern.cpa_locker_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 bg-[#059669] hover:bg-[#047857] text-white text-base font-extrabold tracking-wide rounded-xl flex items-center justify-center gap-2.5 shadow-sm hover:shadow-md transition-all min-h-[52px]"
                >
                  <Download className="w-5 h-5 shrink-0" />
                  <span>FREE DOWNLOAD</span>
                </a>
              </div>
            </div>

            {/* Security Bar + Description */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-700 font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#059669]" />
                  256-Bit SSL Checkout
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FileCheck2 className="w-3.5 h-3.5 text-[#2563EB]" />
                  Verified Virus-Free PDF
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
                  Instant Access
                </span>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {pattern.description ||
                  'Download the full printable PDF crochet pattern with round-by-round stitch counts, yarn weight details, and clear assembly instructions.'}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* How It Works */}
      <DownloadSteps />

      {/* Related Patterns */}
      {relatedPatterns.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 mb-5">
            More Patterns You&apos;ll Love
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {relatedPatterns.map((related) => (
              <PatternCard
                key={related.id}
                pattern={related}
                onSelectPattern={setSelectedRelated}
              />
            ))}
          </div>
        </section>
      )}

      <PatternActionModal
        pattern={selectedRelated}
        onClose={() => setSelectedRelated(null)}
      />
    </>
  );
}
