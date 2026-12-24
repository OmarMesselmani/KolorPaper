import LocalizedSearchView, { buildLocalizedSearchMetadata } from "@/views/LocalizedSearchView";

export const metadata = buildLocalizedSearchMetadata('pt');

export default async function PortugueseSearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; difficulty?: string; ageGroup?: string; style?: string }>;
}) {
  return <LocalizedSearchView locale="pt" searchParams={await searchParams} />;
}
