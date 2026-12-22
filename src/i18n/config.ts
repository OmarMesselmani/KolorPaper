export const locales = ['en', 'es'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const localeCookieName = 'kolorpaper_locale';

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Detect the active locale from a pathname.
 * English lives at the root (`/`, `/nature/flowers`, ...), while non-default
 * locales use a prefix (`/es`, `/es/nature/flowers`, ...).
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
 * Example:
 * - localizeHref('/nature/flowers', 'en') -> '/nature/flowers'
 * - localizeHref('/nature/flowers', 'es') -> '/es/nature/flowers'
 * - localizeHref('/es/nature/flowers', 'en') -> '/nature/flowers'
 * - localizeHref('/', 'es') -> '/es'
 */
export function localizeHref(path: string, targetLocale: Locale): string {
  const basePath = stripLocalePrefix(path);
  if (targetLocale === defaultLocale) {
    return basePath;
  }
  return basePath === '/' ? `/${targetLocale}` : `/${targetLocale}${basePath}`;
}
