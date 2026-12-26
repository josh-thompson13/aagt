import type { MetadataRoute } from 'next';
import { resourceArticles } from '@/data/resourceArticles';
import { getBaseUrl } from '@/utils/Helpers';

export const dynamic = 'force-static';

const routes: Array<{
  path: string;
  priority: number;
  changeFrequency: 'weekly' | 'monthly' | 'yearly';
}> = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/business-loans/', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/investment-loans/', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/second-mortgages/', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/rates/', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/apply/', priority: 0.9, changeFrequency: 'yearly' },
  { path: '/about/', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/contact/', priority: 0.7, changeFrequency: 'yearly' },
  { path: '/faq/', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/resources/', priority: 0.5, changeFrequency: 'monthly' },
  ...resourceArticles.map((article) => ({
    path: `${article.path}/`,
    priority: 0.6,
    changeFrequency: 'monthly' as const,
  })),
  { path: '/privacy-policy/', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/terms-and-conditions/', priority: 0.3, changeFrequency: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const lastModified = new Date();
  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
