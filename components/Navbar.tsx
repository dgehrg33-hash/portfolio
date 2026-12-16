'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useI18n } from './I18nProvider';
import LanguageSelector from './LanguageSelector';
import AmbientAudio from './AmbientAudio';

interface NavbarProps {
  activeChapter: number;
  scrollProgress: number;
}

const CHAPTER_LINKS = [
  { id: 'hero', num: '01', navKey: 'nav.home', chapterKey: 'chapter.01' },
  { id: 'about', num: '02', navKey: 'nav.about', chapterKey: 'chapter.02' },
  { id: 'work', num: '03', navKey: 'nav.work', chapterKey: 'chapter.03' },
  { id: 'capabilities', num: '04', navKey: null, chapterKey: 'chapter.04' },
  { id: 'skills', num: '05', navKey: 'nav.skills', chapterKey: 'chapter.05' },
  { id: 'collaboration', num: '06', navKey: null, chapterKey: 'chapter.06' },
  { id: 'contact', num: '07', navKey: 'nav.contact', chapterKey: 'chapter.07' },
];

export default function Navbar({ activeChapter, scrollProgress }: NavbarProps) {
  const { t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const primaryNavLinks = CHAPTER_LINKS.filter((c) => c.navKey !== null);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:rounded-lg focus:bg-[#0d0f14] focus:px-4 focus:py-2 focus:text-sm focus:text-white focus:ring-2 focus:ring-[#60a5fa]"
      >
        {t('nav.skipToMain')}
      </a>

      {/* Clean 3-Zone Top Bar Contract */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.08] bg-[#07080b]/92">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            className="text-sm font-semibold tracking-[0.22em] text-[#e8ecf2] transition-colors hover:text-white whitespace-nowrap shrink-0"
          >
            ABDULOBRIY
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7"
          >
            {primaryNavLinks.map((item, idx) => {
              const chapterIdx = CHAPTER_LINKS.findIndex((c) => c.id === item.id) + 1;
              const isActive = activeChapter === chapterIdx;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-xs font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    isActive ? 'text-white' : 'text-[#939bab] hover:text-[#e8ecf2]'
                  }`}
                >
                  {t(item.navKey as string)}
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-[#60a5fa] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                  <span className="sr-only">{idx + 1}</span>
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language Selector + Audio + Menu Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <LanguageSelector />
            <AmbientAudio />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label={t('nav.openMenu')}
              data-testid="open-fullscreen-menu"
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/12 bg-[#0d0f14] px-3 text-xs font-medium text-[#e8ecf2] transition-colors duration-200 hover:border-[#60a5fa]/50 whitespace-nowrap shrink-0"
            >
              <Menu className="h-4 w-4" />
              <span className="hidden sm:inline">{t('nav.menu')}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Desktop Right-Edge Subtle Chapter Progress Rail */}
      <aside
        aria-label="Chapter progress"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        <div className="h-24 w-[1px] overflow-hidden bg-white/10">
          <div
            className="w-full bg-[#60a5fa] transition-[height] duration-150"
            style={{ height: `${Math.round(scrollProgress * 100)}%` }}
          />
        </div>
        <div className="flex flex-col items-end gap-1.5">
          {CHAPTER_LINKS.map((ch, index) => {
            const num = index + 1;
            const isActive = activeChapter === num;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => scrollToSection(ch.id)}
                aria-label={t(ch.chapterKey)}
                className={`font-mono-tabular text-[11px] transition-colors duration-200 ${
                  isActive
                    ? 'font-semibold text-[#60a5fa]'
                    : 'text-[#939bab]/60 hover:text-[#e8ecf2]'
                }`}
              >
                {ch.num}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Fullscreen Animated Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.menu')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[75] flex flex-col justify-between bg-[#07080b] px-6 py-6 sm:px-12 sm:py-10"
          >
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
              <span className="text-sm font-semibold tracking-[0.22em] text-[#e8ecf2]">
                ABDULOBRIY
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label={t('nav.closeMenu')}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 px-4 text-xs font-medium text-[#e8ecf2] transition-colors hover:border-[#60a5fa]"
              >
                <X className="h-4 w-4" />
                <span>{t('nav.closeMenu')}</span>
              </button>
            </div>

            <nav className="mx-auto grid w-full max-w-6xl gap-3 py-8 sm:grid-cols-2 sm:gap-6">
              {CHAPTER_LINKS.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => scrollToSection(ch.id)}
                  className="group flex items-center justify-between border-b border-white/[0.08] py-4 text-left transition-colors hover:border-[#60a5fa]/50"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono-tabular text-xs text-[#60a5fa]">{ch.num}</span>
                    <span className="text-xl font-medium tracking-tight text-[#e8ecf2] transition-transform duration-200 group-hover:translate-x-2 sm:text-3xl">
                      {t(ch.chapterKey).replace(/^\d+\s*—\s*/, '')}
                    </span>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[#939bab] transition-colors group-hover:text-[#60a5fa]" />
                  <span className="sr-only">{idx + 1}</span>
                </button>
              ))}
            </nav>

            <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-[#939bab]">
              <span>{t('profile.location')}</span>
              <span>{t('brand.tagline')}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
