import type { Metadata } from 'next';

const title = 'Staking Simulation (Demo) | KOSASIH PiRC';
const description =
  'Simulate locking Pi to preview Pi Score weighting changes on KOSASIH PiRC. Testnet demo only—no real Pi moves, no transactions, and stored locally in your browser.';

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

export default function StakingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
