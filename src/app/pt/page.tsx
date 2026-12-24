import LocalizedHomeView, { buildLocalizedHomeMetadata } from "@/views/LocalizedHomeView";

export const metadata = buildLocalizedHomeMetadata('pt');
export const dynamic = "force-dynamic";

export default function PortugueseHome() {
  return <LocalizedHomeView locale="pt" />;
}
