'use client';
import { useState } from "react";
import { ColoringCardData } from "@/types";
import ColoringCard from "./ColoringCard";
import LoadMore from "./LoadMore";

export default function PaginatedGrid({ pages, columns = 5 }: { pages: ColoringCardData[], columns?: 4 | 5 }) {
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
              <ColoringCard page={page} />
            </div>
          );
        })}
      </div>

      {hasMore && (
        <LoadMore 
          onClick={loadMore} 
          label="See More..." 
        />
      )}
      {!hasMore && <div className="pb-16"></div>}
    </>
  );
}
