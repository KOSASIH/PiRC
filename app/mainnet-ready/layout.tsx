import type { Metadata } from 'next';

const title = 'Mainnet Ready Pack | KOSASIH PiRC';
const description =
  'Review the independent KOSASIH PiRC Mainnet Ready Pack: 50 frozen protocols, 50/50 build checks, 6/6 audit hashes, whitepaper, and FAQ. Prepared testnet demo only, not submitted or adopted yet.';
const ogTitle = 'Mainnet Ready Pack - KOSASIH PiRC';
const ogDescription =
  'Independent community proposal. 50 frozen protocols. Build 50/50 PASS. Audit 6/6 Hash Verified. Testnet demo only. Prepared, not submitted yet.';
const siteUrl = 'https://pi-rc-eight.vercel.app';

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title: ogTitle,
    description: ogDescription,
    url: siteUrl,
    type: 'website',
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
    title: ogTitle,
    description: ogDescription,
    images: ['https://pi-rc-eight.vercel.app/og-image.png'],
  },
};

export default function MainnetReadyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
