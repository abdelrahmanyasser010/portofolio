import type { Metadata, Viewport } from 'next';
import { Cairo, Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { LanguageProvider } from '@/context/LanguageContext';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  weight: ['500', '600', '700', '800'],
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  weight: ['400', '500', '600'],
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#080B10',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      'https://abdelrahmanyasserportfolio-git-v3-tog3.vercel.app'
  ),
  title: 'Abdelrahman Yasser | Flutter Software Engineer — Cairo',
  description:
    'Software Engineer in Cairo building POS & ERP systems and Flutter mobile apps that keep working offline and sync automatically. 13 shipped products across Android, iOS, Windows, and Web.',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'Abdelrahman Yasser | Flutter Software Engineer — Cairo',
    description:
      'POS & ERP systems and mobile apps that keep working offline — 13 shipped products across Android, iOS, Windows & Web.',
    type: 'website',
    images: [
      {
        url: '/assets/og-preview.png',
        width: 1200,
        height: 630,
        alt: 'Abdelrahman Yasser — Flutter Software Engineer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdelrahman Yasser | Flutter Software Engineer — Cairo',
    description:
      'POS & ERP systems and mobile apps that keep working offline — 13 shipped products across Android, iOS, Windows & Web.',
    images: ['/assets/og-preview.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${plusJakarta.variable} ${cairo.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#080B10] font-sans text-slate-100 antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
