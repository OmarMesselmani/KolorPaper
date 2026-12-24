import { getSortedPostsData } from '@/lib/blog-data';
import { buildAlternates } from '@/lib/seo';
import type { Locale } from '@/i18n/config';
import BlogCard from '@/components/BlogCard';
import { Metadata } from 'next';

const blogCopyByLocale: Record<
  Exclude<Locale, 'en'>,
  { title: string; highlight: string; description: string; empty: string }
> = {
  es: {
    title: 'Blog y artículos',
    highlight: 'y artículos',
    description: 'Descubre consejos útiles, guías y los increíbles beneficios de colorear para niños y adultos.',
    empty: 'No hay artículos disponibles en este momento. ¡Vuelve pronto!',
  },
  pt: {
    title: 'Blog e artigos',
    highlight: 'e artigos',
    description: 'Descubra dicas úteis, guias e os incríveis benefícios de colorir para crianças e adultos.',
    empty: 'Nenhum artigo disponível no momento. Volte em breve!',
  },
  de: {
    title: 'Blog & Artikel',
    highlight: '& Artikel',
    description: 'Entdecke hilfreiche Tipps, Ratgeber und die wunderbaren Vorteile des Ausmalens für Kinder und Erwachsene.',
    empty: 'Momentan sind keine Artikel verfügbar. Schau bald wieder vorbei!',
  },
  fr: {
    title: 'Blog et articles',
    highlight: 'et articles',
    description: 'Découvrez des conseils utiles, des guides et les merveilleux bienfaits du coloriage pour enfants et adultes.',
    empty: 'Aucun article disponible pour le moment. Revenez bientôt !',
  },
};

export function buildLocalizedBlogMetadata(locale: Exclude<Locale, 'en'>): Metadata {
  const copy = blogCopyByLocale[locale];
  return {
    title: copy.title,
    description: copy.description,
    alternates: buildAlternates('/blog', locale),
  };
}

export default async function LocalizedBlogView({ locale }: { locale: Exclude<Locale, 'en'> }) {
  const copy = blogCopyByLocale[locale];
  const allPosts = await getSortedPostsData();

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
      <div className="mb-12 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-6 tracking-tight">
          Blog
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-orange-500 inline-block mx-2">
            {copy.highlight}
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl">
          {copy.description}
        </p>
      </div>

      {allPosts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {allPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-gray-100 dark:border-white/5">
          <p className="text-gray-500 dark:text-gray-400 text-lg">{copy.empty}</p>
        </div>
      )}
    </div>
  );
}
