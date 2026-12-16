'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Globe, Search, Check, Loader2, X } from 'lucide-react';
import { useI18n } from './I18nProvider';
import { filterLocales, getLocaleOption } from '@/lib/i18n/translation-helpers';

export default function LanguageSelector() {
  const { locale, isTranslating, translationError, t, changeLocale, dismissError } = useI18n();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const activeLocale = useMemo(() => getLocaleOption(locale), [locale]);
  const filteredLocales = useMemo(() => filterLocales(search), [search]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setSearch('');
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setSearch('');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => searchInputRef.current?.focus(), 40);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  const handleToggle = () => {
    setOpen((prev) => {
      if (prev) setSearch('');
      return !prev;
    });
  };

  const handleSelect = async (code: string) => {
    setOpen(false);
    setSearch('');
    await changeLocale(code);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={t('lang.selectLabel')}
        data-testid="language-selector-trigger"
        className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/12 bg-[#0d0f14] px-3 text-xs font-medium text-[#e8ecf2] transition-colors duration-200 hover:border-[#60a5fa]/50 whitespace-nowrap shrink-0"
      >
        {isTranslating ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#60a5fa]" />
        ) : (
          <Globe className="h-3.5 w-3.5 text-[#60a5fa]" />
        )}
        <span className="font-mono-tabular uppercase">{activeLocale?.code || locale}</span>
      </button>

      {isTranslating && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-[65] flex items-center gap-2.5 rounded-lg border border-[#60a5fa]/35 bg-[#0d0f14] px-4 py-2.5 text-xs text-[#e8ecf2] shadow-2xl"
        >
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#60a5fa]" />
          <span>{t('lang.translating')}</span>
        </div>
      )}

      {translationError && (
        <div
          role="alert"
          className="fixed bottom-5 right-5 z-[65] flex items-center gap-3 rounded-lg border border-red-400/40 bg-[#140e12] px-4 py-2.5 text-xs text-red-200 shadow-2xl"
        >
          <span>{translationError}</span>
          <button
            type="button"
            onClick={dismissError}
            aria-label={t('nav.closeMenu')}
            className="text-red-300 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {open && (
        <div
          data-testid="language-selector-dropdown"
          className="absolute right-0 mt-2 w-72 overflow-hidden rounded-xl border border-white/14 bg-[#0d0f14] shadow-2xl sm:w-80 z-[60]"
        >
          <div className="border-b border-white/10 p-2.5">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#939bab]" />
              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('lang.searchPlaceholder')}
                aria-label={t('lang.searchPlaceholder')}
                className="w-full rounded-lg border border-white/10 bg-[#07080b] py-2 pl-8 pr-3 text-xs text-[#e8ecf2] placeholder-[#939bab] focus:border-[#60a5fa]/60 focus:outline-none"
              />
            </div>
          </div>

          <ul
            role="listbox"
            aria-label={t('lang.selectLabel')}
            className="max-h-72 overflow-y-auto p-1.5"
          >
            {filteredLocales.length === 0 ? (
              <li className="px-3 py-6 text-center text-xs text-[#939bab]">
                {t('lang.emptySearch')}
              </li>
            ) : (
              filteredLocales.map((item) => {
                const isSelected = item.code === locale;
                return (
                  <li key={item.code} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={() => void handleSelect(item.code)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors duration-150 ${
                        isSelected
                          ? 'bg-[#60a5fa]/15 text-white'
                          : 'text-[#e8ecf2]/85 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <div className="flex min-w-0 flex-col">
                        <span className="truncate font-medium">{item.nativeName}</span>
                        <span className="truncate text-[11px] text-[#939bab]">
                          {item.name} · {item.code}
                          {item.dir === 'rtl' ? ` · ${t('lang.rtlBadge')}` : ''}
                        </span>
                      </div>
                      {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-[#60a5fa]" />}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
