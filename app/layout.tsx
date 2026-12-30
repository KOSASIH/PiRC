import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';
import { EcosystemProvider } from '@/lib/ecosystem-context';
import { LanguageProvider } from '@/lib/language-context';
import { ThemeProvider } from '@/lib/theme-context';
import { Navbar } from '@/components/Navbar';
import { OfflineIndicator } from '@/components/OfflineIndicator';
import { AIBankerChat } from '@/components/AIBankerChat';
import { MobileBottomNav } from '@/components/MobileBottomNav';
import { Footer } from '@/components/Footer';

const SITE_TITLE = 'KOSASIH PiRC - 50 Protocol Proposals for Pi Network (Testnet Demo)';
const SITE_DESCRIPTION =
  'Independent PiRC protocol proposals by KOSASIH, forked from PiNetwork/PiRC. Genesis Eternal 1-50 frozen. Testnet demo only, not affiliated with Pi Core Team, no real Pi, no promise of profit.';

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'KOSASIH PiRC',
      description: SITE_DESCRIPTION,
      inLanguage: ['en', 'id'],
    },
    {
      '@type': 'SoftwareApplication',
      name: 'KOSASIH PiRC',
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Web',
      author: {
        '@type': 'Person',
        name: 'KOSASIH',
      },
      description:
        'Independent testnet demo showcasing 50 frozen PiRC protocol proposals for Pi Network. Forked from PiNetwork/PiRC. Not affiliated with Pi Core Team, no real Pi, no promise of profit.',
    },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('kosasih_pirc_theme');var l=s==='light'||(!s&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches);var r=document.documentElement;if(l){r.classList.remove('dark');r.classList.add('light');}else{r.classList.remove('light');r.classList.add('dark');}}catch(e){}})();`;

export const viewport: Viewport = {
  themeColor: '#D4AF37',
  width: 'device-width',
  initialScale: 1,
};

const OG_TITLE = 'KOSASIH PiRC - Genesis Eternal 1-50';
const OG_DESCRIPTION =
  'Independent community proposal. 50 frozen protocols. Build 50/50 PASS. Audit 6/6 Hash Verified. Testnet demo only. Prepared, not submitted yet.';
const SITE_URL = 'https://pi-rc-eight.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'PiRC',
  },
  icons: {
    icon: '/icon.svg',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    siteName: 'KOSASIH PiRC',
    images: [
      {
        url: 'https://pi-rc-eight.vercel.app/og-image.png',
        width: 1200,
        height: 630,
        alt: 'KOSASIH PiRC - Everything prepared. Nothing claimed.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: ['https://pi-rc-eight.vercel.app/og-image.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#F9C80E" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="PiRC" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="min-h-screen bg-[#090B10] text-gray-100 font-sans antialiased">
        <Script src="https://sdk.minepi.com/pi-sdk.js" strategy="afterInteractive" />
        <ThemeProvider>
          <LanguageProvider>
            <EcosystemProvider>
              <OfflineIndicator />
              <Navbar />
              <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">{children}</main>
              <AIBankerChat />
              <MobileBottomNav />
              <Footer />
            </EcosystemProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
