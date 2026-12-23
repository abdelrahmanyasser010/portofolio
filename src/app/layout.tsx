import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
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
  title: 'Abdelrahman Yasser | Software Engineer — Interactive Portfolio',
  description:
    'Software Engineer with 3+ years shipping production Android, iOS, Windows desktop POS, and web applications. Explore apps interactively with Dev X-Ray architecture overlays.',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'Abdelrahman Yasser — Software Engineer',
    description:
      'Interactive morphing portfolio showcasing 10+ shipped apps across mobile, Windows POS desktop, and web platforms.',
    type: 'website',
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
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#080B10] font-sans text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
