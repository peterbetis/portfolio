import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ThemeProviderWrapper } from '@/components/providers/ThemeProviderWrapper';
import { AnimatedBackground } from '@/components/background/AnimatedBackground';
import { Navbar } from '@/components/navbar/Navbar';
import { Footer } from '@/components/footer/Footer';

export const metadata: Metadata = {
  title: 'Pedro Carmona | Senior Software Engineer',
  description: 'Software Engineer with 15+ years building scalable, responsive web applications with React, TypeScript, Node.js, Next.js and Svelte. Full-stack engineering, performance, accessibility and AI engineering.',
  keywords: ['Pedro Carmona', 'Senior Software Engineer', 'Software Engineer', 'React', 'TypeScript', 'Next.js', 'Svelte', 'Node.js', 'Express', 'Full-Stack', 'Microfrontends', 'GraphQL', 'Redux', 'AI'],
  authors: [{ name: 'Pedro Carmona' }],
  creator: 'Pedro Carmona',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://pedro-carmona.web.app',
    title: 'Pedro Carmona | Senior Software Engineer',
    description: 'Software Engineer with 15+ years building scalable, responsive web applications with React, TypeScript, Node.js & modern JavaScript.',
    siteName: 'Pedro Carmona Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pedro Carmona | Senior Software Engineer',
    description: 'Software Engineer with 15+ years building scalable, responsive web applications with React, TypeScript, Node.js & modern JavaScript.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0f' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth light" suppressHydrationWarning>
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
      </head>
      <body className="theme-transition relative overflow-x-hidden antialiased">
        <ThemeProviderWrapper>
          <AnimatedBackground />
          <Navbar />
          {children}
          <Footer />
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}

