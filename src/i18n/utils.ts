import { ui, defaultLang, languages } from './ui';

export type Lang = keyof typeof ui;

export function useTranslations(lang: Lang) {
  return function t(
    key: keyof (typeof ui)[typeof defaultLang],
    params?: Record<string, string | number>,
  ): string {
    const table = ui[lang] as Record<string, string>;
    let value: string = table[key] ?? (ui[defaultLang] as Record<string, string>)[key] ?? String(key);

    if (params) {
      for (const name of Object.keys(params)) {
        value = value.replace(new RegExp(`\\{${name}\\}`, 'g'), String(params[name]));
      }
    }

    return value;
  };
}

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function getDirection(lang: Lang): 'ltr' | 'rtl' {
  return languages[lang]?.dir ?? 'ltr';
}

/** Returns the requested path with the locale prefix applied (default locale has no prefix). */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const localized = lang === defaultLang ? clean : clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
  // Prefix the deploy base (e.g. "/" or "/sub/") so internal links work from a sub-path.
  return `${import.meta.env.BASE_URL}${localized.replace(/^\//, '')}`;
}

/** The current pathname with any locale prefix removed (e.g. /fr/shop -> /shop). */
export function getPathWithoutLocale(url: URL): string {
  const lang = getLangFromUrl(url);
  const base = import.meta.env.BASE_URL;
  let rest = url.pathname;
  // Drop the deploy base so the result is a base-free path (localizePath re-adds it).
  if (base !== '/' && rest.startsWith(base)) rest = `/${rest.slice(base.length)}`;
  if (lang !== defaultLang) {
    rest = rest.replace(new RegExp(`^/${lang}(?=/|$)`), '');
  }
  if (rest === '') rest = '/';
  return rest;
}

/** Open Graph locale code for a language. */
export function getOgLocale(lang: Lang): string {
  const map: Record<Lang, string> = { ar: 'ar_MA', fr: 'fr_MA', en: 'en_US' };
  return map[lang] ?? 'en_US';
}

export const locales = Object.keys(ui) as Lang[];


