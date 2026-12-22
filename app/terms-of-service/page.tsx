import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service — Trendy Patterns',
  description:
    'Terms of Service for purchasing or unlocking digital crochet PDF guides on Trendy Patterns.',
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC]">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 w-full space-y-6">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 hover:border-blue-300 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 hover:text-[#2563EB] shadow-xs transition-all mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Terms of Service
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Last updated: {new Date().getFullYear()}
          </p>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 space-y-6 text-sm sm:text-base text-slate-600 leading-relaxed shadow-xs">
          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              1. Digital Product License
            </h2>
            <p>
              All crochet patterns offered on Trendy Patterns are digital printable PDF guides. Downloading or purchasing a pattern grants you a personal, non-exclusive license to print and use the guide for personal crafting and gifts.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              2. Restrictions on Redistribution
            </h2>
            <p>
              You may not resell, share, upload, or redistribute the PDF pattern files themselves on third-party websites or marketplaces. Finished physical items crocheted from these guides may be gifted or sold locally in small batches.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              3. Pricing &amp; Free Access Options
            </h2>
            <p>
              Patterns may be acquired either by purchasing directly via Payhip/Gumroad at the listed price ($2.00) or by completing a sponsor verification step where available.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
