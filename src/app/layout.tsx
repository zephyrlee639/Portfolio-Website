import type { Metadata } from 'next';
import './globals.css';
import { fontVariables } from '@/lib/fonts';
import { Footer } from '@/components/layout/Footer';
import { HomeDock } from '@/components/home/HomeDock';

const SITE = {
  name: 'Zephyr Lee',
  role: 'Product Designer',
  url: 'https://zephyrlee.com',
  description:
    'Product designer working end-to-end across research, systems, and high-fidelity craft. Selected work in consumer and B2B product design.',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.role}`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    type: 'website',
    title: `${SITE.name} — ${SITE.role}`,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} — ${SITE.role}`,
    description: SITE.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="pb-24 font-sans antialiased">
        <main>{children}</main>
        <Footer />
        <HomeDock />
      </body>
    </html>
  );
}
