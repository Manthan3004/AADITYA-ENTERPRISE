import type { MetadataRoute } from 'next';
import { PRODUCTS } from '@/lib/catalog';
import { SITE, abs } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITE.updated);
  return [
    { url: abs('/'), lastModified, changeFrequency: 'monthly', priority: 1 },
    ...PRODUCTS.map((p) => ({
      url: abs(`/products/${p.slug}`),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
