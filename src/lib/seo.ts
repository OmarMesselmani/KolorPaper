import { defaultLocale, localizeHref, type Locale } from '@/i18n/config';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kolorpaper.com';

/**
 * Build canonical + hreflang alternate URLs for a given path (with or without
 * a locale prefix). Always keeps the exact same slug across languages.
 */
export function buildAlternates(path: string, currentLocale: Locale = defaultLocale) {
  const enPath = localizeHref(path, 'en');
  const esPath = localizeHref(path, 'es');

  const enUrl = enPath === '/' ? siteUrl : `${siteUrl}${enPath}`;
  const esUrl = `${siteUrl}${esPath}`;

  return {
    canonical: currentLocale === 'es' ? esUrl : enUrl,
    languages: {
      en: enUrl,
      es: esUrl,
      'x-default': enUrl,
    },
  };
}
