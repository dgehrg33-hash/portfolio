'use client';

import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useI18n } from './I18nProvider';

export default function HeroSection() {
  const { t } = useI18n();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      data-chapter="1"
      className="relative z-10 flex min-h-screen w-full flex-col justify-between bg-gradient-to-b from-[#07080b]/60 via-[#07080b]/45 to-[#07080b]/85 px-5 pt-28 pb-10 sm:px-8 lg:bg-none lg:px-12"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono-tabular text-xs tracking-[0.22em] text-[#60a5fa] uppercase"
          >
            {t('chapter.01')} · {t('hero.kicker')}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-semibold tracking-tight text-[#e8ecf2] text-balance"
            style={{ fontSize: 'clamp(2.75rem, 7vw, 6.25rem)', lineHeight: 0.96 }}
          >
            ABDULOBRIY
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-editorial text-xl font-normal tracking-wide text-[#cbd5e1] sm:text-2xl lg:text-3xl"
          >
            {t('hero.role')}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#cbd5e1]/85 sm:text-lg"
          >
            {t('hero.description')}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 max-w-xl text-sm leading-relaxed text-[#939bab]"
          >
            {t('hero.subnote')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('work')}
              className="group inline-flex items-center gap-3 rounded-lg bg-[#e8ecf2] px-6 py-3 text-sm font-semibold text-[#07080b] transition-all duration-200 hover:bg-white whitespace-nowrap shrink-0"
            >
              <span>{t('hero.ctaPrimary')}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('about')}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0d0f14]/80 px-6 py-3 text-sm font-medium text-[#e8ecf2] transition-colors duration-200 hover:border-[#60a5fa]/60 hover:text-white whitespace-nowrap shrink-0"
            >
              <span>{t('hero.ctaSecondary')}</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Anchor */}
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5 text-xs text-[#939bab]">
        <div className="flex items-center gap-2.5 whitespace-nowrap">
          <span>{t('profile.location')}</span>
          <span aria-hidden="true">·</span>
          <span>Meta IT School</span>
        </div>

        <button
          type="button"
          onClick={() => scrollTo('about')}
          className="inline-flex items-center gap-2 text-xs text-[#939bab] transition-colors hover:text-[#e8ecf2] whitespace-nowrap shrink-0"
        >
          <span>{t('hero.scrollHint')}</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#60a5fa]" />
        </button>
      </div>
    </section>
  );
}
