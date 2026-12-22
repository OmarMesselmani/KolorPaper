import { buildAlternates } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contáctanos",
  description: "¿Tienes una pregunta o sugerencia? Ponte en contacto con el equipo de KolorPaper.",
  alternates: buildAlternates('/contact', 'es'),
};

export default function SpanishContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
