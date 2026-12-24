export const locales = ['en', 'es', 'pt', 'de', 'fr'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const nonDefaultLocales: readonly Exclude<Locale, 'en'>[] = ['es', 'pt', 'de', 'fr'] as const;

export const localeCookieName = 'kolorpaper_locale';

export const localeOgMap: Record<Locale, string> = {
  en: 'en_US',
  es: 'es_ES',
  pt: 'pt_BR',
  de: 'de_DE',
  fr: 'fr_FR',
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Detect the active locale from a pathname.
 * English lives at the root (`/`, `/nature/flowers`, ...), while non-default
 * locales use a prefix (`/es`, `/pt`, ...).
 */
export function getLocaleFromPathname(pathname: string | null | undefined): Locale {
  if (!pathname) return defaultLocale;
  const segments = pathname.split('/').filter(Boolean);
  const first = segments[0];
  if (first && isLocale(first) && first !== defaultLocale) {
    return first;
  }
  return defaultLocale;
}

/**
 * Remove any non-default locale prefix from a pathname so we can build
 * equivalent URLs across languages while keeping the exact same slug.
 */
export function stripLocalePrefix(pathname: string): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const segments = normalized.split('/').filter(Boolean);
  if (segments.length > 0 && isLocale(segments[0]) && segments[0] !== defaultLocale) {
    const rest = segments.slice(1).join('/');
    return rest ? `/${rest}` : '/';
  }
  return normalized === '' ? '/' : normalized;
}

/**
 * Build a localized path keeping the exact same slug.
 */
export function localizeHref(path: string, targetLocale: Locale): string {
  const basePath = stripLocalePrefix(path);
  if (targetLocale === defaultLocale) {
    return basePath;
  }
  return basePath === '/' ? `/${targetLocale}` : `/${targetLocale}${basePath}`;
}
