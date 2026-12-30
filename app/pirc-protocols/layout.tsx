import type { Metadata } from 'next';

const title = 'PiRC 1-50 Protocols | KOSASIH PiRC';
const description =
  'Browse all 50 frozen Genesis Eternal PiRC protocol proposals by KOSASIH, independent and forked from PiNetwork/PiRC. Testnet demo only, no real Pi.';
const ogTitle = 'KOSASIH PiRC - Genesis Eternal 1-50';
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

export default function PircProtocolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
