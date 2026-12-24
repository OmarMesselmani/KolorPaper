import { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Kontaktiere KolorPaper. Sende uns deine Fragen, Vorschläge oder Feedback zu unseren kostenlosen Ausmalbildern zum Ausdrucken.",
  alternates: buildAlternates('/contact', 'de'),
  openGraph: {
    locale: 'de_DE',
    title: 'Kontakt',
    description: 'Kontaktiere KolorPaper. Sende uns deine Fragen, Vorschläge oder Feedback zu unseren kostenlosen Ausmalbildern zum Ausdrucken.',
    url: `${siteUrl}/de/contact`,
    siteName: 'KolorPaper',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Kontakt',
    description: 'Kontaktiere KolorPaper. Sende uns deine Fragen, Vorschläge oder Feedback zu unseren kostenlosen Ausmalbildern zum Ausdrucken.',
  },
};

export default function GermanContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
