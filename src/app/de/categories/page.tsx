import LocalizedCategoriesView, { buildLocalizedCategoriesMetadata } from "@/views/LocalizedCategoriesView";

export const metadata = buildLocalizedCategoriesMetadata('de');

export default function GermanCategoriesPage() {
  return <LocalizedCategoriesView locale="de" />;
}
