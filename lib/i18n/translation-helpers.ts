import { SUPPORTED_LOCALES, DEFAULT_LOCALE_CODE, type LocaleOption } from './locales';
import { EN_DICTIONARY, type TranslationDictionary } from './dictionary';
import type { SkillCategory } from '@/config/skills';

export const PROTECTED_LITERALS = [
  'ABDULOBRIY',
  'Abdulobriy Gofurov',
  '@ _abdu1boriy_12',
  '@A_B_D_U_L_B_O_R',
  '@night_silent_w',
  'dgehrg33@gmail.com',
  'Meta IT School',
  'Allianz Arena',
  '24 School Official',
  'Band Up AI',
  'Artisanal Flame Kitchen',
  'NEXUS ARENA',
  'CuraNova Pharmacy',
  'Valmora',
  'Disney',
  'Panda Villas',
  'New Year Shop',
  'Uzbekistan National',
  'Harry Potter',
  'Kestrel Systems',
  'Apple',
  'Saber Seven',
] as const;

export function getLocaleOption(code: string): LocaleOption | undefined {
  return SUPPORTED_LOCALES.find((l) => l.code === code);
}

export function isValidLocaleCode(code: string): boolean {
  return SUPPORTED_LOCALES.some((l) => l.code === code);
}

export function getLocaleDirection(code: string): 'ltr' | 'rtl' {
  return getLocaleOption(code)?.dir ?? 'ltr';
}

export function detectBrowserLocale(navigatorLang?: string): string {
  if (!navigatorLang) return DEFAULT_LOCALE_CODE;
  const normalized = navigatorLang.trim();
  const exact = SUPPORTED_LOCALES.find(
    (l) => l.code.toLowerCase() === normalized.toLowerCase()
  );
  if (exact) return exact.code;
  const base = normalized.split('-')[0].toLowerCase();
  const baseMatch = SUPPORTED_LOCALES.find((l) => l.code.toLowerCase() === base);
  return baseMatch ? baseMatch.code : DEFAULT_LOCALE_CODE;
}

export function filterLocales(query: string): LocaleOption[] {
  const q = query.trim().toLowerCase();
  if (!q) return SUPPORTED_LOCALES;
  return SUPPORTED_LOCALES.filter(
    (locale) =>
      locale.name.toLowerCase().includes(q) ||
      locale.nativeName.toLowerCase().includes(q) ||
      locale.code.toLowerCase().includes(q)
  );
}

export function filterSkillCategories(
  categories: SkillCategory[],
  query: string,
  selectedCategoryId: string
): SkillCategory[] {
  const q = query.trim().toLowerCase();
  return categories
    .filter((cat) => selectedCategoryId === 'all' || cat.id === selectedCategoryId)
    .map((cat) => {
      if (!q) return cat;
      const filteredItems = cat.items.filter((item) =>
        item.name.toLowerCase().includes(q)
      );
      return {
        ...cat,
        items: filteredItems,
      };
    })
    .filter((cat) => cat.items.length > 0);
}

/**
 * Ensures translated dictionaries retain every required key from EN_DICTIONARY
 * without returning empty or non-string values.
 */
export function sanitizeTranslatedDictionary(
  raw: unknown,
  fallback: TranslationDictionary = EN_DICTIONARY
): TranslationDictionary {
  const result: TranslationDictionary = {};
  const record =
    raw && typeof raw === 'object' && !Array.isArray(raw)
      ? (raw as Record<string, unknown>)
      : {};

  for (const key of Object.keys(fallback)) {
    const val = record[key];
    if (typeof val === 'string' && val.trim().length > 0) {
      result[key] = val.trim();
    } else {
      result[key] = fallback[key];
    }
  }
  return result;
}
