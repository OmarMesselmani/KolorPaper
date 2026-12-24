import { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez KolorPaper. Envoyez-nous vos questions, suggestions ou commentaires concernant nos coloriages gratuits à imprimer.",
  alternates: buildAlternates('/contact', 'fr'),
  openGraph: {
    locale: 'fr_FR',
    title: 'Contact',
    description: 'Contactez KolorPaper. Envoyez-nous vos questions, suggestions ou commentaires concernant nos coloriages gratuits à imprimer.',
    url: `${siteUrl}/fr/contact`,
    siteName: 'KolorPaper',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Contact',
    description: 'Contactez KolorPaper. Envoyez-nous vos questions, suggestions ou commentaires concernant nos coloriages gratuits à imprimer.',
  },
};

export default function FrenchContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
