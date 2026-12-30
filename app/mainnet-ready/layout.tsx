import type { Metadata } from 'next';

const title = 'Mainnet Ready Pack | KOSASIH PiRC';
const description =
  'Review the independent KOSASIH PiRC Mainnet Ready Pack: 50 frozen protocols, 50/50 build checks, 6/6 audit hashes, whitepaper, and FAQ. Prepared testnet demo only, not submitted or adopted yet.';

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

export default function MainnetReadyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
