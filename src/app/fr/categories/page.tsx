import LocalizedCategoriesView, { buildLocalizedCategoriesMetadata } from "@/views/LocalizedCategoriesView";

export const metadata = buildLocalizedCategoriesMetadata('fr');

export default function FrenchCategoriesPage() {
  return <LocalizedCategoriesView locale="fr" />;
}
