import type { Metadata } from 'next';
import { Space_Grotesk, Newsreader, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
  adjustFontFallback: false,
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://portfolio.pratyushpandey.tech'),
  title: 'Pratyush Kumar Pandey — AI Engineer & Full-Stack Systems Architect',
  description:
    'Portfolio of Pratyush Kumar Pandey — B.Tech CSE Engineer, AI Systems Builder, and Full-Stack Developer crafting LLM pipelines, RAG workflows, and resilient web platforms in Vijayawada, India.',
  openGraph: {
    title: 'Pratyush Kumar Pandey — AI Engineer & Full-Stack Systems Architect',
    description:
      'Production-ready AI systems, full-stack platforms, and tactile web interfaces engineered by Pratyush Kumar Pandey.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pratyush Kumar Pandey — AI Engineer & Full-Stack Developer',
    description:
      'Computer Science Engineer specializing in LLMs, RAG, Python, Java/Spring Boot, and Next.js.',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    viewportFit: 'cover',
  },
  themeColor: '#F5F2EB',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body>{children}</body>
    </html>
  );
}
