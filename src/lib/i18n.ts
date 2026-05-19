import ua from '../i18n/ua.json';
import en from '../i18n/en.json';

const translations = { ua, en } as const;

export type Locale = keyof typeof translations;

/**
 * Хелпер для перекладів. Використання в .astro:
 *   const t = useTranslations(Astro.currentLocale);
 *   <h1>{t('hero.name')}</h1>
 */
export function useTranslations(locale: string | undefined) {
  const lang = (locale === 'en' ? 'en' : 'ua') as Locale;
  return function t(key: string): string {
    const parts = key.split('.');
    let value: any = translations[lang];
    for (const part of parts) {
      value = value?.[part];
    }
    return typeof value === 'string' ? value : key;
  };
}

/**
 * Повертає URL для конкретної мови.
 * getLocalizedPath('/memories', 'en') => '/en/memories'
 */
export function getLocalizedPath(path: string, locale: Locale): string {
  if (locale === 'ua') return path;
  return `/en${path}`;
}
