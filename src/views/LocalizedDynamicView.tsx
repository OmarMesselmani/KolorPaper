import {
  cachedGetCategoryBySlug,
  cachedGetColoringPageBySlug,
  getCategories,
  cachedGetColoringPages,
  cachedGetAllCustomTagNames,
  cyclicSlice,
  toColoringCardData,
} from "@/lib/data";
import {
  localizeCategory,
  localizeCategories,
  localizeColoringPage,
  localizeColoringPages,
} from "@/lib/i18n-data";
import { buildAlternates } from "@/lib/seo";
import { localeOgMap, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import CategoryCard from "@/components/CategoryCard";
import PrintButton from "@/components/PrintButton";
import DownloadPdf from "@/components/DownloadPdf";
import Breadcrumbs from "@/components/Breadcrumbs";
import PaginatedGrid from "@/components/PaginatedGrid";
import LikeButton from "@/components/LikeButton";
import RelatedCard from "@/components/RelatedCard";
import SeeMore from "@/components/SeeMore";
import PageStats from "@/components/PageStats";
import FilterDrawer from "@/components/FilterDrawer";
import CopyLinkButton from "@/components/CopyLinkButton";
import ColoringImagePreview from "@/components/ColoringImagePreview";
import Tag from "@/components/Tag";
import CustomTagSidebarCard from "@/components/CustomTagSidebarCard";
import { notFound } from "next/navigation";
import { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

const localeTemplates: Record<
  Exclude<Locale, 'en'>,
  {
    notFound: string;
    pageDesc: (t: string) => string;
    catTitle: (t: string) => string;
    catDesc: (t: string) => string;
    schemaName: (t: string) => string;
    schemaDesc: (t: string) => string;
    shareTweet: (t: string) => string;
  }
> = {
  es: {
    notFound: "No encontrado",
    pageDesc: (t) => `Descarga e imprime gratis este dibujo para colorear de ${t}.`,
    catTitle: (t) => `${t} para colorear`,
    catDesc: (t) => `Explora nuestra colección de dibujos de ${t} para colorear gratis para imprimir.`,
    schemaName: (t) => `${t} - Dibujo para colorear gratis`,
    schemaDesc: (t) => `Dibujo para colorear gratis de ${t}.`,
    shareTweet: (t) => `Mira este dibujo gratis para colorear: ${t}`,
  },
  pt: {
    notFound: "Não encontrado",
    pageDesc: (t) => `Baixe e imprima grátis este desenho para colorir de ${t}.`,
    catTitle: (t) => `${t} para colorir`,
    catDesc: (t) => `Explore nossa coleção de desenhos de ${t} para colorir grátis para imprimir.`,
    schemaName: (t) => `${t} - Desenho para colorir grátis`,
    schemaDesc: (t) => `Desenho para colorir grátis de ${t}.`,
    shareTweet: (t) => `Confira este desenho grátis para colorir: ${t}`,
  },
  de: {
    notFound: "Nicht gefunden",
    pageDesc: (t) => `Lade dieses kostenlose Ausmalbild „${t}“ herunter und drucke es aus.`,
    catTitle: (t) => `${t} Ausmalbilder`,
    catDesc: (t) => `Entdecke unsere Sammlung kostenloser ${t} Ausmalbilder zum Ausdrucken für Kinder und Erwachsene.`,
    schemaName: (t) => `${t} - Kostenloses Ausmalbild`,
    schemaDesc: (t) => `Kostenloses Ausmalbild zum Ausdrucken: ${t}.`,
    shareTweet: (t) => `Schau dir dieses kostenlose Ausmalbild an: ${t}`,
  },
  fr: {
    notFound: "Introuvable",
    pageDesc: (t) => `Téléchargez et imprimez gratuitement ce coloriage : ${t}.`,
    catTitle: (t) => `Coloriages ${t}`,
    catDesc: (t) => `Explorez notre collection de coloriages gratuits de ${t} à imprimer pour enfants et adultes.`,
    schemaName: (t) => `${t} - Coloriage gratuit à imprimer`,
    schemaDesc: (t) => `Coloriage gratuit à imprimer : ${t}.`,
    shareTweet: (t) => `Découvre ce coloriage gratuit à imprimer : ${t}`,
  },
};

export async function buildLocalizedDynamicMetadata(
  locale: Exclude<Locale, 'en'>,
  slug: string[],
  searchParams: { difficulty?: string; ageGroup?: string }
): Promise<Metadata> {
  const { difficulty, ageGroup } = searchParams;
  const lastSlug = slug[slug.length - 1];
  const hasFilters = !!(difficulty || ageGroup);
  const path = `/${slug.join('/')}`;
  const url = `${siteUrl}/${locale}${path}`;
  const tpl = localeTemplates[locale];

  const [rawPage, rawCategory] = await Promise.all([
    cachedGetColoringPageBySlug(lastSlug),
    cachedGetCategoryBySlug(lastSlug),
  ]);

  if (rawPage) {
    const page = await localizeColoringPage(rawPage, locale);
    if (!page) return { title: tpl.notFound };

    const title = page.title;
    const description = page.description || tpl.pageDesc(page.title);

    return {
      title,
      description,
      alternates: buildAlternates(path, locale),
      robots: hasFilters || !page.hasTranslation ? { index: false, follow: true } : undefined,
      openGraph: {
        locale: localeOgMap[locale],
        title,
        description,
        url,
        siteName: 'KolorPaper',
        images: [{ url: page.imageUrl, alt: page.imageAlt || page.title }],
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [page.imageUrl],
      },
    };
  }

  if (rawCategory) {
    const category = await localizeCategory(rawCategory, locale);
    if (!category) return { title: tpl.notFound };

    const title = tpl.catTitle(category.title);
    const description = category.description || tpl.catDesc(category.title);

    return {
      title,
      description,
      alternates: buildAlternates(path, locale),
      robots: hasFilters || !category.hasTranslation ? { index: false, follow: true } : undefined,
      openGraph: {
        locale: localeOgMap[locale],
        title,
        description,
        url,
        siteName: 'KolorPaper',
        images: category.imageUrl
          ? [{ url: category.imageUrl, alt: title }]
          : undefined,
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: category.imageUrl ? [category.imageUrl] : undefined,
      },
    };
  }

  return { title: tpl.notFound };
}

export default async function LocalizedDynamicView({
  locale,
  slug,
  searchParams,
}: {
  locale: Exclude<Locale, 'en'>;
  slug: string[];
  searchParams: { difficulty?: string; ageGroup?: string };
}) {
  const { difficulty, ageGroup } = searchParams;
  const lastSlug = slug[slug.length - 1];
  const dict = getDictionary(locale);
  const tpl = localeTemplates[locale];

  const [rawPage, rawCategory] = await Promise.all([
    cachedGetColoringPageBySlug(lastSlug),
    cachedGetCategoryBySlug(lastSlug),
  ]);

  const coloringPage = await localizeColoringPage(rawPage, locale);
  const category = await localizeCategory(rawCategory, locale);

  const breadcrumbPaths = await Promise.all(
    slug.map(async (s, i) => {
      if (s === lastSlug) {
        return {
          title: coloringPage?.title || category?.title || s,
          href: `/${locale}/${slug.slice(0, i + 1).join('/')}`,
        };
      }
      const rawCat = await cachedGetCategoryBySlug(s);
      const locCat = await localizeCategory(rawCat, locale);
      return {
        title: locCat?.title || s,
        href: `/${locale}/${slug.slice(0, i + 1).join('/')}`,
      };
    })
  );

  if (coloringPage) {
    const targetSlug = coloringPage.subCategorySlug || coloringPage.categorySlug;
    const targetPages = await cachedGetColoringPages(targetSlug, undefined, 500);
    const currentIndex = targetPages.findIndex((p) => p.id === coloringPage.id);

    const rawRelated =
      currentIndex >= 0
        ? cyclicSlice(targetPages, currentIndex + 1, 5)
            .filter((p) => p.id !== coloringPage.id)
            .slice(0, 4)
        : targetPages.filter((p) => p.id !== coloringPage.id).slice(0, 4);

    const relatedPages = await localizeColoringPages(rawRelated, locale);
    const canonicalUrl = `${siteUrl}/${locale}/${slug.join('/')}`;

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "ImageObject",
              "@id": `${canonicalUrl}#primaryimage`,
              url: coloringPage.imageUrl,
              contentUrl: coloringPage.imageUrl,
              representativeOfPage: true,
              name: tpl.schemaName(coloringPage.title),
              description:
                coloringPage.description ||
                coloringPage.imageAlt ||
                tpl.schemaDesc(coloringPage.title),
              license: `${siteUrl}/terms-of-use`,
              acquireLicensePage: canonicalUrl,
              creator: { "@type": "Organization", name: "KolorPaper" },
              creditText: "KolorPaper",
              copyrightNotice: `© ${new Date().getFullYear()} KolorPaper`,
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "ItemPage",
              "@id": `${canonicalUrl}#webpage`,
              url: canonicalUrl,
              inLanguage: locale,
              name: tpl.schemaName(coloringPage.title),
              description:
                coloringPage.description ||
                coloringPage.imageAlt ||
                tpl.schemaDesc(coloringPage.title),
              isPartOf: {
                "@type": "WebSite",
                "@id": `${siteUrl}#website`,
                name: "KolorPaper",
                url: siteUrl,
              },
              primaryImageOfPage: { "@id": `${canonicalUrl}#primaryimage` },
              mainEntity: { "@id": `${canonicalUrl}#primaryimage` },
            }),
          }}
        />

        <div className="max-w-[1240px] mx-auto px-6 pt-8 print:hidden">
          <Breadcrumbs paths={breadcrumbPaths} locale={locale} />
        </div>

        <div className="max-w-[1240px] mx-auto px-6 pb-16">
          <div className="flex gap-8 items-start flex-wrap lg:flex-nowrap mt-8">
            <article className="flex-1 min-w-0 w-full flex gap-8 items-start flex-wrap lg:flex-nowrap">
              <figure className="flex-[0.9] max-w-[450px] min-w-[300px] w-full bg-white dark:bg-gray-900 p-0 rounded-3xl overflow-hidden shadow-[0_10px_15px_-3px_rgba(124,58,237,0.1),0_4px_6px_-2px_rgba(124,58,237,0.05)] border border-black/5 dark:border-white/5 m-0 select-none">
                <ColoringImagePreview
                  imageUrl={coloringPage.imageUrl}
                  thumbnailUrl={coloringPage.thumbnailUrl || coloringPage.imageUrl}
                  alt={coloringPage.imageAlt || coloringPage.title}
                  title={coloringPage.title}
                />
              </figure>

              <div className="flex-1 min-w-[320px] pt-4 print:hidden">
                <h1 className="text-xl md:text-2xl font-bold text-[#0F0728] dark:text-gray-100 mb-4">
                  {coloringPage.title}
                </h1>
                <p className="text-xs sm:text-sm leading-relaxed text-gray-500 dark:text-gray-400 mb-6">
                  {coloringPage.description}
                </p>

                <div className="flex flex-col gap-4 w-full max-w-[450px] print:hidden">
                  <div className="flex gap-4 w-full">
                    <div className="flex-1">
                      <PrintButton
                        slug={coloringPage.slug}
                        imageUrl={coloringPage.imageUrl}
                        title={coloringPage.title}
                      />
                    </div>
                    <div className="flex-1">
                      <LikeButton slug={coloringPage.slug} initialLikes={coloringPage.likes} />
                    </div>
                  </div>
                  <div className="w-full">
                    <DownloadPdf
                      imageUrl={coloringPage.imageUrl}
                      title={coloringPage.title}
                      pdfUrl={coloringPage.pdfUrl}
                      slug={coloringPage.slug}
                    />
                  </div>
                </div>

                <PageStats
                  slug={coloringPage.slug}
                  views={coloringPage.views}
                  downloads={coloringPage.downloads}
                  likes={coloringPage.likes}
                  className="mt-6"
                />

                {(coloringPage.difficulty || coloringPage.ageGroup || coloringPage.style) && (
                  <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/5 flex flex-row items-center gap-6 sm:gap-12 flex-nowrap print:hidden overflow-x-auto no-scrollbar w-full">
                    {coloringPage.difficulty && (() => {
                      const diff = coloringPage.difficulty.toLowerCase();
                      const level =
                        diff === 'very easy' ? 1 :
                        diff === 'easy' ? 2 :
                        diff === 'hard' ? 4 :
                        diff === 'very hard' ? 5 :
                        3;

                      const diffColor =
                        level === 1 ? 'text-[#34c759]' :
                        level === 2 ? 'text-[#8bc34a]' :
                        level === 4 ? 'text-[#ff9500]' :
                        level === 5 ? 'text-[#ff3b30]' :
                        'text-[#ffcc00]';

                      const barColor =
                        level === 1 ? 'bg-[#34c759]' :
                        level === 2 ? 'bg-[#8bc34a]' :
                        level === 4 ? 'bg-[#ff9500]' :
                        level === 5 ? 'bg-[#ff3b30]' :
                        'bg-[#ffcc00]';

                      return (
                        <div className="flex items-center gap-3 flex-shrink-0">
                          <div className="flex flex-col">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                              {dict.coloringPage.difficulty}:{" "}
                              <span className={`font-black ${diffColor}`}>
                                {(dict.filters.difficulties as Record<string, string>)[diff] || coloringPage.difficulty}
                              </span>
                            </span>
                            <div className="flex items-center gap-1.5 w-28 h-2.5 my-1 cursor-default select-none" aria-label={`${dict.coloringPage.difficulty}: ${coloringPage.difficulty}`}>
                              {[1, 2, 3, 4, 5].map((step) => {
                                const isFilled = step <= level;
                                return (
                                  <div
                                    key={step}
                                    className={`h-2.5 flex-1 rounded-full transition-all duration-300 ${
                                      isFilled ? `${barColor} shadow-sm` : 'bg-gray-200 dark:bg-gray-800'
                                    }`}
                                  />
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                    {coloringPage.ageGroup && (
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                            {dict.coloringPage.ageGroup}:
                          </span>
                          <span className="font-bold text-gray-850 dark:text-gray-200 text-sm sm:text-base">
                            {(dict.filters.ageGroups as Record<string, string>)[coloringPage.ageGroup.toLowerCase()] || coloringPage.ageGroup}
                          </span>
                        </div>
                      </div>
                    )}
                    {coloringPage.style && (
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                            {dict.coloringPage.style}:
                          </span>
                          <span className="font-bold text-gray-850 dark:text-gray-200 text-sm sm:text-base">
                            {(dict.filters.styles as Record<string, string>)[coloringPage.style.toLowerCase()] || coloringPage.style}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/5 print:hidden">
                  <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">
                    {dict.coloringPage.share}
                  </h3>
                  <div className="flex gap-4">
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(canonicalUrl)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-11 h-11 bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-all hover:scale-110 duration-200 cursor-pointer"
                      aria-label="Share on Facebook"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
                      </svg>
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(canonicalUrl)}&text=${encodeURIComponent(tpl.shareTweet(coloringPage.title))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-11 h-11 bg-gray-50 text-gray-800 dark:bg-gray-800/40 dark:text-gray-200 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800/60 transition-all hover:scale-110 duration-200 cursor-pointer"
                      aria-label="Share on X"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
                      </svg>
                    </a>
                    <a
                      href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`${coloringPage.title} - ${canonicalUrl}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-11 h-11 bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400 rounded-full hover:bg-green-100 dark:hover:bg-green-900/40 transition-all hover:scale-110 duration-200 cursor-pointer"
                      aria-label="Share on WhatsApp"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 21l1.65-3.8a9 9 0 113.4 2.9L3 21" />
                      </svg>
                    </a>
                    <CopyLinkButton url={canonicalUrl} />
                  </div>
                </div>
              </div>
            </article>

            {(() => {
              let parsedTags: string[] = [];
              try {
                parsedTags = rawPage?.tags ? JSON.parse(String(rawPage.tags)) : [];
              } catch {}
              return (relatedPages.length > 0 || parsedTags.length > 0) && (
                <aside
                  data-nosnippet
                  aria-label={dict.coloringPage.relatedSheets}
                  className="w-full lg:w-80 min-w-[280px] print:hidden flex flex-col gap-6 flex-shrink-0"
                >
                  {relatedPages.length > 0 && (
                    <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-black/5 dark:border-white/5 shadow-[0_10px_15px_-3px_rgba(124,58,237,0.05)] flex flex-col gap-6">
                      <h3 className="text-xl font-bold text-[#0F0728] dark:text-gray-100 flex items-center gap-3 before:content-[''] before:block before:w-1 before:h-5 before:bg-purple-600 before:rounded-sm m-0">
                        {dict.coloringPage.relatedSheets}
                      </h3>
                      <div className="flex flex-col gap-4">
                        {relatedPages.map((p) => (
                          <RelatedCard key={p.id} page={toColoringCardData(p, false)} locale={locale} />
                        ))}
                      </div>
                    </div>
                  )}

                  {parsedTags.length > 0 && (
                    <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-black/5 dark:border-white/5 shadow-[0_10px_15px_-3px_rgba(124,58,237,0.05)] flex flex-col gap-4">
                      <h3 className="text-xl font-bold text-[#0F0728] dark:text-gray-100 flex items-center gap-3 before:content-[''] before:block before:w-1 before:h-5 before:bg-purple-600 before:rounded-sm m-0">
                        {dict.coloringPage.tags}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {parsedTags.map((tag) => (
                          <Tag key={tag} name={tag} locale={locale} />
                        ))}
                      </div>
                    </div>
                  )}
                </aside>
              );
            })()}
          </div>
        </div>

        <SeeMore currentPage={coloringPage} locale={locale} />
      </>
    );
  }

  if (category) {
    const [rawSubs, rawPages, customTagNames] = await Promise.all([
      getCategories(category.slug),
      cachedGetColoringPages(category.slug, { difficulty, ageGroup }),
      category.parentSlug ? cachedGetAllCustomTagNames() : Promise.resolve([]),
    ]);

    let categoryTags: string[] = [];
    if (category.parentSlug && customTagNames.length > 0) {
      const allPageTags = Array.from(
        new Set(
          rawPages.flatMap((p) => {
            try {
              return p.tags ? JSON.parse(String(p.tags)) : [];
            } catch {
              return [];
            }
          })
        )
      );
      categoryTags = allPageTags.filter((tag) => customTagNames.includes(tag)).sort();
    }

    const [subCategories, pages] = await Promise.all([
      localizeCategories(rawSubs, locale),
      localizeColoringPages(rawPages, locale),
    ]);

    return (
      <>
        <div className="max-w-[1240px] mx-auto px-6 pt-8">
          <Breadcrumbs paths={breadcrumbPaths} locale={locale} />
          <h1 className="text-4xl font-extrabold mt-8 mb-3 text-gray-800 dark:text-gray-100">
            {category.title}
          </h1>
          {category.description && (
            <p className="text-sm sm:text-base leading-relaxed text-gray-500 dark:text-gray-400 mb-6 max-w-3xl">
              {category.description}
            </p>
          )}
        </div>

        <div className="max-w-[1240px] mx-auto px-6">
          <div className="flex gap-8 items-start flex-col lg:flex-row">
            <div className="flex-1 min-w-[320px] w-full order-2 lg:order-1">
              {subCategories.length > 0 && (
                <div className="mb-16">
                  <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100 flex items-center gap-2 md:gap-3 before:content-[''] before:block before:w-1 before:h-5 md:before:h-6 before:bg-purple-600 before:rounded-sm">
                    {dict.category.subcategories}
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 pb-16">
                    {subCategories.map((sub) => (
                      <CategoryCard key={sub.id} category={sub} locale={locale} />
                    ))}
                  </div>
                </div>
              )}

              {pages.length > 0 && subCategories.length === 0 && (
                <div className="mb-16">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2 md:gap-3 before:content-[''] before:block before:w-1 before:h-5 md:before:h-6 before:bg-purple-600 before:rounded-sm">
                      {dict.category.coloringPages}
                    </h2>
                    <FilterDrawer />
                  </div>
                  <PaginatedGrid
                    pages={pages.map((p) => toColoringCardData(p, true))}
                    columns={categoryTags.length > 0 ? 4 : 5}
                    locale={locale}
                  />
                </div>
              )}

              {subCategories.length === 0 && pages.length === 0 && (
                <div className="text-center p-16 bg-white dark:bg-gray-900 rounded-2xl text-gray-500 dark:text-gray-400 border-2 border-dashed border-black/5 dark:border-white/5">
                  <p className="mb-4">{dict.category.noDrawings}</p>
                  {(difficulty || ageGroup) && <FilterDrawer />}
                </div>
              )}
            </div>

            {categoryTags.length > 0 && (
              <div className="w-full lg:w-48 min-w-[190px] flex flex-col gap-4 flex-shrink-0 mb-16 lg:pt-2 order-1 lg:order-2">
                <h3 className="text-xl font-bold text-[#0F0728] dark:text-gray-100 flex items-center gap-3 before:content-[''] before:block before:w-1 before:h-5 before:bg-purple-600 before:rounded-sm m-0 mb-2">
                  {dict.category.relatedTopics}
                </h3>
                <div className="grid grid-cols-2 lg:flex lg:flex-col gap-3 lg:gap-4">
                  {categoryTags.map((tag) => (
                    <CustomTagSidebarCard key={tag} name={tag} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </>
    );
  }

  return notFound();
}
