import { MetadataRoute } from 'next';
import {
  getSitemapCategories,
  getSitemapColoringPages,
  getSitemapBlogPosts,
  getSitemapTags,
} from '@/lib/data';
import { getTranslatedEntityIds } from '@/lib/i18n-data';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

  // Fetch all dynamic data in parallel; individual helpers already catch errors
  // and return [] on failure, so one broken source won't crash the whole sitemap.
  const [categories, pages, blogPosts, tags, esTranslated] = await Promise.all([
    getSitemapCategories(),
    getSitemapColoringPages(),
    getSitemapBlogPosts(),
    getSitemapTags(),
    getTranslatedEntityIds('es'),
  ] as const);

  const categoryEntries: MetadataRoute.Sitemap = categories.map((cat) => {
    const path = cat.parentSlug ? `/${cat.parentSlug}/${cat.slug}` : `/${cat.slug}`;
    const hasEs = esTranslated.categoryIds.has(cat.id);
    return {
      url: `${siteUrl}${path}`,
      lastModified: cat.updatedAt,
      changeFrequency: 'weekly',
      priority: 0.8,
      ...(hasEs
        ? {
            alternates: {
              languages: {
                en: `${siteUrl}${path}`,
                es: `${siteUrl}/es${path}`,
              },
            },
          }
        : {}),
    };
  });

  const esCategoryEntries: MetadataRoute.Sitemap = categories
    .filter((cat) => esTranslated.categoryIds.has(cat.id))
    .map((cat) => {
      const path = cat.parentSlug ? `/${cat.parentSlug}/${cat.slug}` : `/${cat.slug}`;
      return {
        url: `${siteUrl}/es${path}`,
        lastModified: cat.updatedAt,
        changeFrequency: 'weekly',
        priority: 0.8,
        alternates: {
          languages: {
            en: `${siteUrl}${path}`,
            es: `${siteUrl}/es${path}`,
          },
        },
      };
    });

  const pageEntries: MetadataRoute.Sitemap = pages.map((page) => {
    const path = page.subCategorySlug
      ? `/${page.categorySlug}/${page.subCategorySlug}/${page.slug}`
      : `/${page.categorySlug}/${page.slug}`;
    const hasEs = esTranslated.pageIds.has(page.id);
    return {
      url: `${siteUrl}${path}`,
      lastModified: page.updatedAt,
      changeFrequency: 'monthly',
      priority: 0.6,
      images: [page.imageUrl],
      ...(hasEs
        ? {
            alternates: {
              languages: {
                en: `${siteUrl}${path}`,
                es: `${siteUrl}/es${path}`,
              },
            },
          }
        : {}),
    };
  });

  const esPageEntries: MetadataRoute.Sitemap = pages
    .filter((page) => esTranslated.pageIds.has(page.id))
    .map((page) => {
      const path = page.subCategorySlug
        ? `/${page.categorySlug}/${page.subCategorySlug}/${page.slug}`
        : `/${page.categorySlug}/${page.slug}`;
      return {
        url: `${siteUrl}/es${path}`,
        lastModified: page.updatedAt,
        changeFrequency: 'monthly',
        priority: 0.6,
        images: [page.imageUrl],
        alternates: {
          languages: {
            en: `${siteUrl}${path}`,
            es: `${siteUrl}/es${path}`,
          },
        },
      };
    });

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

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
      alternates: {
        languages: {
          en: siteUrl,
          es: `${siteUrl}/es`,
        },
      },
    },
    {
      url: `${siteUrl}/es`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
      alternates: {
        languages: {
          en: siteUrl,
          es: `${siteUrl}/es`,
        },
      },
    },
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
    ...esCategoryEntries,
    ...pageEntries,
    ...esPageEntries,
    ...blogEntries,
    ...tagEntries,
  ];
}
