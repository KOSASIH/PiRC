import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Demo (Read-Only) | KOSASIH PiRC',
  description:
    'Read-only testnet demo dashboard displaying fictional metrics and local browser activity for KOSASIH PiRC. No admin access, no real data.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function AdminDemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
