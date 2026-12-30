import type { Metadata } from 'next';

const title = 'FAQ & Contact | KOSASIH PiRC';
const description =
  'Frequently asked questions about KOSASIH PiRC, an independent protocol proposal layer for Pi Network. Testnet demo only, not affiliated with Pi Core Team.';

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

export default function FaqLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
