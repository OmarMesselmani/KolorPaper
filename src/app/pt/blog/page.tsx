import LocalizedBlogView, { buildLocalizedBlogMetadata } from "@/views/LocalizedBlogView";

export const metadata = buildLocalizedBlogMetadata('pt');

export default function PortugueseBlogIndex() {
  return <LocalizedBlogView locale="pt" />;
}
