import type { Metadata } from 'next';
import {
  DM_Sans,
  JetBrains_Mono,
  Noto_Sans_Devanagari,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import './globals.css';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import LanguageReadinessBanner from '@/components/common/LanguageReadinessBanner';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jakarta',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-devanagari',
});

export const metadata: Metadata = {
  title: 'BharatSetu — Government Benefits. One Search. Every Language.',
  description:
    'Search Indian central and state government welfare schemes with original queries in 11 supported languages using BharatGen Param 2 Embedding. Translation coverage is reported per language.',
  openGraph: {
    title: 'BharatSetu — Government Benefits. One Search. Every Language.',
    description:
      'Multilingual Indian government scheme discovery platform powered by BharatGen Param 2 Embedding.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BharatSetu — Government Benefits. One Search. Every Language.',
    description:
      'Multilingual Indian government scheme discovery platform powered by BharatGen Param 2 Embedding.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable} ${jetbrainsMono.variable} ${notoSansDevanagari.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen flex flex-col bg-white text-slate-900">
        <SiteHeader />
        <LanguageReadinessBanner />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
