import LocalizedDynamicView, { buildLocalizedDynamicMetadata } from "@/views/LocalizedDynamicView";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<{ difficulty?: string; ageGroup?: string }>;
}) {
  return buildLocalizedDynamicMetadata('es', (await params).slug, await searchParams);
}

export default async function SpanishDynamicPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<{ difficulty?: string; ageGroup?: string }>;
}) {
  return <LocalizedDynamicView locale="es" slug={(await params).slug} searchParams={await searchParams} />;
}
