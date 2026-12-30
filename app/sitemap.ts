import type { MetadataRoute } from 'next';

function getBaseUrl(): string {
  if (process.env.APP_URL) {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.replace(/\/+$/, '')}`;
  }
  return 'http://localhost:3000';
}

const ROUTES: Array<{
  path: string;
  priority: number;
  changeFrequency: 'daily' | 'weekly' | 'monthly';
}> = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/wallet', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/rwa', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/profile', priority: 0.6, changeFrequency: 'weekly' },
  { path: '/ai', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/pirc-protocols', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/audit', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/whitepaper', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/faq', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/leaderboard', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/staking', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/mainnet-ready', priority: 0.9, changeFrequency: 'monthly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const lastModified = new Date();

  return ROUTES.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
