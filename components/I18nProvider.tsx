'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  EN_DICTIONARY,
  STATIC_DICTIONARIES,
  UZ_DICTIONARY,
  type TranslationDictionary,
} from '@/lib/i18n/dictionary';
import { DEFAULT_LOCALE_CODE, SUPPORTED_LOCALES } from '@/lib/i18n/locales';
import {
  getLocaleDirection,
  isValidLocaleCode,
  sanitizeTranslatedDictionary,
} from '@/lib/i18n/translation-helpers';

const LOCALE_STORAGE_KEY = 'abdulobriy_locale_v1';
const DICT_CACHE_PREFIX = 'abdulobriy_i18n_v1_';

interface I18nContextValue {
  locale: string;
  dir: 'ltr' | 'rtl';
  isTranslating: boolean;
  translationError: string | null;
  t: (key: string) => string;
  changeLocale: (nextCode: string) => Promise<void>;
  dismissError: () => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<string>(DEFAULT_LOCALE_CODE);
  const [dictionary, setDictionary] = useState<TranslationDictionary>(UZ_DICTIONARY);
  const [isTranslating, setIsTranslating] = useState<boolean>(false);
  const [translationError, setTranslationError] = useState<string | null>(null);
  const requestIdRef = React.useRef(0);
  const abortRef = React.useRef<AbortController | null>(null);

  const applyDocumentAttributes = useCallback(
    (code: string, dict: TranslationDictionary) => {
      if (typeof document === 'undefined') return;
      const nextDir = getLocaleDirection(code);
      document.documentElement.lang = code;
      document.documentElement.dir = nextDir;
      if (dict['meta.title']) {
        document.title = dict['meta.title'];
      }
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl && dict['meta.description']) {
        descEl.setAttribute('content', dict['meta.description']);
      }
    },
    []
  );

  const fetchAndApplyLocale = useCallback(
    async (nextCode: string, persistPreference: boolean) => {
      if (!isValidLocaleCode(nextCode)) return;
      requestIdRef.current += 1;
      const currentRequestId = requestIdRef.current;
      abortRef.current?.abort();
      abortRef.current = null;
      setTranslationError(null);

      // 1. Check built-in static dictionaries
      if (STATIC_DICTIONARIES[nextCode]) {
        const nextDict = STATIC_DICTIONARIES[nextCode];
        setIsTranslating(false);
        setLocale(nextCode);
        setDictionary(nextDict);
        applyDocumentAttributes(nextCode, nextDict);
        if (persistPreference && typeof window !== 'undefined') {
          window.localStorage.setItem(LOCALE_STORAGE_KEY, nextCode);
        }
        return;
      }

      // 2. Check localStorage translation cache
      if (typeof window !== 'undefined') {
        try {
          const rawCached = window.localStorage.getItem(`${DICT_CACHE_PREFIX}${nextCode}`);
          if (rawCached) {
            const parsed = JSON.parse(rawCached) as unknown;
            const validated = sanitizeTranslatedDictionary(parsed, EN_DICTIONARY);
            setIsTranslating(false);
            setLocale(nextCode);
            setDictionary(validated);
            applyDocumentAttributes(nextCode, validated);
            if (persistPreference) {
              window.localStorage.setItem(LOCALE_STORAGE_KEY, nextCode);
            }
            return;
          }
        } catch {
          // Ignore malformed cache entry
        }
      }

      // 3. Keep old language visible while translating full experience via server API
      const controller = new AbortController();
      abortRef.current = controller;
      setIsTranslating(true);
      try {
        const res = await fetch('/api/translate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ targetLang: nextCode }),
          signal: controller.signal,
        });

        const payload = (await res.json()) as {
          translations?: unknown;
          error?: string;
        };

        if (currentRequestId !== requestIdRef.current) return;

        if (!res.ok || !payload.translations) {
          throw new Error(payload.error || 'Translation request failed.');
        }

        const validated = sanitizeTranslatedDictionary(payload.translations, EN_DICTIONARY);

        if (typeof window !== 'undefined') {
          try {
            window.localStorage.setItem(
              `${DICT_CACHE_PREFIX}${nextCode}`,
              JSON.stringify(validated)
            );
            if (persistPreference) {
              window.localStorage.setItem(LOCALE_STORAGE_KEY, nextCode);
            }
          } catch {
            // Ignore localStorage quota issues
          }
        }

        setLocale(nextCode);
        setDictionary(validated);
        applyDocumentAttributes(nextCode, validated);
      } catch (err) {
        if ((err as Error)?.name === 'AbortError' || currentRequestId !== requestIdRef.current) {
          return;
        }
        console.error('Locale switch failed:', err);
        setTranslationError(dictionary['lang.error'] || EN_DICTIONARY['lang.error']);
      } finally {
        if (currentRequestId === requestIdRef.current) {
          setIsTranslating(false);
        }
      }
    },
    [applyDocumentAttributes, dictionary]
  );

  // Restore saved preference on mount (defaults to 'uz' when unset)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved && isValidLocaleCode(saved) && saved !== DEFAULT_LOCALE_CODE) {
      const timer = window.setTimeout(() => {
        void fetchAndApplyLocale(saved, false);
      }, 0);
      return () => window.clearTimeout(timer);
    }
    applyDocumentAttributes(DEFAULT_LOCALE_CODE, UZ_DICTIONARY);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const changeLocale = useCallback(
    async (nextCode: string) => {
      if (nextCode === locale) return;
      await fetchAndApplyLocale(nextCode, true);
    },
    [fetchAndApplyLocale, locale]
  );

  const dismissError = useCallback(() => {
    setTranslationError(null);
  }, []);

  const t = useCallback(
    (key: string): string => {
      return dictionary[key] ?? EN_DICTIONARY[key] ?? key;
    },
    [dictionary]
  );

  const dir = useMemo(() => {
    return SUPPORTED_LOCALES.find((l) => l.code === locale)?.dir ?? 'ltr';
  }, [locale]);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      dir,
      isTranslating,
      translationError,
      t,
      changeLocale,
      dismissError,
    }),
    [locale, dir, isTranslating, translationError, t, changeLocale, dismissError]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
