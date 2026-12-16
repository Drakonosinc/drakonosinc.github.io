export const LOCALES = ['en', 'es'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'EN',
  es: 'ES',
};

export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
};

/**
 * Builds a localized internal path.
 * Default locale ('en') lives at root (`/...`); additional locales use `/<locale>/...`.
 */
export function localePath(locale: Locale, path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const withTrailing = normalized.endsWith('/') ? normalized : `${normalized}/`;

  if (locale === DEFAULT_LOCALE) {
    return withTrailing;
  }
  return withTrailing === '/' ? `/${locale}/` : `/${locale}${withTrailing}`;
}

/**
 * Strips any known non-default locale prefix from a pathname so we can map cleanly across languages.
 */
export function stripLocalePrefix(pathname: string): string {
  for (const loc of LOCALES) {
    if (loc === DEFAULT_LOCALE) continue;
    const prefix = `/${loc}`;
    if (pathname === prefix || pathname === `${prefix}/`) {
      return '/';
    }
    if (pathname.startsWith(`${prefix}/`)) {
      return pathname.slice(prefix.length);
    }
  }
  return pathname || '/';
}

export function getAlternateUrls(path: string, siteUrl = 'https://drakonosinc.github.io'): Array<{ locale: Locale; href: string }> {
  const cleanBase = stripLocalePrefix(path);
  return LOCALES.map((locale) => ({
    locale,
    href: new URL(localePath(locale, cleanBase), siteUrl).toString(),
  }));
}
