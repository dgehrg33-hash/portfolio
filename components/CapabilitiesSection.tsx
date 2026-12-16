'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { useI18n } from './I18nProvider';
import liquidSculptureImg from '@/src/assets/images/liquid_silver_sculpture_1797436702194.jpg';
import ferrofluidImg from '@/src/assets/images/kinetic_fluid_waves_1797436703536.jpg';

const CAPABILITY_ITEMS = [
  { num: '01', titleKey: 'cap.item1.title', descKey: 'cap.item1.desc' },
  { num: '02', titleKey: 'cap.item2.title', descKey: 'cap.item2.desc' },
  { num: '03', titleKey: 'cap.item3.title', descKey: 'cap.item3.desc' },
  { num: '04', titleKey: 'cap.item4.title', descKey: 'cap.item4.desc' },
];

export default function CapabilitiesSection() {
  const { t } = useI18n();

  return (
    <section
      id="capabilities"
      data-chapter="4"
      className="relative z-10 border-t border-white/[0.08] bg-[#07080b]/88 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <span className="font-mono-tabular text-xs tracking-[0.2em] text-[#60a5fa] uppercase">
          {t('chapter.04')}
        </span>

        <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2
            className="max-w-2xl font-semibold tracking-tight text-[#e8ecf2] text-balance"
            style={{ fontSize: 'clamp(2rem, 4.2vw, 3.6rem)', lineHeight: 1.05 }}
          >
            {t('cap.heading')}
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-[#939bab]">
            {t('cap.subtitle')}
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* 4 Structured Capability Pillars */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {CAPABILITY_ITEMS.map((item, idx) => (
              <motion.article
                key={item.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0d0f14]/90 p-6 transition-colors duration-200 hover:border-[#60a5fa]/45"
              >
                <span className="font-mono-tabular text-xs text-[#60a5fa]">{item.num}</span>
                <div className="mt-6">
                  <h3 className="text-lg font-medium text-[#e8ecf2]">{t(item.titleKey)}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#939bab]">
                    {t(item.descKey)}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Curated Liquid Silver & Ferrofluid Study Visuals */}
          <div className="grid gap-5 lg:col-span-5">
            <div className="relative h-56 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f14]">
              <Image
                src={liquidSculptureImg}
                alt="Liquid chrome and dark glass abstract sculpture"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                referrerPolicy="no-referrer"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="relative h-56 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f14]">
              <Image
                src={ferrofluidImg}
                alt="Dark metallic ferrofluid ripples reflecting silver light"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                referrerPolicy="no-referrer"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
