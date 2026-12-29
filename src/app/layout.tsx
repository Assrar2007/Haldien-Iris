import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Hanken_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from '@/providers/Providers';
import { SkipLink } from '@/components/layout/SkipLink';
import { GlobalNav } from '@/components/layout/GlobalNav';
import { ProductBar } from '@/components/layout/ProductBar.client';
import { Footer } from '@/components/layout/Footer';
import { ReserveModal } from '@/components/reserve/ReserveModal.client';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll.client';
import { HashScrollFix } from '@/components/motion/HashScrollFix.client';
import { SITE_METADATA, SITE_URL } from '@/content/site';
import { DEFAULT_PRODUCT_STATE } from '@/lib/product/types';

/**
 * Self-hosted at build time by next/font. `display: swap` plus the matching
 * fallback stack in tokens.css keeps first paint text-visible with no FOIT,
 * and `adjustFontFallback` (on by default) limits the swap-in layout shift.
 */
const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-bricolage',
  weight: ['500', '600', '700'],
});

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-hanken',
  weight: ['400', '500', '600'],
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains',
  weight: ['400', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_METADATA.title,
    template: `%s — ${SITE_METADATA.product}`,
  },
  description: SITE_METADATA.description,
  applicationName: SITE_METADATA.product,
  authors: [{ name: SITE_METADATA.brand }],
  creator: SITE_METADATA.brand,
  keywords: [
    'full-frame camera',
    'mirrorless camera',
    'concept product design',
    'stacked sensor',
    'Halden Iris',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE_METADATA.product,
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    url: '/',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
  },
  robots: { index: true, follow: true },
  category: 'technology',
};

export const viewport: Viewport = {
  themeColor: '#0B0B0D',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-IN"
      className={`${bricolage.variable} ${hanken.variable} ${jetbrains.variable}`}
      data-model={DEFAULT_PRODUCT_STATE.model}
      data-finish={DEFAULT_PRODUCT_STATE.finish}
      data-kit={DEFAULT_PRODUCT_STATE.kit}
      data-card={DEFAULT_PRODUCT_STATE.card}
    >
      <body>
        <Providers>
          <SkipLink />
          <GlobalNav />
          <ProductBar />
          <main id="main">
            {children}
          </main>
          <Footer />
          <ReserveModal />
          <RevealOnScroll />
          <HashScrollFix />
        </Providers>
      </body>
    </html>
  );
}
