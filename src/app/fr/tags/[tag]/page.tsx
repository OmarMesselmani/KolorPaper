import LocalizedTagView, { buildLocalizedTagMetadata } from "@/views/LocalizedTagView";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ tag: string }>;
  searchParams: Promise<{ difficulty?: string; ageGroup?: string }>;
}) {
  return buildLocalizedTagMetadata('fr', (await params).tag, await searchParams);
}

export default async function FrenchTagPage({
  params,
  searchParams,
}: {
  params: Promise<{ tag: string }>;
  searchParams: Promise<{ difficulty?: string; ageGroup?: string }>;
}) {
  return <LocalizedTagView locale="fr" encodedTag={(await params).tag} searchParams={await searchParams} />;
}
