import type { MetadataRoute } from 'next';
import { COMPANY } from '@/lib/company';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = COMPANY.siteUrl;
  const lastModified = new Date('2026-12-01T00:00:00.000Z');

  return [
    {
      url: `${base}/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1.0,
    },
    {
      url: `${base}/studio/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${base}/products/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${base}/products/vanguard/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${base}/products/nira/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${base}/contact/`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.8,
    },
  ];
}
