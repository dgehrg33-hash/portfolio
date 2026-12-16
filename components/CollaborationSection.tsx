'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { useI18n } from './I18nProvider';
import emblemImg from '@/src/assets/images/monogram_obsidian_emblem_1797436704140.jpg';

const COLLAB_PILLARS = [
  { num: '01', titleKey: 'collab.pillar1.title', descKey: 'collab.pillar1.desc' },
  { num: '02', titleKey: 'collab.pillar2.title', descKey: 'collab.pillar2.desc' },
  { num: '03', titleKey: 'collab.pillar3.title', descKey: 'collab.pillar3.desc' },
];

export default function CollaborationSection() {
  const { t } = useI18n();

  return (
    <section
      id="collaboration"
      data-chapter="6"
      className="relative z-10 border-t border-white/[0.08] bg-[#07080b]/88 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <span className="font-mono-tabular text-xs tracking-[0.2em] text-[#60a5fa] uppercase">
          {t('chapter.06')}
        </span>

        <div className="mt-8 grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f14] lg:col-span-5">
            <Image
              src={emblemImg}
              alt="Minimalist obsidian and brushed silver geometric sculpture"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              referrerPolicy="no-referrer"
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <h2
                className="font-semibold tracking-tight text-[#e8ecf2] text-balance"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.3rem)', lineHeight: 1.08 }}
              >
                {t('collab.heading')}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#939bab] sm:text-lg">
                {t('collab.lead')}
              </p>
            </div>

            <div className="mt-10 space-y-5 border-t border-white/[0.08] pt-8">
              {COLLAB_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.num}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="flex flex-col gap-2 border-b border-white/[0.06] pb-5 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <span className="font-mono-tabular text-xs text-[#60a5fa] shrink-0">
                    {pillar.num}
                  </span>
                  <div>
                    <h3 className="text-base font-medium text-[#e8ecf2]">
                      {t(pillar.titleKey)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#939bab]">
                      {t(pillar.descKey)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
