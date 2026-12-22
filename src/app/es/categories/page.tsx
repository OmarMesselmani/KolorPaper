import { cachedGetAllCategories } from "@/lib/data";
import { localizeCategories } from "@/lib/i18n-data";
import { buildAlternates } from "@/lib/seo";
import CollapsibleCategorySection from "@/components/CollapsibleCategorySection";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Todas las categorías",
  description: "Explora todas las categorías y temas de dibujos para colorear gratis en KolorPaper.",
  alternates: buildAlternates('/categories', 'es'),
};

export default async function SpanishCategoriesPage() {
  const rawCategories = await cachedGetAllCategories();
  const allCategories = await localizeCategories(rawCategories, 'es');
  const mainCategories = allCategories.filter((c) => !c.parentSlug);

  const breadcrumbPaths = [
    { title: "Inicio", href: "/es" },
    { title: "Categorías", href: "/es/categories" },
  ];

  return (
    <>
      <div className="max-w-[1240px] mx-auto px-6 pt-8">
        <Breadcrumbs paths={breadcrumbPaths} />
        <h1 className="text-4xl font-extrabold mt-8 mb-3 text-gray-800 dark:text-gray-100">
          Todas las categorías
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-gray-500 dark:text-gray-400 mb-8 max-w-3xl">
          Explora todas nuestras categorías principales y temas específicos para encontrar exactamente lo que buscas.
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
                  locale="es"
                />
              );
            })}
          </div>
        ) : (
          <div className="text-center p-16 bg-white dark:bg-gray-900 rounded-2xl text-gray-500 dark:text-gray-400 border-2 border-dashed border-black/5 dark:border-white/5 mb-16">
            <p className="mb-4">No se encontraron categorías.</p>
          </div>
        )}
      </div>
    </>
  );
}
