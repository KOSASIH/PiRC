import type { Metadata } from 'next';

const title = 'Audit & Mainnet Readiness | KOSASIH PiRC';
const description =
  'Review Genesis Eternal 1-50 freeze status, 50/50 contract build checks, and 6/6 hash verification records for the independent KOSASIH PiRC testnet demo.';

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

export default function AuditLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
