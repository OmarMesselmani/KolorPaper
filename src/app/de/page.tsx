import LocalizedHomeView, { buildLocalizedHomeMetadata } from "@/views/LocalizedHomeView";

export const metadata = buildLocalizedHomeMetadata('de');
export const dynamic = "force-dynamic";

export default function GermanHome() {
  return <LocalizedHomeView locale="de" />;
}
