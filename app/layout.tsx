import type { Metadata } from 'next';
import '@fontsource/outfit/600.css';
import '@fontsource/outfit/700.css';
import '@fontsource/outfit/800.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Trendy Patterns — Printable Crochet PDF Guides',
  description:
    'Download charming crochet patterns in instant printable PDF format. Unlock free in 30 seconds or buy instant access for $2.00.',
  openGraph: {
    title: 'Trendy Patterns — Printable Crochet PDF Guides',
    description:
      'Download charming crochet patterns in instant printable PDF format.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trendy Patterns — Printable Crochet PDF Guides',
    description:
      'Download charming crochet patterns in instant printable PDF format.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className="min-h-screen bg-[#F7F9FC] text-slate-900 font-sans antialiased selection:bg-blue-100 selection:text-blue-950"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
