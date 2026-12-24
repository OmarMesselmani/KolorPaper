import LocalizedCategoriesView, { buildLocalizedCategoriesMetadata } from "@/views/LocalizedCategoriesView";

export const metadata = buildLocalizedCategoriesMetadata('pt');

export default function PortugueseCategoriesPage() {
  return <LocalizedCategoriesView locale="pt" />;
}
