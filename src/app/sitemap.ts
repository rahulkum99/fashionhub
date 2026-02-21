import { MetadataRoute } from 'next';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fashionhub.example.com';

const staticRoutes = [
  '',
  '/categories',
  '/women',
  '/girls',
  '/new-arrivals',
  '/sale',
  '/accessories',
  '/wishlist',
  '/cart',
  '/about',
  '/contact',
  '/faq',
  '/help',
  '/size-guide',
  '/shipping',
  '/returns',
  '/privacy',
  '/terms',
  '/cookies',
  '/track-order',
];

const categorySlugs = ['sarees', 'kurtis', 'dresses', 'lehengas', 'tops', 'jeans'];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: `${baseUrl}${path || '/'}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'daily' : 'weekly',
    priority: path === '' ? 1 : 0.8,
  }));

  const categoryEntries: MetadataRoute.Sitemap = categorySlugs.map((slug) => ({
    url: `${baseUrl}/category/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  return [...staticEntries, ...categoryEntries];
}
