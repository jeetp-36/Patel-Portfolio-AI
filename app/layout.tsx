import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AuthProvider } from '@/lib/auth-context';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import { PWARegister } from '@/components/pwa/pwa-register';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const siteUrl = 'https://patelportfolio.ai';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Patel Portfolio AI — Build your AI-powered portfolio',
    template: '%s — Patel Portfolio AI',
  },
  description:
    'Create a stunning, AI-enhanced portfolio website. Manage projects, skills, experiences, and blog posts with an intelligent dashboard.',
  keywords: [
    'portfolio builder', 'AI portfolio', 'developer portfolio',
    'portfolio website', 'resume builder', 'AI resume',
    'personal website', 'developer tools', 'glassmorphism',
  ],
  authors: [{ name: 'Patel Portfolio AI' }],
  creator: 'Patel Portfolio AI',
  publisher: 'Patel Portfolio AI',
  manifest: '/manifest.json',
  applicationName: 'Patel Portfolio AI',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Patel AI',
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/icons/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/favicon-16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Patel Portfolio AI',
    title: 'Patel Portfolio AI — Build your AI-powered portfolio',
    description:
      'Create a stunning, AI-enhanced portfolio website with an intelligent dashboard, 3D visuals, and glassmorphism design.',
    images: [
      {
        url: '/icons/icon-512.png',
        width: 512,
        height: 512,
        alt: 'Patel Portfolio AI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Patel Portfolio AI — Build your AI-powered portfolio',
    description:
      'Create a stunning, AI-enhanced portfolio website with an intelligent dashboard.',
    images: ['/icons/icon-512.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const themeColor = '#0ea5e9';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Patel AI" />
        <meta name="application-name" content="Patel Portfolio AI" />
        <meta name="theme-color" content="#0ea5e9" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
        <link rel="icon" href="/icons/favicon-32.png" />
      </head>
      <body className={inter.className}>
        <ThemeProvider>
          <AuthProvider>
            {children}
            <Toaster position="bottom-right" richColors />
            <PWARegister />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
