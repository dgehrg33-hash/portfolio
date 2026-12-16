'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { useI18n } from './I18nProvider';
import { PROFILE_CONFIG } from '@/config/profile';
import studioImg from '@/src/assets/images/editorial_monolith_studio_1797436702036.jpg';

export default function AboutSection() {
  const { t } = useI18n();

  return (
    <section
      id="about"
      data-chapter="2"
      className="relative z-10 border-t border-white/[0.08] bg-[#07080b]/85 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <span className="font-mono-tabular text-xs tracking-[0.2em] text-[#60a5fa] uppercase">
            {t('chapter.02')}
          </span>
          <span className="text-xs text-[#939bab]">
            {PROFILE_CONFIG.displayName}
            {PROFILE_CONFIG.showGrade8Label ? ` · ${t('profile.grade8')}` : ''}
          </span>
        </div>

        <h2
          className="mt-5 max-w-3xl font-semibold tracking-tight text-[#e8ecf2] text-balance"
          style={{ fontSize: 'clamp(2rem, 4.2vw, 3.6rem)', lineHeight: 1.05 }}
        >
          {t('about.heading')}
        </h2>

        {/* 2-Column Balanced Editorial Split */}
        <div className="mt-12 grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <blockquote className="font-editorial text-2xl leading-snug text-[#e8ecf2] sm:text-3xl">
                “{t('about.introQuote')}”
              </blockquote>

              <div className="mt-8 space-y-5 text-base leading-relaxed text-[#939bab]">
                <p>{t('about.storyParagraph1')}</p>
                <p>{t('about.storyParagraph2')}</p>
              </div>
            </div>

            {/* Clean unboxed editorial metadata strip */}
            <div className="mt-10 grid gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
              <div>
                <p className="text-xs text-[#939bab]">{t('about.statEducationLabel')}</p>
                <p className="mt-1.5 text-sm font-medium text-[#e8ecf2]">
                  {t('about.statEducationValue')}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#939bab]">{t('about.statProjectsLabel')}</p>
                <p className="mt-1.5 text-sm font-medium text-[#e8ecf2]">
                  {t('about.statProjectsValue')}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#939bab]">{t('about.statLanguagesLabel')}</p>
                <p className="mt-1.5 text-sm font-medium text-[#e8ecf2]">
                  {t('about.statLanguagesValue')}
                </p>
              </div>
            </div>
          </div>

          <div className="relative min-h-[340px] overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f14] lg:col-span-5">
            <Image
              src={studioImg}
              alt="Minimalist architectural studio with cool light"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              referrerPolicy="no-referrer"
              className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080b]/85 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-[#e8ecf2]/90">
              <span>{t('profile.location')}</span>
              <span className="font-mono-tabular text-[#939bab]">40.78° N · 72.34° E</span>
            </div>
          </div>
        </div>

        {/* Animated Editable Career Timeline */}
        <div className="mt-20 border-t border-white/[0.08] pt-14">
          <h3 className="text-sm font-medium tracking-wide text-[#e8ecf2]">
            {t('about.timelineHeading')}
          </h3>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE_CONFIG.timeline.map((entry, idx) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group rounded-xl border border-white/[0.08] bg-[#0d0f14]/90 p-6 transition-colors duration-200 hover:border-[#60a5fa]/45"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono-tabular text-2xl font-semibold text-[#e8ecf2]">
                    {entry.year}
                  </span>
                  <span className="font-mono-tabular text-xs text-[#60a5fa]">
                    0{idx + 1}
                  </span>
                </div>
                <h4 className="mt-4 text-sm font-medium text-[#e8ecf2]">
                  {t(entry.titleKey)}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#939bab]">
                  {t(entry.descriptionKey)}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
