'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useI18n } from './I18nProvider';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const { t } = useI18n();
  const [progress, setProgress] = useState(0);
  const [readyToEnter, setReadyToEnter] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Skip immediately if ?autostart=1
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      const raf = window.requestAnimationFrame(() => {
        setDismissed(true);
        onComplete();
      });
      return () => window.cancelAnimationFrame(raf);
    }

    let cancelled = false;
    let rafId = 0;
    const start = performance.now();
    const duration = 1150;

    // Wait for fonts while driving smooth real progress
    const fontPromise = document.fonts ? document.fonts.ready : Promise.resolve();
    let fontsLoaded = false;
    void fontPromise.then(() => {
      fontsLoaded = true;
    });

    const step = (now: number) => {
      if (cancelled) return;
      const elapsed = now - start;
      const raw = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - raw, 3);
      const pct = Math.min(Math.round(eased * (fontsLoaded ? 100 : 94)), 100);
      setProgress(pct);

      if (raw >= 1 && fontsLoaded) {
        setProgress(100);
        setReadyToEnter(true);
        return;
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [onComplete]);

  // Subtle 2D liquid particle ring animation inside preloader
  useEffect(() => {
    if (dismissed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const size = 240;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    let rafId = 0;
    const count = 48;
    const renderFrame = (time: number) => {
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const t = time * 0.0014;

      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + t * 0.45;
        const wobble = prefersReduced ? 0 : Math.sin(angle * 4 + t * 2.2) * 5.5;
        const r = 74 + wobble;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        const alpha = 0.28 + 0.55 * (0.5 + 0.5 * Math.sin(angle * 2 - t * 2));

        ctx.beginPath();
        ctx.arc(x, y, i % 4 === 0 ? 2.1 : 1.25, 0, Math.PI * 2);
        ctx.fillStyle = i % 3 === 0 ? `rgba(96, 165, 250, ${alpha})` : `rgba(232, 236, 242, ${alpha})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [dismissed]);

  const handleEnter = () => {
    setDismissed(true);
    window.setTimeout(() => {
      onComplete();
    }, 360);
  };

  if (dismissed) return null;

  return (
    <AnimatePresence>
      <motion.div
        data-testid="cinematic-preloader"
        initial={{ opacity: 1 }}
        animate={{ opacity: dismissed ? 0 : 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-[80] flex flex-col items-center justify-between bg-[#07080b] px-6 py-8 text-[#e8ecf2]"
      >
        {/* Top bar inside preloader */}
        <div className="flex w-full max-w-6xl items-center justify-between">
          <span className="font-mono-tabular text-xs tracking-[0.22em] text-[#939bab] uppercase">
            {t('preloader.subtitle')}
          </span>
          <button
            type="button"
            onClick={handleEnter}
            className="rounded-md border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#e8ecf2]/80 transition-colors duration-200 hover:border-[#60a5fa]/60 hover:text-white whitespace-nowrap shrink-0"
          >
            {t('preloader.skip')}
          </button>
        </div>

        {/* Center Monogram + Liquid Ring + ABDULOBRIY reveal */}
        <div className="relative flex flex-col items-center justify-center text-center">
          <div className="relative flex h-60 w-60 items-center justify-center">
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="h-60 w-60"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-editorial text-6xl font-light tracking-tight text-[#e8ecf2]">
                A
              </span>
            </div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 14, letterSpacing: '0.32em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.24em' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 text-2xl font-semibold tracking-[0.24em] text-[#e8ecf2] sm:text-3xl"
          >
            ABDULOBRIY
          </motion.h1>

          <div className="mt-4 flex items-center gap-3">
            <div className="h-[1px] w-28 overflow-hidden bg-white/15">
              <div
                className="h-full bg-[#60a5fa] transition-[width] duration-150 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="font-mono-tabular text-xs text-[#939bab]">{progress}%</span>
          </div>

          <div className="mt-8 min-h-[48px]">
            {readyToEnter ? (
              <motion.button
                type="button"
                onClick={handleEnter}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="group inline-flex items-center gap-3 rounded-lg border border-[#60a5fa]/50 bg-[#0d0f14] px-6 py-3 text-sm font-medium text-[#e8ecf2] transition-all duration-200 hover:border-[#60a5fa] hover:bg-[#131926] whitespace-nowrap"
              >
                <span>{t('preloader.enter')}</span>
                <ArrowRight className="h-4 w-4 text-[#60a5fa] transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>
            ) : (
              <p className="text-xs text-[#939bab]">{t('preloader.loading')}</p>
            )}
          </div>
        </div>

        {/* Bottom signature */}
        <div className="text-center text-xs text-[#939bab]/70">
          <span>{t('profile.location')}</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>{t('brand.tagline')}</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
