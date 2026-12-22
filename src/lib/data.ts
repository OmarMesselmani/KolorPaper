import { cache } from "react";
import { Category, ColoringCardData, ColoringPage, NavCategory } from "@/types";
import { prisma } from "@/lib/db";

export function toColoringCardData(page: ColoringPage, includeAlt: boolean = true): ColoringCardData {
  return {
    id: page.id,
    title: page.title,
    slug: page.slug,
    thumbnailUrl: page.thumbnailUrl,
    ...(includeAlt && page.imageAlt ? { imageAlt: page.imageAlt } : {}),
    categorySlug: page.categorySlug,
    ...(page.subCategorySlug ? { subCategorySlug: page.subCategorySlug } : {}),
    views: page.views,
    downloads: page.downloads,
    likes: page.likes,
    createdAt: page.createdAt,
  };
}

export function toNavCategory(cat: Category): NavCategory {
  return {
    id: cat.id,
    title: cat.title,
    slug: cat.slug,
    ...(cat.parentSlug ? { parentSlug: cat.parentSlug } : {}),
  };
}

// Remove API_URL as we now fetch directly from the database in Server Components

export async function getAllCategories(): Promise<Category[]> {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { sortOrder: "asc" },
      include: {
        _count: {
          select: { pages: true, subPages: true }
        }
      }
    });
    return JSON.parse(JSON.stringify(categories));
  } catch (error) {
    console.error("Failed to fetch all categories:", error);
    return [];
  }
}

export async function getCategories(parentSlug?: string): Promise<Category[]> {
  try {
    const where = parentSlug ? { parentSlug } : { parentSlug: null };
    const categories = await prisma.category.findMany({
      where,
      orderBy: { sortOrder: "asc" },
      include: {
        _count: {
          select: { pages: true, subPages: true }
        }
      }
    });
    return JSON.parse(JSON.stringify(categories));
  } catch (error) {
    console.error("Failed to fetch categories:", error);
    return [];
  }
}

export async function getAllSubcategories(): Promise<Category[]> {
  try {
    const subcategories = await prisma.category.findMany({
      where: { parentSlug: { not: null } },
      orderBy: { sortOrder: "asc" },
      include: {
        _count: {
          select: { pages: true, subPages: true }
        }
      }
    });
    return JSON.parse(JSON.stringify(subcategories));
  } catch (error) {
    console.error("Failed to fetch all subcategories:", error);
    return [];
  }
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  try {
    const category = await prisma.category.findUnique({
      where: { slug },
      include: {
        children: {
          orderBy: { sortOrder: "asc" },
          include: {
            _count: {
              select: { pages: true, subPages: true }
            }
          }
        },
        _count: {
          select: { pages: true, subPages: true }
        }
      }
    });
    return category ? JSON.parse(JSON.stringify(category)) : null;
  } catch (error) {
    console.error("Failed to fetch category by slug:", error);
    return null;
  }
}

/**
 * Deterministic cyclic window: returns `count` items starting at `start`, wrapping around.
 * Used for internal linking so every page gets stable links AND the whole list gets covered.
 */
export function cyclicSlice<T>(list: T[], start: number, count: number): T[] {
  if (list.length === 0) return [];
  const n = Math.min(count, list.length);
  const s = ((start % list.length) + list.length) % list.length;
  return Array.from({ length: n }, (_, i) => list[(s + i) % list.length]);
}

export async function getColoringPages(
  categorySlug: string,
  filters?: { difficulty?: string; ageGroup?: string },
  limit: number = 100
): Promise<ColoringPage[]> {
  try {
    const where: any = { published: true };
    if (categorySlug) {
      where.OR = [
        { categorySlug },
        { subCategorySlug: categorySlug }
      ];
    }
    if (filters?.difficulty) where.difficulty = filters.difficulty;
    if (filters?.ageGroup) where.ageGroup = filters.ageGroup;

    const pages = await prisma.coloringPage.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: limit,
      include: {
        category: { select: { title: true, slug: true } },
        subCategory: { select: { title: true, slug: true } }
      }
    });
    return JSON.parse(JSON.stringify(pages));
  } catch (error) {
    console.error("Failed to fetch coloring pages:", error);
    return [];
  }
}

export async function getAllColoringPages(): Promise<ColoringPage[]> {
  try {
    const pages = await prisma.coloringPage.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: 10000,
      include: {
        category: { select: { title: true, slug: true } },
        subCategory: { select: { title: true, slug: true } }
      }
    });
    return JSON.parse(JSON.stringify(pages));
  } catch (error) {
    console.error("Failed to fetch all coloring pages:", error);
    return [];
  }
}

export async function getColoringPageBySlug(slug: string): Promise<ColoringPage | null> {
  try {
    const page = await prisma.coloringPage.findUnique({
      where: { slug },
      include: {
        category: { select: { title: true, slug: true } },
        subCategory: { select: { title: true, slug: true } }
      }
    });
    return page ? JSON.parse(JSON.stringify(page)) : null;
  } catch (error) {
    console.error("Failed to fetch coloring page by slug:", error);
    return null;
  }
}

export async function searchColoringPages(
  query: string,
  filters?: { difficulty?: string; ageGroup?: string; style?: string }
): Promise<ColoringPage[]> {
  try {
    const where: any = { published: true };
    if (filters?.difficulty) where.difficulty = filters.difficulty;
    if (filters?.ageGroup) where.ageGroup = filters.ageGroup;
    if (filters?.style) where.style = { equals: filters.style, mode: 'insensitive' };

    if (query) {
      const searchLower = query.toLowerCase().trim();
      const matchedCategories: Array<{ slug: string }> =
        await prisma.category.findMany({
          where: { title: { contains: searchLower } },
          select: { slug: true }
        });

      const categorySlugs: string[] = matchedCategories.map(
        (c: { slug: string }) => c.slug
      );

      where.AND = [
        {
          OR: [
            { title: { contains: query } },
            { description: { contains: query } },
            { tags: { contains: query } },
            { categorySlug: { in: categorySlugs } },
            ...(categorySlugs.length > 0 ? [{ subCategorySlug: { in: categorySlugs } }] : [])
          ]
        }
      ];
    }

    const pages = await prisma.coloringPage.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 100,
      include: {
        category: { select: { title: true, slug: true } },
        subCategory: { select: { title: true, slug: true } }
      }
    });
    return JSON.parse(JSON.stringify(pages));
  } catch (error) {
    console.error("Failed to search coloring pages:", error);
    return [];
  }
}

export async function getPagesByTag(
  tag: string,
  filters?: { difficulty?: string; ageGroup?: string }
): Promise<ColoringPage[]> {
  try {
    const where: any = { published: true, tags: { contains: '"' + tag + '"' } };
    if (filters?.difficulty) where.difficulty = filters.difficulty;
    if (filters?.ageGroup) where.ageGroup = filters.ageGroup;

    const pages = await prisma.coloringPage.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 100,
      include: {
        category: { select: { title: true, slug: true } },
        subCategory: { select: { title: true, slug: true } }
      }
    });
    return JSON.parse(JSON.stringify(pages));
  } catch (error) {
    console.error("Failed to fetch coloring pages by tag:", error);
    return [];
  }
}

const HOME_PAGE_INCLUDE = {
  category: { select: { title: true, slug: true } },
  subCategory: { select: { title: true, slug: true } },
};

// Fetch only the data the home page actually needs (3 sorted lists)
// instead of pulling all 10,000 rows and sorting client-side.
export async function getHomePageData(limit: number = 120): Promise<{
  newest: ColoringPage[];
  mostDownloaded: ColoringPage[];
  mostLiked: ColoringPage[];
}> {
  try {
    const where = { published: true };
    const [newest, mostDownloaded, mostLiked] = await Promise.all([
      prisma.coloringPage.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: limit,
        include: HOME_PAGE_INCLUDE,
      }),
      prisma.coloringPage.findMany({
        where,
        orderBy: { downloads: "desc" },
        take: limit,
        include: HOME_PAGE_INCLUDE,
      }),
      prisma.coloringPage.findMany({
        where,
        orderBy: { likes: "desc" },
        take: limit,
        include: HOME_PAGE_INCLUDE,
      }),
    ]);
    return {
      newest: JSON.parse(JSON.stringify(newest)),
      mostDownloaded: JSON.parse(JSON.stringify(mostDownloaded)),
      mostLiked: JSON.parse(JSON.stringify(mostLiked)),
    };
  } catch (error) {
    console.error("Failed to fetch home page data:", error);
    return { newest: [], mostDownloaded: [], mostLiked: [] };
  }
}

export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// React cache() deduplicates calls with the same arguments within a single
// server request. generateMetadata and the page component now share results
// instead of hitting the database twice for the same slug.
export const cachedGetColoringPageBySlug = cache(getColoringPageBySlug);
export const cachedGetCategoryBySlug = cache(getCategoryBySlug);
export const cachedGetAllCategories = cache(getAllCategories);
export const cachedGetColoringPages = cache(getColoringPages);
export const cachedGetAllSubcategories = cache(getAllSubcategories);

export async function getTopDownloadedSubcategories(limit: number = 20): Promise<Category[]> {
  try {
    const [allCategories, downloadGroups] = await Promise.all([
      cachedGetAllCategories(),
      prisma.coloringPage.groupBy({
        by: ["subCategorySlug"],
        where: {
          published: true,
          subCategorySlug: { not: null },
        },
        _sum: {
          downloads: true,
        },
      }),
    ]);

    const downloadsBySlug = new Map<string, number>();
    for (const row of downloadGroups) {
      if (row.subCategorySlug) {
        downloadsBySlug.set(row.subCategorySlug, row._sum.downloads ?? 0);
      }
    }

    return allCategories
      .filter((cat) => Boolean(cat.parentSlug))
      .sort((a, b) => {
        const diff = (downloadsBySlug.get(b.slug) ?? 0) - (downloadsBySlug.get(a.slug) ?? 0);
        if (diff !== 0) return diff;
        return (b._count?.subPages ?? 0) - (a._count?.subPages ?? 0);
      })
      .slice(0, limit);
  } catch (error) {
    console.error("Failed to fetch top downloaded subcategories:", error);
    const allCategories = await cachedGetAllCategories();
    return allCategories.filter((cat) => Boolean(cat.parentSlug)).slice(0, limit);
  }
}

export async function getAllCustomTagNames(): Promise<string[]> {
  try {
    const tags = await prisma.tag.findMany({ select: { name: true } });
    return tags.map((t: { name: string }) => t.name);
  } catch (error) {
    console.error("Failed to fetch custom tag names:", error);
    return [];
  }
}
export const cachedGetAllCustomTagNames = cache(getAllCustomTagNames);

// ── Sitemap-optimised queries (minimal columns, no caching needed) ──

type SitemapCategory = { id: string; slug: string; parentSlug: string | null; updatedAt: Date };
type SitemapPage = { id: string; slug: string; categorySlug: string; subCategorySlug: string | null; updatedAt: Date; imageUrl: string };
type SitemapPost = { slug: string; updatedAt: Date };
type SitemapTag = { name: string; updatedAt: Date };

export async function getSitemapCategories(): Promise<SitemapCategory[]> {
  try {
    return await prisma.category.findMany({
      select: { id: true, slug: true, parentSlug: true, updatedAt: true },
      orderBy: { sortOrder: "asc" },
    });
  } catch (error) {
    console.error("Failed to fetch sitemap categories:", error);
    return [];
  }
}

export async function getSitemapColoringPages(): Promise<SitemapPage[]> {
  try {
    return await prisma.coloringPage.findMany({
      where: { published: true },
      select: {
        id: true,
        slug: true,
        categorySlug: true,
        subCategorySlug: true,
        updatedAt: true,
        imageUrl: true,
      },
    });
  } catch (error) {
    console.error("Failed to fetch sitemap coloring pages:", error);
    return [];
  }
}

export async function getSitemapBlogPosts(): Promise<SitemapPost[]> {
  try {
    return await prisma.blogPost.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true },
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Failed to fetch sitemap blog posts:", error);
    return [];
  }
}

export async function getSitemapTags(): Promise<SitemapTag[]> {
  try {
    return await prisma.tag.findMany({
      select: { name: true, updatedAt: true },
    });
  } catch (error) {
    console.error("Failed to fetch sitemap tags:", error);
    return [];
  }
}
