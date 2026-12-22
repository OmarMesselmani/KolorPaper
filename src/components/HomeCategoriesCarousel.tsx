import Link from "next/link";
import { Category } from "@/types";
import CategoryCard from "./CategoryCard";
import { defaultLocale, localizeHref, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

interface HomeCategoriesCarouselProps {
  categories: Category[];
  locale?: Locale;
}

export default function HomeCategoriesCarousel({ categories, locale = defaultLocale }: HomeCategoriesCarouselProps) {
  if (!categories || categories.length === 0) return null;

  const dict = getDictionary(locale);
  const displayCategories = categories.slice(0, 20);

  return (
    <div className="w-full max-w-[1240px] mx-auto px-6 mt-12 mb-16 relative">
      <h2 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-br from-purple-600 to-pink-500 bg-clip-text text-transparent text-center pb-2 mb-8">
        {dict.home.exploreThemes}
      </h2>

      {/* Category Cards: 2 per row (12 total) on mobile, 4 per row (16 total) on tablet, 5 per row (20 total) on desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
        {displayCategories.map((category, idx) => (
          <div 
            key={category.id} 
            className={idx >= 16 ? 'hidden lg:block' : idx >= 12 ? 'hidden sm:block' : ''}
          >
            <CategoryCard category={category} index={idx} locale={locale} />
          </div>
        ))}
      </div>

      {/* See All Categories Button */}
      <div className="mt-12 sm:mt-16 flex justify-center">
        <Link 
          href={localizeHref('/categories', locale)}
          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 bg-[length:200%_auto] text-white px-7 py-3 rounded-full font-bold text-base shadow-sm hover:shadow-lg hover:shadow-purple-500/20 hover:-translate-y-1 hover:bg-[position:right_center] transition-all duration-500 cursor-pointer border-none"
        >
          {dict.home.seeAllCategories}
        </Link>
      </div>
    </div>
  );
}
