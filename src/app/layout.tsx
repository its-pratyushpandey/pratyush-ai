import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const spaceGrotesk = localFont({
  src: './fonts/space-grotesk-latin.woff2',
  weight: '500 700',
  style: 'normal',
  variable: '--font-display',
  display: 'swap',
});

const newsreader = localFont({
  src: [
    {
      path: './fonts/newsreader-latin-normal.woff2',
      weight: '400 500',
      style: 'normal',
    },
    {
      path: './fonts/newsreader-latin-italic.woff2',
      weight: '400 500',
      style: 'italic',
    },
  ],
  variable: '--font-serif',
  display: 'swap',
});

const inter = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '400 700',
  style: 'normal',
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: './fonts/jetbrains-mono-latin.woff2',
  weight: '400 600',
  style: 'normal',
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
