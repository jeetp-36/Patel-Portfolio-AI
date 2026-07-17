import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://patelportfolio.ai';
  const lastModified = new Date();

  return [
    { url: baseUrl, lastModified, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/login`, lastModified, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${baseUrl}/signup`, lastModified, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${baseUrl}/forgot-password`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/design-system`, lastModified, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/offline`, lastModified, changeFrequency: 'yearly', priority: 0.1 },
  ];
}
