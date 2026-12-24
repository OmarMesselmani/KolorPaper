import { cachedGetAllCategories } from "@/lib/data";
import { localizeCategories } from "@/lib/i18n-data";
import { buildAlternates } from "@/lib/seo";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import CollapsibleCategorySection from "@/components/CollapsibleCategorySection";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Metadata } from "next";

const copyByLocale: Record<
  Exclude<Locale, 'en'>,
  { description: string; subtitle: string; empty: string }
> = {
  es: {
    description: "Explora todas las categorías y temas de dibujos para colorear gratis en KolorPaper.",
    subtitle: "Explora todas nuestras categorías principales y temas específicos para encontrar exactamente lo que buscas.",
    empty: "No se encontraron categorías.",
  },
  pt: {
    description: "Explore todas as categorias e temas de desenhos para colorir grátis no KolorPaper.",
    subtitle: "Explore todas as nossas categorias principais e temas específicos para encontrar exatamente o que procura.",
    empty: "Nenhuma categoria encontrada.",
  },
  de: {
    description: "Entdecke alle Kategorien und Themen kostenloser Ausmalbilder auf KolorPaper.",
    subtitle: "Durchstöbere alle unsere Hauptkategorien und Themen, um genau das Richtige zum Ausmalen zu finden.",
    empty: "Keine Kategorien gefunden.",
  },
  fr: {
    description: "Explorez toutes les catégories et tous les thèmes de coloriages gratuits sur KolorPaper.",
    subtitle: "Parcourez toutes nos catégories principales et nos thèmes pour trouver exactement le coloriage que vous cherchez.",
    empty: "Aucune catégorie trouvée.",
  },
};

export function buildLocalizedCategoriesMetadata(locale: Exclude<Locale, 'en'>): Metadata {
  const dict = getDictionary(locale);
  return {
    title: dict.category.allCategories,
    description: copyByLocale[locale].description,
    alternates: buildAlternates('/categories', locale),
  };
}

export default async function LocalizedCategoriesView({ locale }: { locale: Exclude<Locale, 'en'> }) {
  const dict = getDictionary(locale);
  const copy = copyByLocale[locale];
  const rawCategories = await cachedGetAllCategories();
  const allCategories = await localizeCategories(rawCategories, locale);
  const mainCategories = allCategories.filter((c) => !c.parentSlug);

  const breadcrumbPaths = [{ title: dict.nav.categories, href: `/${locale}/categories` }];

  return (
    <>
      <div className="max-w-[1240px] mx-auto px-6 pt-8">
        <Breadcrumbs paths={breadcrumbPaths} locale={locale} />
        <h1 className="text-4xl font-extrabold mt-8 mb-3 text-gray-800 dark:text-gray-100">
          {dict.category.allCategories}
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-gray-500 dark:text-gray-400 mb-8 max-w-3xl">
          {copy.subtitle}
        </p>
      </div>

      <div className="max-w-[1240px] mx-auto px-6">
        {mainCategories.length > 0 ? (
          <div className="mb-16 flex flex-col gap-8">
            {mainCategories.map((main) => {
              const subCategories = allCategories.filter((sub) => sub.parentSlug === main.slug);
              return (
                <CollapsibleCategorySection
                  key={main.id}
                  mainCategory={main}
                  subCategories={subCategories}
                  locale={locale}
                />
              );
            })}
          </div>
        ) : (
          <div className="text-center p-16 bg-white dark:bg-gray-900 rounded-2xl text-gray-500 dark:text-gray-400 border-2 border-dashed border-black/5 dark:border-white/5 mb-16">
            <p className="mb-4">{copy.empty}</p>
          </div>
        )}
      </div>
    </>
  );
}
