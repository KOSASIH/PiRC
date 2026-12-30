import type { Metadata } from 'next';

const title = 'Whitepaper v1.0 | KOSASIH PiRC';
const description =
  'Read the independent KOSASIH PiRC v1.0 whitepaper covering 50 frozen protocol proposals for Pi Network. Testnet demo only, with no real Pi and no promise of value.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: 'website',
    siteName: 'KOSASIH PiRC',
    images: ['/pwa-512x512.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/pwa-512x512.png'],
  },
};

export default function WhitepaperLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
