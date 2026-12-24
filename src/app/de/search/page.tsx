import LocalizedSearchView, { buildLocalizedSearchMetadata } from "@/views/LocalizedSearchView";

export const metadata = buildLocalizedSearchMetadata('de');

export default async function GermanSearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; difficulty?: string; ageGroup?: string; style?: string }>;
}) {
  return <LocalizedSearchView locale="de" searchParams={await searchParams} />;
}
