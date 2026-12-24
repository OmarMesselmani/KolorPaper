import LocalizedSearchView, { buildLocalizedSearchMetadata } from "@/views/LocalizedSearchView";

export const metadata = buildLocalizedSearchMetadata('fr');

export default async function FrenchSearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; difficulty?: string; ageGroup?: string; style?: string }>;
}) {
  return <LocalizedSearchView locale="fr" searchParams={await searchParams} />;
}
