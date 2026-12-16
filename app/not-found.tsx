'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useI18n } from '@/components/I18nProvider';

export default function NotFoundPage() {
  const { t } = useI18n();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#07080b] px-6 text-center text-[#e8ecf2]">
      <span className="font-mono-tabular text-xs tracking-[0.25em] text-[#60a5fa] uppercase">
        ABDULOBRIY
      </span>
      <h1 className="mt-4 font-mono-tabular text-7xl font-semibold tracking-tight text-white sm:text-8xl">
        {t('notFound.code')}
      </h1>
      <h2 className="mt-4 font-editorial text-2xl text-[#cbd5e1] sm:text-3xl">
        {t('notFound.title')}
      </h2>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#939bab]">
        {t('notFound.description')}
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2.5 rounded-lg bg-[#e8ecf2] px-5 py-3 text-sm font-semibold text-[#07080b] transition-colors hover:bg-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{t('notFound.returnHome')}</span>
      </Link>
    </main>
  );
}
