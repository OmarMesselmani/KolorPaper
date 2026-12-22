'use client';
import { useState } from "react";
import { ColoringCardData } from "@/types";
import ColoringCard from "./ColoringCard";
import LoadMore from "./LoadMore";
import { defaultLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default function PaginatedGrid({ pages, columns = 5, locale = defaultLocale }: { pages: ColoringCardData[], columns?: 4 | 5, locale?: Locale }) {
  const dict = getDictionary(locale);
  const itemsPerPage = 16;
  const [visibleCount, setVisibleCount] = useState(itemsPerPage);

  const visiblePages = pages.slice(0, visibleCount);
  const hasMore = visibleCount < pages.length;

  const loadMore = () => {
    setVisibleCount(prev => prev + itemsPerPage);
  };

  const lgColsClass = columns === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-5';

  return (
    <>
      <div className={`grid grid-cols-2 md:grid-cols-3 ${lgColsClass} gap-4 sm:gap-6 pb-8`}>
        {visiblePages.map((page, index) => {
          const is16th = (index + 1) % 16 === 0;
          const hideOnDesktop = columns === 5 && is16th;
          
          return (
            <div key={page.id} className={hideOnDesktop ? "md:hidden" : ""}>
              <ColoringCard page={page} locale={locale} />
            </div>
          );
        })}
      </div>

      {hasMore && (
        <LoadMore 
          onClick={loadMore} 
          label={dict.home.seeMore} 
        />
      )}
      {!hasMore && <div className="pb-16"></div>}
    </>
  );
}
