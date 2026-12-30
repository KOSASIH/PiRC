import type { Metadata } from 'next';

const title = 'Pi Score Leaderboard (Demo) | KOSASIH PiRC';
const description =
  'Explore the fictional Pi Score leaderboard on KOSASIH PiRC. Testnet demo only with sample rankings and weighting methodology for independent protocol review.';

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

export default function LeaderboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
