import localFont from 'next/font/local';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { getSite } from '@/lib/content';
import { THEME_SCRIPT } from '@/lib/csp';
import { themeCss } from '@/lib/themes';
import './globals.css';

const instrument = localFont({
  src: [
    { path: './fonts/instrument-serif-latin-400-normal.woff2', style: 'normal', weight: '400' },
    { path: './fonts/instrument-serif-latin-400-italic.woff2', style: 'italic', weight: '400' },
  ],
  variable: '--font-instrument',
  display: 'swap',
});

export async function generateMetadata() {
  const { seo, profile } = await getSite();
  return {
    metadataBase: new URL(seo.url),
    title: { default: seo.title, template: `%s · ${profile.name}` },
    description: seo.description,
    authors: [{ name: profile.name }],
    alternates: { canonical: '/' },
    openGraph: {
      type: 'website',
      url: seo.url,
      title: seo.title,
      description: seo.description,
      siteName: profile.name,
      images: seo.ogImage ? [{ url: seo.ogImage, width: 1200, height: 630 }] : [],
    },
    twitter: { card: 'summary_large_image', title: seo.title, description: seo.description },
    icons: { icon: '/favicon.svg' },
  };
}

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0c1110' },
  ],
};

// The saved theme is applied by THEME_SCRIPT before first paint (no flash).

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${instrument.variable}`}
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss() }} />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-bg text-fg">{children}</body>
    </html>
  );
}
