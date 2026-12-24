import LocalizedHomeView, { buildLocalizedHomeMetadata } from "@/views/LocalizedHomeView";

export const metadata = buildLocalizedHomeMetadata('es');
export const dynamic = "force-dynamic";

export default function SpanishHome() {
  return <LocalizedHomeView locale="es" />;
}
