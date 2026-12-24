import { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

export const metadata: Metadata = {
  title: "Contáctanos",
  description: "Ponte en contacto con KolorPaper. Envíanos tus preguntas, sugerencias o comentarios sobre nuestros dibujos para colorear gratis para imprimir.",
  alternates: buildAlternates('/contact', 'es'),
  openGraph: {
    locale: 'es_ES',
    title: 'Contáctanos',
    description: 'Ponte en contacto con KolorPaper. Envíanos tus preguntas, sugerencias o comentarios sobre nuestros dibujos para colorear gratis para imprimir.',
    url: `${siteUrl}/es/contact`,
    siteName: 'KolorPaper',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Contáctanos',
    description: 'Ponte en contacto con KolorPaper. Envíanos tus preguntas, sugerencias o comentarios sobre nuestros dibujos para colorear gratis para imprimir.',
  },
};

export default function SpanishContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
