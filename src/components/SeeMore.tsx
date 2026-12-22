import { ColoringPage } from "@/types";
import { cachedGetColoringPages, cyclicSlice, toColoringCardData } from "@/lib/data";
import { localizeColoringPages } from "@/lib/i18n-data";
import { defaultLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { prisma } from "@/lib/db";
import ColoringCard from "./ColoringCard";

export default async function SeeMore({ currentPage, locale = defaultLocale }: { currentPage: ColoringPage; locale?: Locale }) {
  const dict = getDictionary(locale);
  const sameCategoryPages = await cachedGetColoringPages(currentPage.categorySlug, undefined, 500);
  const currentIndex = sameCategoryPages.findIndex(p => p.id === currentPage.id);

  const candidatePages = sameCategoryPages.filter(p => {
    if (currentPage.subCategorySlug) {
      return p.subCategorySlug !== currentPage.subCategorySlug;
    }
    return p.id !== currentPage.id;
  });

  // Deterministic but distributed: the window start depends on this page's position,
  // so the output is stable across crawls while links cover the whole category.
  const candidates = cyclicSlice(
    candidatePages,
    Math.max(currentIndex, 0) * 10,
    candidatePages.length
  );

  const result: ColoringPage[] = [];
  const seenIds = new Set<string>([currentPage.id]);

  for (const p of candidates) {
    if (result.length >= 10) break;
    if (!seenIds.has(p.id)) {
      seenIds.add(p.id);
      result.push(p);
    }
  }

  // If we still need more pages, fetch a small random batch from the DB
  // instead of looping through every category one by one
  if (result.length < 10) {
    const needed = 10 - result.length;
    const excludeIds = Array.from(seenIds);
    try {
      const extraPages = await prisma.coloringPage.findMany({
        where: {
          published: true,
          categorySlug: { not: currentPage.categorySlug },
          id: { notIn: excludeIds },
        },
        take: needed * 3, // fetch a few extra to allow shuffling
        orderBy: { createdAt: "desc" },
        include: {
          category: { select: { title: true, slug: true } },
          subCategory: { select: { title: true, slug: true } },
        },
      });
      const parsed: ColoringPage[] = JSON.parse(JSON.stringify(extraPages));
      const extraCandidates = parsed;
      for (const p of extraCandidates) {
        if (result.length >= 10) break;
        if (!seenIds.has(p.id)) {
          seenIds.add(p.id);
          result.push(p);
        }
      }
    } catch (error) {
      console.error("Failed to fetch extra SeeMore pages:", error);
    }
  }

  if (result.length === 0) return null;

  const localizedResult = locale === defaultLocale
    ? result
    : await localizeColoringPages(result, locale);

  return (
    <aside data-nosnippet aria-label="More coloring pages" className="max-w-[1240px] mx-auto px-6 pb-16 print:hidden">
      <h2 className="text-3xl font-bold text-[#0F0728] dark:text-gray-100 mb-6 flex items-center gap-3 before:content-[''] before:block before:w-1 before:h-7 before:bg-purple-600 before:rounded-sm">
        {dict.coloringPage.seeMore}
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
        {localizedResult.map((page, index) => {
          let visibilityClass = "";
          if (index >= 8) {
            visibilityClass = "hidden lg:block";
          }
          
          return (
            <div key={page.id} className={visibilityClass}>
              <ColoringCard page={toColoringCardData(page, false)} decorativeImage locale={locale} />
            </div>
          );
        })}
      </div>
    </aside>
  );
}
