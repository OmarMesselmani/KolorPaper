import { getHomePageData, getTopDownloadedSubcategories, toColoringCardData } from "@/lib/data";
import { localizeCategories, localizeColoringPages } from "@/lib/i18n-data";
import { buildAlternates } from "@/lib/seo";
import { localeOgMap, type Locale } from "@/i18n/config";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import HomePagesGrid from "@/components/HomePagesGrid";
import HomeCategoriesCarousel from "@/components/HomeCategoriesCarousel";
import WhyUs from "@/components/WhyUs";
import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

const homeMetaByLocale: Record<Exclude<Locale, 'en'>, { title: string; description: string }> = {
  es: {
    title: "KolorPaper | Dibujos para colorear gratis para imprimir",
    description:
      "Dibujos para colorear gratis para imprimir con ejemplos a color para niños y adultos. Descarga láminas de colores e inspírate para crear.",
  },
  pt: {
    title: "KolorPaper | Desenhos para colorir grátis para imprimir",
    description:
      "Desenhos para colorir grátis para imprimir com exemplos coloridos para crianças e adultos. Baixe folhas para colorir e inspire sua criatividade.",
  },
  de: {
    title: "KolorPaper | Kostenlose Ausmalbilder zum Ausdrucken",
    description:
      "Kostenlose Ausmalbilder zum Ausdrucken mit farbigen Vorlagen für Kinder und Erwachsene. Lade Malvorlagen herunter und lass deiner Kreativität freien Lauf.",
  },
  fr: {
    title: "KolorPaper | Coloriages gratuits à imprimer",
    description:
      "Coloriages gratuits à imprimer avec modèles coloriés pour enfants et adultes. Téléchargez des dessins à colorier et laissez libre cours à votre créativité.",
  },
};

export function buildLocalizedHomeMetadata(locale: Exclude<Locale, 'en'>): Metadata {
  const meta = homeMetaByLocale[locale];
  return {
    title: meta.title,
    description: meta.description,
    alternates: buildAlternates('/', locale),
    openGraph: {
      locale: localeOgMap[locale],
      url: `${siteUrl}/${locale}`,
      siteName: 'KolorPaper',
      title: meta.title,
      description: meta.description,
    },
  };
}

export default async function LocalizedHomeView({ locale }: { locale: Exclude<Locale, 'en'> }) {
  const [homeData, topSubCategories] = await Promise.all([
    getHomePageData(),
    getTopDownloadedSubcategories(20),
  ]);

  const [locCategories, locNewest, locDownloads, locLikes] = await Promise.all([
    localizeCategories(topSubCategories, locale),
    localizeColoringPages(homeData.newest, locale),
    localizeColoringPages(homeData.mostDownloaded, locale),
    localizeColoringPages(homeData.mostLiked, locale),
  ]);

  return (
    <>
      <Hero locale={locale} />
      <HomeCategoriesCarousel categories={locCategories} locale={locale} />
      <HomePagesGrid
        locale={locale}
        newest={locNewest.map((p) => toColoringCardData(p, true))}
        mostDownloaded={locDownloads.map((p) => toColoringCardData(p, true))}
        mostLiked={locLikes.map((p) => toColoringCardData(p, true))}
      />
      <StatsBar locale={locale} />
      <WhyUs locale={locale} />
    </>
  );
}
