import LocalizedBlogView, { buildLocalizedBlogMetadata } from "@/views/LocalizedBlogView";

export const metadata = buildLocalizedBlogMetadata('fr');

export default function FrenchBlogIndex() {
  return <LocalizedBlogView locale="fr" />;
}
