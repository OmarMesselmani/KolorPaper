import LocalizedSearchView, { buildLocalizedSearchMetadata } from "@/views/LocalizedSearchView";

export const metadata = buildLocalizedSearchMetadata('es');

export default async function SpanishSearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; difficulty?: string; ageGroup?: string; style?: string }>;
}) {
  return <LocalizedSearchView locale="es" searchParams={await searchParams} />;
}
