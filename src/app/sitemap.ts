import { MetadataRoute } from 'next';
import {
  getSitemapCategories,
  getSitemapColoringPages,
  getSitemapBlogPosts,
  getSitemapTags,
} from '@/lib/data';
import { getTranslatedEntityIds } from '@/lib/i18n-data';
import { nonDefaultLocales, type Locale } from '@/i18n/config';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

  const [categories, pages, blogPosts, tags, ...translatedLists] = await Promise.all([
    getSitemapCategories(),
    getSitemapColoringPages(),
    getSitemapBlogPosts(),
    getSitemapTags(),
    ...nonDefaultLocales.map((loc) => getTranslatedEntityIds(loc)),
  ]);

  const translatedByLocale = new Map<Locale, Awaited<ReturnType<typeof getTranslatedEntityIds>>>(
    nonDefaultLocales.map((loc, idx) => [loc, translatedLists[idx]])
  );

  const buildLanguagesMap = (path: string, availableLocales: Locale[]) => {
    if (availableLocales.length === 0) return undefined;
    const languages: Record<string, string> = {
      en: path === '/' ? siteUrl : `${siteUrl}${path}`,
    };
    for (const loc of availableLocales) {
      languages[loc] = path === '/' ? `${siteUrl}/${loc}` : `${siteUrl}/${loc}${path}`;
    }
    return { languages };
  };

  const categoryEntries: MetadataRoute.Sitemap = [];
  for (const cat of categories) {
    const path = cat.parentSlug ? `/${cat.parentSlug}/${cat.slug}` : `/${cat.slug}`;
    const activeLocales = nonDefaultLocales.filter((loc) =>
      translatedByLocale.get(loc)?.categoryIds.has(cat.id)
    );
    const alternates = buildLanguagesMap(path, activeLocales);

    categoryEntries.push({
      url: `${siteUrl}${path}`,
      lastModified: cat.updatedAt,
      changeFrequency: 'weekly',
      priority: 0.8,
      ...(alternates ? { alternates } : {}),
    });

    for (const loc of activeLocales) {
      categoryEntries.push({
        url: `${siteUrl}/${loc}${path}`,
        lastModified: cat.updatedAt,
        changeFrequency: 'weekly',
        priority: 0.8,
        ...(alternates ? { alternates } : {}),
      });
    }
  }

  const pageEntries: MetadataRoute.Sitemap = [];
  for (const page of pages) {
    const path = page.subCategorySlug
      ? `/${page.categorySlug}/${page.subCategorySlug}/${page.slug}`
      : `/${page.categorySlug}/${page.slug}`;
    const activeLocales = nonDefaultLocales.filter((loc) =>
      translatedByLocale.get(loc)?.pageIds.has(page.id)
    );
    const alternates = buildLanguagesMap(path, activeLocales);

    pageEntries.push({
      url: `${siteUrl}${path}`,
      lastModified: page.updatedAt,
      changeFrequency: 'monthly',
      priority: 0.6,
      images: [page.imageUrl],
      ...(alternates ? { alternates } : {}),
    });

    for (const loc of activeLocales) {
      pageEntries.push({
        url: `${siteUrl}/${loc}${path}`,
        lastModified: page.updatedAt,
        changeFrequency: 'monthly',
        priority: 0.6,
        images: [page.imageUrl],
        ...(alternates ? { alternates } : {}),
      });
    }
  }

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const tagEntries: MetadataRoute.Sitemap = tags.map((tag) => ({
    url: `${siteUrl}/tags/${encodeURIComponent(tag.name)}`,
    lastModified: tag.updatedAt,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  const homeAlternates = buildLanguagesMap('/', [...nonDefaultLocales]);

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
      ...(homeAlternates ? { alternates: homeAlternates } : {}),
    },
    ...nonDefaultLocales.map((loc) => ({
      url: `${siteUrl}/${loc}`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
      ...(homeAlternates ? { alternates: homeAlternates } : {}),
    })),
    {
      url: `${siteUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: new Date('2025-01-01'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: new Date('2025-01-01'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${siteUrl}/terms-of-use`,
      lastModified: new Date('2025-01-01'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${siteUrl}/privacy-policy`,
      lastModified: new Date('2025-01-01'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    ...categoryEntries,
    ...pageEntries,
    ...blogEntries,
    ...tagEntries,
  ];
}
