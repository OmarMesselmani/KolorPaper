import LocalizedTagView, { buildLocalizedTagMetadata } from "@/views/LocalizedTagView";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ tag: string }>;
  searchParams: Promise<{ difficulty?: string; ageGroup?: string }>;
}) {
  return buildLocalizedTagMetadata('pt', (await params).tag, await searchParams);
}

export default async function PortugueseTagPage({
  params,
  searchParams,
}: {
  params: Promise<{ tag: string }>;
  searchParams: Promise<{ difficulty?: string; ageGroup?: string }>;
}) {
  return <LocalizedTagView locale="pt" encodedTag={(await params).tag} searchParams={await searchParams} />;
}
