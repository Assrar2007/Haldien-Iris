import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/providers/Providers';
import { SkipLink } from '@/components/layout/SkipLink';
import { GlobalNav } from '@/components/layout/GlobalNav';
import { ProductBar } from '@/components/layout/ProductBar.client';
import { Footer } from '@/components/layout/Footer';
import { ReserveModal } from '@/components/reserve/ReserveModal.client';
import { SITE_METADATA } from '@/content/site';

export const metadata: Metadata = {
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" data-model="pro" data-finish="bone" data-kit="zoom" data-card="512gb">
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
        </Providers>
      </body>
    </html>
  );
}
