import LocalizedHomeView, { buildLocalizedHomeMetadata } from "@/views/LocalizedHomeView";

export const metadata = buildLocalizedHomeMetadata('fr');
export const dynamic = "force-dynamic";

export default function FrenchHome() {
  return <LocalizedHomeView locale="fr" />;
}
