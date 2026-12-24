import LocalizedCategoriesView, { buildLocalizedCategoriesMetadata } from "@/views/LocalizedCategoriesView";

export const metadata = buildLocalizedCategoriesMetadata('es');

export default function SpanishCategoriesPage() {
  return <LocalizedCategoriesView locale="es" />;
}
