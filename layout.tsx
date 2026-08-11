import type { Metadata } from 'next';
import { Space_Grotesk, Sora, Inter } from 'next/font/google';
import './globals.css';
import { seo, identity } from '@/data/profile';
import BackgroundEffects from '@/components/BackgroundEffects';
import CursorEffect from '@/components/CursorEffect';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  openGraph: {
    title: seo.title,
    description: seo.description,
    siteName: identity.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.title,
    description: seo.description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${sora.variable} ${inter.variable}`}>
      <body>
        <BackgroundEffects />
        <CursorEffect />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
