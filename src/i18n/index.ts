import { en } from './en';
import { es } from './es';
import type { Locale } from './config';
import type { Dictionary } from './types';

const dictionaries: Record<Locale, Dictionary> = {
  en,
  es,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}

export * from './config';
export type { Dictionary };
