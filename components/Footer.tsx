'use client';

import Link from 'next/link';
import { ShieldCheck, Lock, FileCheck2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#1E293B] text-slate-200 border-t border-slate-700/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Trust & Security Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-8 border-b border-slate-700/80 text-xs sm:text-sm">
          <div className="flex items-center gap-2.5 text-white font-medium">
            <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>256-Bit SSL Encrypted Checkout</span>
          </div>
          <div className="flex items-center gap-2.5 text-white font-medium">
            <FileCheck2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Verified Virus-Free Printable PDFs</span>
          </div>
          <div className="flex items-center gap-2.5 text-white font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Instant Digital Delivery Guarantee</span>
          </div>
        </div>

        {/* Brand + Security & Safe Pages Links Only */}
        <div className="py-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-700/80">
          <div className="space-y-1">
            <Link
              href="/"
              className="font-display text-xl font-extrabold tracking-tight text-white inline-block"
            >
              Trendy <span className="text-blue-400">Crochet</span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-300">
              Safe, instant-download digital crochet pattern guides.
            </p>
          </div>

          <nav
            aria-label="Security and legal pages"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-slate-200"
          >
            <Link href="/security" className="hover:text-white transition-colors">
              Security &amp; Safe Checkout
            </Link>
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/refund-policy" className="hover:text-white transition-colors">
              Buyer Protection &amp; Refunds
            </Link>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Trendy Crochet. All rights reserved.</p>
          <p>Protected Digital Storefront · Safe Verified Files</p>
        </div>
      </div>
    </footer>
  );
}
