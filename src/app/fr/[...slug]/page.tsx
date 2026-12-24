import LocalizedDynamicView, { buildLocalizedDynamicMetadata } from "@/views/LocalizedDynamicView";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<{ difficulty?: string; ageGroup?: string }>;
}) {
  return buildLocalizedDynamicMetadata('fr', (await params).slug, await searchParams);
}

export default async function FrenchDynamicPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<{ difficulty?: string; ageGroup?: string }>;
}) {
  return <LocalizedDynamicView locale="fr" slug={(await params).slug} searchParams={await searchParams} />;
}
