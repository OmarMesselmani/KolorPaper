import LocalizedBlogView, { buildLocalizedBlogMetadata } from "@/views/LocalizedBlogView";

export const metadata = buildLocalizedBlogMetadata('es');

export default function SpanishBlogIndex() {
  return <LocalizedBlogView locale="es" />;
}
