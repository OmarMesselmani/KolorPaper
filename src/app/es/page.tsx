import { getHomePageData, getTopDownloadedSubcategories, toColoringCardData } from "@/lib/data";
import { localizeCategories, localizeColoringPages } from "@/lib/i18n-data";
import { buildAlternates } from "@/lib/seo";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import HomePagesGrid from "@/components/HomePagesGrid";
import HomeCategoriesCarousel from "@/components/HomeCategoriesCarousel";
import WhyUs from "@/components/WhyUs";
import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

export const metadata: Metadata = {
  title: "KolorPaper | Dibujos para colorear gratis para imprimir",
  description:
    "Dibujos para colorear gratis para imprimir con ejemplos a color para niños y adultos. Descarga láminas de colores e inspírate para crear.",
  alternates: buildAlternates('/', 'es'),
  openGraph: {
    locale: 'es_ES',
    url: `${siteUrl}/es`,
    siteName: 'KolorPaper',
    title: 'KolorPaper | Dibujos para colorear gratis para imprimir',
    description:
      'Dibujos para colorear gratis para imprimir con ejemplos a color para niños y adultos.',
  },
};

export const dynamic = "force-dynamic";

export default async function SpanishHome() {
  const [homeData, topSubCategories] = await Promise.all([
    getHomePageData(),
    getTopDownloadedSubcategories(20),
  ]);

  const [locCategories, locNewest, locDownloads, locLikes] = await Promise.all([
    localizeCategories(topSubCategories, 'es'),
    localizeColoringPages(homeData.newest, 'es'),
    localizeColoringPages(homeData.mostDownloaded, 'es'),
    localizeColoringPages(homeData.mostLiked, 'es'),
  ]);

  return (
    <>
      <Hero locale="es" />
      <HomeCategoriesCarousel categories={locCategories} locale="es" />
      <HomePagesGrid
        locale="es"
        newest={locNewest.map((p) => toColoringCardData(p, true))}
        mostDownloaded={locDownloads.map((p) => toColoringCardData(p, true))}
        mostLiked={locLikes.map((p) => toColoringCardData(p, true))}
      />
      <StatsBar locale="es" />
      <WhyUs locale="es" />
    </>
  );
}
