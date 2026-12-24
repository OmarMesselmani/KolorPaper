import type { Locale } from './config';
import en from './dictionaries/en.json';
import es from './dictionaries/es.json';
import pt from './dictionaries/pt.json';
import de from './dictionaries/de.json';
import fr from './dictionaries/fr.json';

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = {
  en,
  es,
  pt,
  de,
  fr,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
