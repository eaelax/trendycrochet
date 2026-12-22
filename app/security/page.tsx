import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ShieldCheck, Lock, FileCheck2, CreditCard, ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Security & Safe Checkout — Trendy Patterns',
  description:
    'Learn how Trendy Patterns protects your privacy, payments, and PDF downloads with encrypted checkout and verified safe files.',
};

export default function SecurityPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC]">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 w-full space-y-8">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 hover:border-blue-300 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 hover:text-[#2563EB] shadow-xs transition-all mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Security &amp; Safe Checkout
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
            Every purchase and free pattern unlock on Trendy Patterns is protected by industry-standard encryption and verified file delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="bg-white border border-slate-200/90 rounded-3xl p-6 space-y-2.5 shadow-xs">
            <Lock className="w-6 h-6 text-[#2563EB]" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              256-Bit SSL Encryption
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              All traffic between your browser, our storefront, and our checkout partners is encrypted using modern TLS/SSL protocols so your session stays private.
            </p>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-3xl p-6 space-y-2.5 shadow-xs">
            <CreditCard className="w-6 h-6 text-[#2563EB]" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              Trusted Payment Processors
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Direct $2.00 purchases are processed securely through Payhip and Gumroad (PCI-DSS Level 1 compliant). Trendy Patterns never stores your card or banking details.
            </p>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-3xl p-6 space-y-2.5 shadow-xs">
            <FileCheck2 className="w-6 h-6 text-[#059669]" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              Clean, Verified PDF Files
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              All pattern guides are delivered as standard, portable PDF documents—no executable files, installers, or risky archives required.
            </p>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-3xl p-6 space-y-2.5 shadow-xs">
            <ShieldCheck className="w-6 h-6 text-[#059669]" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              Buyer Support &amp; Protection
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              If a download link expires or you experience any trouble accessing your pattern after checkout, our buyer protection guarantees a prompt replacement file.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
