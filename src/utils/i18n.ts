import en from '../locales/en.json';
import zh from '../locales/zh.json';

export const translations = {
  en,
  zh,
} as const;

export type Language = 'en' | 'zh';
export type Translations = typeof translations.en;

export function getTranslations(lang: Language): Translations {
  return translations[lang] || translations.en;
}

export function getLocaleFromPath(pathname: string): Language {
  const match = pathname.match(/^\/(en|zh)(\/|$)/);
  return (match?.[1] as Language) || 'en';
}

export function getAlternateLocale(lang: Language): Language {
  return lang === 'en' ? 'zh' : 'en';
}

export function localizePath(path: string, lang: Language): string {
  if (lang === 'en') {
    return path;
  }
  return `/${lang}${path}`;
}
