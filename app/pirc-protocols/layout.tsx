import type { Metadata } from 'next';

const title = 'PiRC 1-50 Protocols | KOSASIH PiRC';
const description =
  'Browse all 50 frozen Genesis Eternal PiRC protocol proposals by KOSASIH, independent and forked from PiNetwork/PiRC. Testnet demo only, no real Pi.';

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

export default function PircProtocolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
