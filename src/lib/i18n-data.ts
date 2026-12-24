import { prisma } from '@/lib/db';
import { defaultLocale, type Locale } from '@/i18n/config';
import type { Category, ColoringPage } from '@/types';

export type LocalizedResult<T> = T & {
  hasTranslation: boolean;
};

interface CategoryTranslationRow {
  categoryId: string;
  title: string;
  description: string | null;
  imageAlt: string | null;
}

interface ColoringPageTranslationRow {
  pageId: string;
  title: string;
  description: string | null;
  imageAlt: string | null;
  tags: string | null;
}

const D1_IN_CHUNK_SIZE = 50;

function chunkArray<T>(items: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

/**
 * Apply stored translations to a list of categories for a given locale.
 * Falls back safely to the original English fields when a translation row
 * does not exist yet or if the locale is the default locale.
 */
export async function localizeCategories(
  categories: Category[],
  locale: Locale
): Promise<LocalizedResult<Category>[]> {
  if (locale === defaultLocale || categories.length === 0) {
    return categories.map((cat) => ({ ...cat, hasTranslation: locale === defaultLocale }));
  }

  try {
    const uniqueIds = Array.from(new Set(categories.map((c) => c.id)));
    const chunks = chunkArray(uniqueIds, D1_IN_CHUNK_SIZE);
    const chunkResults = await Promise.all(
      chunks.map((ids) =>
        prisma.categoryTranslation.findMany({
          where: { locale, categoryId: { in: ids } },
        }) as Promise<CategoryTranslationRow[]>
      )
    );
    const translations: CategoryTranslationRow[] = chunkResults.flat();
    const byId = new Map<string, CategoryTranslationRow>(
      translations.map((t) => [t.categoryId, t])
    );

    return categories.map((cat) => {
      const tr = byId.get(cat.id);
      if (!tr) return { ...cat, hasTranslation: false };
      return {
        ...cat,
        title: tr.title || cat.title,
        description: tr.description ?? cat.description,
        hasTranslation: true,
      };
    });
  } catch (error) {
    console.error('Failed to localize categories:', error);
    return categories.map((cat) => ({ ...cat, hasTranslation: false }));
  }
}

export async function localizeCategory(
  category: Category | null,
  locale: Locale
): Promise<LocalizedResult<Category> | null> {
  if (!category) return null;
  const [localized] = await localizeCategories([category], locale);
  return localized ?? null;
}

/**
 * Apply stored translations to a list of coloring pages for a given locale.
 * Falls back safely to the original English fields when no translation exists.
 */
export async function localizeColoringPages(
  pages: ColoringPage[],
  locale: Locale
): Promise<LocalizedResult<ColoringPage>[]> {
  if (locale === defaultLocale || pages.length === 0) {
    return pages.map((page) => ({ ...page, hasTranslation: locale === defaultLocale }));
  }

  try {
    const uniqueIds = Array.from(new Set(pages.map((p) => p.id)));
    const chunks = chunkArray(uniqueIds, D1_IN_CHUNK_SIZE);
    const chunkResults = await Promise.all(
      chunks.map((ids) =>
        prisma.coloringPageTranslation.findMany({
          where: { locale, pageId: { in: ids } },
        }) as Promise<ColoringPageTranslationRow[]>
      )
    );
    const translations: ColoringPageTranslationRow[] = chunkResults.flat();
    const byId = new Map<string, ColoringPageTranslationRow>(
      translations.map((t) => [t.pageId, t])
    );

    return pages.map((page) => {
      const tr = byId.get(page.id);
      if (!tr) return { ...page, hasTranslation: false };
      return {
        ...page,
        title: tr.title || page.title,
        description: tr.description ?? page.description,
        imageAlt: tr.imageAlt ?? page.imageAlt,
        tags: tr.tags ? (tr.tags as unknown as string[]) : page.tags,
        hasTranslation: true,
      };
    });
  } catch (error) {
    console.error('Failed to localize coloring pages:', error);
    return pages.map((page) => ({ ...page, hasTranslation: false }));
  }
}

export async function localizeColoringPage(
  page: ColoringPage | null,
  locale: Locale
): Promise<LocalizedResult<ColoringPage> | null> {
  if (!page) return null;
  const [localized] = await localizeColoringPages([page], locale);
  return localized ?? null;
}

/**
 * Fetch IDs of coloring pages and categories that have a translation for a locale.
 * Used by sitemap.ts so only genuinely translated URLs are submitted to Google.
 */
export async function getTranslatedEntityIds(locale: Locale): Promise<{
  pageIds: Set<string>;
  categoryIds: Set<string>;
  postIds: Set<string>;
  tagIds: Set<string>;
}> {
  if (locale === defaultLocale) {
    return {
      pageIds: new Set(),
      categoryIds: new Set(),
      postIds: new Set(),
      tagIds: new Set(),
    };
  }

  try {
    const [pages, categories, posts, tags]: [
      Array<{ pageId: string }>,
      Array<{ categoryId: string }>,
      Array<{ postId: string }>,
      Array<{ tagId: string }>
    ] = await Promise.all([
      prisma.coloringPageTranslation.findMany({ where: { locale }, select: { pageId: true } }),
      prisma.categoryTranslation.findMany({ where: { locale }, select: { categoryId: true } }),
      prisma.blogPostTranslation.findMany({ where: { locale }, select: { postId: true } }),
      prisma.tagTranslation.findMany({ where: { locale }, select: { tagId: true } }),
    ]);

    return {
      pageIds: new Set(pages.map((p) => p.pageId)),
      categoryIds: new Set(categories.map((c) => c.categoryId)),
      postIds: new Set(posts.map((p) => p.postId)),
      tagIds: new Set(tags.map((t) => t.tagId)),
    };
  } catch (error) {
    console.error('Failed to fetch translated entity IDs:', error);
    return {
      pageIds: new Set(),
      categoryIds: new Set(),
      postIds: new Set(),
      tagIds: new Set(),
    };
  }
}
