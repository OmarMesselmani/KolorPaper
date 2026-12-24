import LocalizedTagView, { buildLocalizedTagMetadata } from "@/views/LocalizedTagView";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ tag: string }>;
  searchParams: Promise<{ difficulty?: string; ageGroup?: string }>;
}) {
  return buildLocalizedTagMetadata('es', (await params).tag, await searchParams);
}

export default async function SpanishTagPage({
  params,
  searchParams,
}: {
  params: Promise<{ tag: string }>;
  searchParams: Promise<{ difficulty?: string; ageGroup?: string }>;
}) {
  return <LocalizedTagView locale="es" encodedTag={(await params).tag} searchParams={await searchParams} />;
}
