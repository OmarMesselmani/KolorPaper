import { getPagesByTag, toColoringCardData } from "@/lib/data";
import { localizeColoringPages } from "@/lib/i18n-data";
import { buildAlternates } from "@/lib/seo";
import { prisma } from "@/lib/db";
import type { Locale } from "@/i18n/config";
import PaginatedGrid from "@/components/PaginatedGrid";
import Breadcrumbs from "@/components/Breadcrumbs";
import FilterDrawer from "@/components/FilterDrawer";
import { Metadata } from "next";

const tagCopy: Record<
  Exclude<Locale, 'en'>,
  {
    tagPrefix: string;
    titleSuffix: string;
    desc: (tag: string) => string;
    resultsFor: (tag: string) => string;
    noResults: string;
    adjustFilters: string;
  }
> = {
  es: {
    tagPrefix: "Etiqueta",
    titleSuffix: "Dibujos para colorear",
    desc: (tag) => `Dibujos para colorear gratis de ${tag} para niños y adultos. Descarga láminas de alta calidad.`,
    resultsFor: (tag) => `Resultados para la etiqueta "${tag}"`,
    noResults: "No se encontraron resultados.",
    adjustFilters: "Prueba ajustando tus filtros.",
  },
  pt: {
    tagPrefix: "Tag",
    titleSuffix: "Desenhos para colorir",
    desc: (tag) => `Desenhos para colorir grátis de ${tag} para crianças e adultos. Baixe folhas em alta qualidade.`,
    resultsFor: (tag) => `Resultados para a tag "${tag}"`,
    noResults: "Nenhum resultado encontrado.",
    adjustFilters: "Tente ajustar seus filtros.",
  },
  de: {
    tagPrefix: "Schlagwort",
    titleSuffix: "Ausmalbilder",
    desc: (tag) => `Kostenlose ${tag} Ausmalbilder zum Ausdrucken für Kinder und Erwachsene in hoher Qualität.`,
    resultsFor: (tag) => `Ergebnisse für das Schlagwort „${tag}“`,
    noResults: "Keine Ergebnisse gefunden.",
    adjustFilters: "Versuche, deine Filter anzupassen.",
  },
  fr: {
    tagPrefix: "Mot-clé",
    titleSuffix: "Coloriages",
    desc: (tag) => `Coloriages gratuits de ${tag} à imprimer pour enfants et adultes en haute qualité.`,
    resultsFor: (tag) => `Résultats pour le mot-clé « ${tag} »`,
    noResults: "Aucun résultat trouvé.",
    adjustFilters: "Essayez d'ajuster vos filtres.",
  },
};

export async function buildLocalizedTagMetadata(
  locale: Exclude<Locale, 'en'>,
  encodedTag: string,
  searchParams: { difficulty?: string; ageGroup?: string }
): Promise<Metadata> {
  const { difficulty, ageGroup } = searchParams;
  const hasFilters = !!(difficulty || ageGroup);
  const tag = decodeURIComponent(encodedTag);
  const normalizedTag = tag.toLowerCase().trim();
  const copy = tagCopy[locale];

  const customData = await prisma.tag.findUnique({
    where: { name: normalizedTag },
    include: { translations: { where: { locale } } },
  });

  const tr = customData?.translations?.[0];
  const capitalizedTag = tag.charAt(0).toUpperCase() + tag.slice(1);

  return {
    title: tr?.title || customData?.title || `${capitalizedTag} - ${copy.titleSuffix}`,
    description: tr?.description || customData?.description || copy.desc(tag),
    alternates: buildAlternates(`/tags/${encodedTag}`, locale),
    robots: hasFilters || !tr ? { index: false, follow: true } : undefined,
  };
}

export default async function LocalizedTagView({
  locale,
  encodedTag,
  searchParams,
}: {
  locale: Exclude<Locale, 'en'>;
  encodedTag: string;
  searchParams: { difficulty?: string; ageGroup?: string };
}) {
  const tag = decodeURIComponent(encodedTag);
  const { difficulty, ageGroup } = searchParams;
  const copy = tagCopy[locale];

  const [rawResults, customData] = await Promise.all([
    getPagesByTag(tag, { difficulty, ageGroup }),
    prisma.tag.findUnique({
      where: { name: tag.toLowerCase().trim() },
      include: { translations: { where: { locale } } },
    }),
  ]);

  const results = await localizeColoringPages(rawResults, locale);
  const tr = customData?.translations?.[0];
  const heading = tr?.h2 || customData?.h2 || copy.resultsFor(tag);
  const description = tr?.description || customData?.description;

  return (
    <>
      <div className="max-w-[1240px] mx-auto px-6 pt-8">
        <Breadcrumbs
          paths={[{ title: `${copy.tagPrefix}: ${tag}`, href: `/${locale}/tags/${encodedTag}` }]}
          locale={locale}
        />
      </div>

      <div className="max-w-[1240px] mx-auto px-6 pb-16 mt-8">
        <div className="w-full">
          <div className="flex flex-col mb-8">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl md:text-4xl font-bold text-[#0F0728] dark:text-gray-100 flex items-center gap-2 md:gap-3 before:content-[''] before:block before:w-1 before:h-6 md:before:h-8 before:bg-purple-600 before:rounded-sm m-0">
                <span>{heading}</span>
              </h1>
              <FilterDrawer />
            </div>
            {description && (
              <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-3xl">
                {description}
              </p>
            )}
          </div>

          {results.length > 0 ? (
            <PaginatedGrid
              pages={results.map((p) => toColoringCardData(p, true))}
              locale={locale}
            />
          ) : (
            <div className="text-center p-16 bg-white dark:bg-gray-900 rounded-2xl text-gray-500 dark:text-gray-400 border-2 border-dashed border-black/5 dark:border-white/5">
              <p className="text-lg font-bold mb-2">{copy.noResults}</p>
              <p className="text-sm">{copy.adjustFilters}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
