import it from '@/messages/it.json';
import en from '@/messages/en.json';
import { languages, type Language } from './languages';
import { loaders } from './loaders';

export type MessageKey = keyof typeof en;
const translations: Partial<Record<Language, Record<string, string>>> = {};
export const messages = { it, en } as Record<Language, typeof en>;

export async function loadLocale(code: Language) {
  if (code === 'it' || code === 'en' || translations[code]) return;
  translations[code] = (await loaders[code]()).default;
  messages[code] = Object.fromEntries(
    Object.entries(en).map(([key, value]) => [key, phrase(code, value)]),
  ) as typeof en;
}

export function phrase(locale: Language, english: string) {
  const translated = translations[locale]?.[english.trim()];
  return typeof translated === 'string'
    ? english.replace(english.trim(), () => translated)
    : english;
}

// Product and editorial records can be created before the selected dictionary arrives.
export function localized({it, en}: {it: string; en: string}) {
  const value = {it, en} as Record<Language, string>;
  for (const {code} of languages) {
    if (code !== 'it' && code !== 'en') {
      Object.defineProperty(value, code, {enumerable:true, get:()=>phrase(code,en)});
    }
  }
  return value;
}
