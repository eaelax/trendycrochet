'use client';

import { ShoppingBag, LockOpen, ShieldCheck } from 'lucide-react';

export default function DownloadSteps() {
  return (
    <section
      id="steps"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7"
    >
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-xs">
        <div className="mb-4">
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-900">
            Simple, Safe PDF Delivery
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Choose $2 instant checkout or unlock free in 30 seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
          <div className="bg-[#EFF6FF] border border-blue-200/80 rounded-xl p-4 flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#2563EB] text-white flex items-center justify-center shrink-0 shadow-xs">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900">
                1. Buy Instant PDF ($2)
              </h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Zero waiting—direct encrypted checkout delivers your PDF right away.
              </p>
            </div>
          </div>

          <div className="bg-[#ECFDF5] border border-emerald-200/80 rounded-xl p-4 flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#059669] text-white flex items-center justify-center shrink-0 shadow-xs">
              <LockOpen className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900">
                2. Or Free 30s Unlock
              </h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Complete one quick sponsor step to unlock the full pattern at $0.
              </p>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-xs">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900">
                3. Print &amp; Crochet
              </h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Virus-free PDFs formatted cleanly for phone, tablet, or paper.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
