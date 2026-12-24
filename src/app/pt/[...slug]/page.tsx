import LocalizedDynamicView, { buildLocalizedDynamicMetadata } from "@/views/LocalizedDynamicView";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<{ difficulty?: string; ageGroup?: string }>;
}) {
  return buildLocalizedDynamicMetadata('pt', (await params).slug, await searchParams);
}

export default async function PortugueseDynamicPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<{ difficulty?: string; ageGroup?: string }>;
}) {
  return <LocalizedDynamicView locale="pt" slug={(await params).slug} searchParams={await searchParams} />;
}
