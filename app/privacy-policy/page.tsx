import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy — Trendy Patterns',
  description:
    'Privacy Policy for Trendy Patterns detailing how visitor privacy, payments, and digital downloads are handled safely.',
};

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Last updated: {new Date().getFullYear()}
          </p>
        </div>

        <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 space-y-6 text-sm sm:text-base text-slate-600 leading-relaxed shadow-xs">
          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              1. Information We Do Not Collect
            </h2>
            <p>
              Trendy Patterns does not require account registration to browse patterns and never collects, stores, or sells credit card numbers or sensitive financial data on our servers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              2. Checkout &amp; Sponsor Offer Partners
            </h2>
            <p>
              When you choose direct purchase, payment processing and receipt delivery are handled directly by Payhip or Gumroad under their respective encrypted checkout policies. When you select the free unlock option, verification is handled through our sponsor verification partner.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              3. Local Browser Storage
            </h2>
            <p>
              We use lightweight browser storage strictly to ensure fast pattern loading and remember storefront preferences. No sensitive personal information is stored locally.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              4. Data Protection &amp; Inquiries
            </h2>
            <p>
              All site pages are served over HTTPS to keep your browsing private and protected from interception.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
