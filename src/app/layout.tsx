import type { Metadata, Viewport } from 'next';
import '@fontsource/oswald/latin-400.css';
import '@fontsource/oswald/latin-500.css';
import '@fontsource/oswald/latin-600.css';
import '@fontsource/oswald/latin-700.css';
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-500.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-sans/latin-700.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { organizationSchema } from '@/lib/jsonld';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | Industrial Supplies, Vadodara`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  keywords: [
    'electrical insulation mat Vadodara', 'rubber sheet supplier Vadodara', 'gland packing supplier Gujarat',
    'flexible rubber hose Vadodara', 'ERDA approved insulation mat', 'industrial supplier Vadodara',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: { type: 'website', locale: 'en_IN', siteName: SITE.name },
  twitter: { card: 'summary_large_image' },
  formatDetection: { telephone: true, email: true },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  // Legacy local-search hints (harmless, some directories still read them)
  other: { 'geo.region': 'IN-GJ', 'geo.placename': 'Vadodara' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0f2a3f' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <JsonLd data={organizationSchema()} />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
