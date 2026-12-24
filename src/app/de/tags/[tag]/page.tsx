import LocalizedTagView, { buildLocalizedTagMetadata } from "@/views/LocalizedTagView";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ tag: string }>;
  searchParams: Promise<{ difficulty?: string; ageGroup?: string }>;
}) {
  return buildLocalizedTagMetadata('de', (await params).tag, await searchParams);
}

export default async function GermanTagPage({
  params,
  searchParams,
}: {
  params: Promise<{ tag: string }>;
  searchParams: Promise<{ difficulty?: string; ageGroup?: string }>;
}) {
  return <LocalizedTagView locale="de" encodedTag={(await params).tag} searchParams={await searchParams} />;
}
