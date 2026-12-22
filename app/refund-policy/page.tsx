import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Buyer Protection & Refund Policy — Trendy Patterns',
  description:
    'Buyer protection and instant digital delivery refund policy for Trendy Patterns PDF patterns.',
};

export default function RefundPolicyPage() {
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
            Buyer Protection &amp; Refund Policy
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Last updated: {new Date().getFullYear()}
          </p>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 space-y-6 text-sm sm:text-base text-slate-600 leading-relaxed shadow-xs">
          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              1. Instant Digital Delivery
            </h2>
            <p>
              All paid orders ($2.00) deliver an immediate PDF download link on screen and via email receipt from Payhip or Gumroad immediately upon payment confirmation.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              2. Missing or Damaged File Guarantee
            </h2>
            <p>
              If you do not receive your download link, accidentally close the checkout window, or encounter a corrupted file, you are covered by our 100% delivery guarantee—reach out through your purchase receipt for an instant replacement or full refund.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              3. Refund Eligibility
            </h2>
            <p>
              Because digital PDF guides cannot be returned once downloaded, duplicate purchases or undelivered files are always eligible for a prompt full refund within 14 days of purchase.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
