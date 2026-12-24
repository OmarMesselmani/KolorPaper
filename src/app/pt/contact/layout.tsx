import { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

export const metadata: Metadata = {
  title: "Fale conosco",
  description: "Entre em contato com o KolorPaper. Envie suas dúvidas, sugestões ou comentários sobre nossos desenhos para colorir grátis para imprimir.",
  alternates: buildAlternates('/contact', 'pt'),
  openGraph: {
    locale: 'pt_BR',
    title: 'Fale conosco',
    description: 'Entre em contato com o KolorPaper. Envie suas dúvidas, sugestões ou comentários sobre nossos desenhos para colorir grátis para imprimir.',
    url: `${siteUrl}/pt/contact`,
    siteName: 'KolorPaper',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Fale conosco',
    description: 'Entre em contato com o KolorPaper. Envie suas dúvidas, sugestões ou comentários sobre nossos desenhos para colorir grátis para imprimir.',
  },
};

export default function PortugueseContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
