import LocalizedDynamicView, { buildLocalizedDynamicMetadata } from "@/views/LocalizedDynamicView";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<{ difficulty?: string; ageGroup?: string }>;
}) {
  return buildLocalizedDynamicMetadata('de', (await params).slug, await searchParams);
}

export default async function GermanDynamicPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<{ difficulty?: string; ageGroup?: string }>;
}) {
  return <LocalizedDynamicView locale="de" slug={(await params).slug} searchParams={await searchParams} />;
}
