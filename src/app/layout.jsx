import './globals.css';
import localFont from 'next/font/local';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Cursor from '@/components/Cursor';
import Reveal from '@/components/Reveal';
import SwRegister from '@/components/SwRegister';
import { site } from '@/config';

const syne = localFont({
  src: [
    { path: '../fonts/syne-latin-700-normal.woff2', weight: '700', style: 'normal' },
    { path: '../fonts/syne-latin-800-normal.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--font-syne',
  display: 'swap',
});
const inter = localFont({
  src: '../fonts/inter-latin-wght-normal.woff2',
  weight: '100 900',
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'CucumberSalt — Production House', template: '%s — CucumberSalt' },
  description: site.description,
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: 'CucumberSalt — Production House',
    description: site.description,
    images: [{ url: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/home/hero-poster-1280.webp`, width: 1280, height: 676 }],
  },
  twitter: { card: 'summary_large_image' },
};
export const viewport = { themeColor: '#080808', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Cursor />
        <Nav />
        <main>{children}</main>
        <Footer />
        <Reveal />
        <SwRegister />
      </body>
    </html>
  );
}
