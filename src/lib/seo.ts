import { defaultLocale, locales, localizeHref, type Locale } from '@/i18n/config';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

/**
 * Build canonical + hreflang alternate URLs dynamically for ALL configured locales.
 * Always keeps the exact same slug across languages.
 */
export function buildAlternates(path: string, currentLocale: Locale = defaultLocale) {
  const languages: Record<string, string> = {};

  for (const loc of locales) {
    const localizedPath = localizeHref(path, loc);
    languages[loc] = localizedPath === '/' ? siteUrl : `${siteUrl}${localizedPath}`;
  }

  languages['x-default'] = languages[defaultLocale];

  return {
    canonical: languages[currentLocale] || languages[defaultLocale],
    languages,
  };
}
