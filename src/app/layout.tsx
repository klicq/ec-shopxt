import type { Metadata, Viewport } from 'next';
import { DemoProvider } from '@/store/demo-store';
import { Shell } from '@/components/layout/shell';
import '@/styles/globals.css';
import '@/styles/readability.css';
import '@/styles/editorial.css';
export const metadata: Metadata = {
  metadataBase: new URL('https://marketplace.extracompass.com'),
  title: 'SHOPXT | Design italiano e arredi contemporanei',
  description:
    'Una selezione di arredi, illuminazione e oggetti di design. Materiali autentici e forme contemporanee.',
  robots: { index: false, follow: false },
  openGraph: {
    title: 'SHOPXT | L’arte di abitare.',
    description:
      'Arredi, materia e luce. Una nuova prospettiva sul design italiano.',
    images: [
      {
        url: '/images/hero.webp',
        width: 1920,
        height: 1080,
        alt: 'SHOPXT',
      },
    ],
    locale: 'it_IT',
    type: 'website',
  },
  icons: { icon: '/icons/favicon.svg' },
  twitter: { card: 'summary_large_image', images: ['/images/hero.webp'] },
};
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#454B3D',
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it">
      <head>
        <link
          rel="preload"
          href="/fonts/cormorant-garamond.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/manrope.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <DemoProvider>
          <Shell>{children}</Shell>
        </DemoProvider>
      </body>
    </html>
  );
}
