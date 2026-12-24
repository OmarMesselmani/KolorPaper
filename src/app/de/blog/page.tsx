import LocalizedBlogView, { buildLocalizedBlogMetadata } from "@/views/LocalizedBlogView";

export const metadata = buildLocalizedBlogMetadata('de');

export default function GermanBlogIndex() {
  return <LocalizedBlogView locale="de" />;
}
