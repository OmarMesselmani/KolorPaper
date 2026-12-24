import { searchColoringPages, toColoringCardData } from "@/lib/data";
import { localizeColoringPages } from "@/lib/i18n-data";
import { buildAlternates } from "@/lib/seo";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import PaginatedGrid from "@/components/PaginatedGrid";
import Breadcrumbs from "@/components/Breadcrumbs";
import FilterDrawer from "@/components/FilterDrawer";
import { Metadata } from "next";

export function buildLocalizedSearchMetadata(locale: Exclude<Locale, 'en'>): Metadata {
  const dict = getDictionary(locale);
  return {
    title: dict.search.title,
    alternates: buildAlternates('/search', locale),
    robots: { index: false, follow: true },
  };
}

export default async function LocalizedSearchView({
  locale,
  searchParams,
}: {
  locale: Exclude<Locale, 'en'>;
  searchParams: { q?: string; difficulty?: string; ageGroup?: string; style?: string };
}) {
  const { q, difficulty, ageGroup, style } = searchParams;
  const query = q?.trim() || "";
  const dict = getDictionary(locale);

  const hasFilters = !!(query || difficulty || ageGroup || style);
  const rawResults = hasFilters
    ? await searchColoringPages(query, { difficulty, ageGroup, style })
    : [];
  const results = await localizeColoringPages(rawResults, locale);

  return (
    <>
      <div className="max-w-[1240px] mx-auto px-6 pt-8">
        <Breadcrumbs paths={[{ title: dict.search.title, href: `/${locale}/search` }]} locale={locale} />
      </div>

      <div className="max-w-[1240px] mx-auto px-6 pb-16 mt-8">
        <div className="w-full">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-4xl font-bold text-[#0F0728] dark:text-gray-100 flex items-center gap-2 md:gap-3 before:content-[''] before:block before:w-1 before:h-6 md:before:h-8 before:bg-purple-600 before:rounded-sm m-0">
              {query
                ? dict.search.resultsFor.replace('{query}', query)
                : hasFilters
                  ? dict.search.filteredResults
                  : dict.search.title}
            </h2>
            <FilterDrawer />
          </div>

          {hasFilters ? (
            results.length > 0 ? (
              <PaginatedGrid
                pages={results.map((p) => toColoringCardData(p, true))}
                locale={locale}
              />
            ) : (
              <div className="text-center p-16 bg-white dark:bg-gray-900 rounded-2xl text-gray-500 dark:text-gray-400 border-2 border-dashed border-black/5 dark:border-white/5">
                <p className="text-lg font-bold mb-2">{dict.search.noResults}</p>
                <p className="text-sm">{dict.search.adjustFilters}</p>
              </div>
            )
          ) : (
            <div className="text-center p-16 bg-white dark:bg-gray-900 rounded-2xl text-gray-500 dark:text-gray-400 border-2 border-dashed border-black/5 dark:border-white/5">
              <p className="text-lg font-bold mb-2">{dict.search.startPrompt}</p>
              <p className="text-sm">{dict.search.startHint}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
