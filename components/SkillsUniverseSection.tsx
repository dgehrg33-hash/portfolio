'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, Search, X } from 'lucide-react';
import { SKILL_CATEGORIES, TOTAL_SKILL_COUNT } from '@/config/skills';
import { filterSkillCategories } from '@/lib/i18n/translation-helpers';
import { useI18n } from './I18nProvider';

export default function SkillsUniverseSection() {
  const { t } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    SKILL_CATEGORIES.slice(0, 4).forEach((cat) => {
      initial[cat.id] = true;
    });
    return initial;
  });

  const constellationCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const filteredCategories = useMemo(
    () => filterSkillCategories(SKILL_CATEGORIES, searchQuery, selectedCategory),
    [searchQuery, selectedCategory]
  );

  const matchingCount = useMemo(
    () => filteredCategories.reduce((sum, c) => sum + c.items.length, 0),
    [filteredCategories]
  );

  const isFiltered = searchQuery.trim().length > 0 || selectedCategory !== 'all';

  // Interactive Animated Technology Constellation Canvas
  useEffect(() => {
    const canvas = constellationCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = canvas.clientWidth || 800;
    let height = canvas.clientHeight || 220;

    const resize = () => {
      width = canvas.clientWidth || 800;
      height = canvas.clientHeight || 220;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const nodes = SKILL_CATEGORIES.map((cat, idx) => {
      const angle = (idx / SKILL_CATEGORIES.length) * Math.PI * 2;
      return {
        id: cat.id,
        label: cat.index,
        color: cat.accentColor,
        baseX: 0.5 + Math.cos(angle) * 0.38,
        baseY: 0.5 + Math.sin(angle) * 0.34,
        phase: idx * 0.65,
      };
    });

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const tSec = prefersReduced ? 0 : time * 0.0008;

      const coords = nodes.map((n) => {
        const x = (n.baseX + Math.sin(tSec + n.phase) * 0.02) * width;
        const y = (n.baseY + Math.cos(tSec * 0.85 + n.phase) * 0.03) * height;
        const active = selectedCategory === 'all' || selectedCategory === n.id;
        return { ...n, x, y, active };
      });

      // Connecting constellation filaments
      ctx.lineWidth = 1;
      for (let i = 0; i < coords.length; i++) {
        const a = coords[i];
        const b = coords[(i + 1) % coords.length];
        const c = coords[(i + 5) % coords.length];
        ctx.strokeStyle =
          a.active && b.active
            ? 'rgba(96, 165, 250, 0.22)'
            : 'rgba(232, 236, 242, 0.06)';
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(232, 236, 242, 0.05)';
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(c.x, c.y);
        ctx.stroke();
      }

      // Nodes
      coords.forEach((node) => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.active ? 4.2 : 2.5, 0, Math.PI * 2);
        ctx.fillStyle = node.active ? node.color : 'rgba(147, 155, 171, 0.35)';
        ctx.fill();

        ctx.font = '10px monospace';
        ctx.fillStyle = node.active ? '#e8ecf2' : 'rgba(147, 155, 171, 0.45)';
        ctx.fillText(node.label, node.x + 8, node.y + 3);
      });

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [selectedCategory]);

  const toggleCategory = (id: string) => {
    setExpandedIds((prev) => {
      const currentlyExpanded = isFiltered ? prev[id] !== false : Boolean(prev[id]);
      return { ...prev, [id]: !currentlyExpanded };
    });
  };

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    filteredCategories.forEach((c) => {
      next[c.id] = true;
    });
    setExpandedIds(next);
  };

  const collapseAll = () => {
    setExpandedIds({});
  };

  return (
    <section
      id="skills"
      data-chapter="5"
      className="relative z-10 border-t border-white/[0.08] bg-[#07080b]/92 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <span className="font-mono-tabular text-xs tracking-[0.2em] text-[#60a5fa] uppercase">
          {t('chapter.05')}
        </span>

        <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2
            className="max-w-2xl font-semibold tracking-tight text-[#e8ecf2] text-balance"
            style={{ fontSize: 'clamp(2rem, 4.2vw, 3.6rem)', lineHeight: 1.05 }}
          >
            {t('skills.heading')}
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-[#939bab]">
            {t('skills.subtitle')}
          </p>
        </div>

        {/* Interactive Constellation + Summary Metrics */}
        <div className="mt-10 grid gap-6 rounded-2xl border border-white/10 bg-[#0d0f14] p-5 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <canvas
              ref={constellationCanvasRef}
              aria-hidden="true"
              className="h-44 w-full rounded-xl bg-[#07080b]/80"
            />
          </div>
          <div className="flex flex-col justify-between gap-4 lg:col-span-4 lg:pl-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-[#939bab]">{t('skills.totalLabel')}</p>
                <p className="font-mono-tabular mt-1 text-3xl font-semibold text-[#e8ecf2]">
                  {TOTAL_SKILL_COUNT}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#939bab]">{t('skills.matchingLabel')}</p>
                <p className="font-mono-tabular mt-1 text-3xl font-semibold text-[#60a5fa]">
                  {matchingCount}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={expandAll}
                className="rounded-lg border border-white/12 bg-[#07080b] px-3.5 py-2 text-xs font-medium text-[#e8ecf2] transition-colors hover:border-[#60a5fa]/50 whitespace-nowrap shrink-0"
              >
                {t('skills.expandAll')}
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="rounded-lg border border-white/12 bg-[#07080b] px-3.5 py-2 text-xs font-medium text-[#939bab] transition-colors hover:border-white/30 hover:text-white whitespace-nowrap shrink-0"
              >
                {t('skills.collapseAll')}
              </button>
            </div>
          </div>
        </div>

        {/* Search Input & Category Filter Navigation */}
        <div className="mt-8 flex flex-col gap-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#939bab]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('skills.searchPlaceholder')}
              aria-label={t('skills.searchPlaceholder')}
              data-testid="skills-search-input"
              className="w-full rounded-xl border border-white/12 bg-[#0d0f14] py-3.5 pl-11 pr-11 text-sm text-[#e8ecf2] placeholder-[#939bab] transition-colors focus:border-[#60a5fa] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t('skills.clearSearch')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-[#939bab] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label={t('skills.allCategories')}
            className="flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === 'all'
                  ? 'bg-[#e8ecf2] text-[#07080b]'
                  : 'border border-white/10 bg-[#0d0f14] text-[#939bab] hover:text-white'
              }`}
            >
              {t('skills.allCategories')} ({SKILL_CATEGORIES.length})
            </button>

            {SKILL_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#60a5fa] text-[#07080b]'
                      : 'border border-white/10 bg-[#0d0f14] text-[#939bab] hover:border-white/25 hover:text-white'
                  }`}
                >
                  <span className="font-mono-tabular mr-1.5 opacity-70">{cat.index}</span>
                  {t(cat.titleKey)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Expandable Technology Groups */}
        <div className="mt-10 space-y-4">
          {filteredCategories.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#0d0f14] px-6 py-12 text-center">
              <p className="text-sm text-[#939bab]">{t('skills.emptySearch')}</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="mt-4 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-[#e8ecf2] hover:border-[#60a5fa]"
              >
                {t('skills.clearSearch')}
              </button>
            </div>
          ) : (
            filteredCategories.map((cat) => {
              const isExpanded = isFiltered
                ? expandedIds[cat.id] !== false
                : Boolean(expandedIds[cat.id]);
              return (
                <div
                  key={cat.id}
                  data-testid={`skill-category-${cat.id}`}
                  className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d0f14]/90"
                >
                  <button
                    type="button"
                    onClick={() => toggleCategory(cat.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.02] sm:px-6"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono-tabular text-xs text-[#60a5fa]">
                        {cat.index}
                      </span>
                      <span className="text-base font-medium text-[#e8ecf2] sm:text-lg">
                        {t(cat.titleKey)}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono-tabular text-xs text-[#939bab]">
                        {cat.items.length}
                      </span>
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4 text-[#60a5fa]" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-[#939bab]" />
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="border-t border-white/[0.06] px-5 py-5 sm:px-6">
                      <div className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                        {cat.items.map((skill) => (
                          <div
                            key={skill.name}
                            className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-[#07080b]/80 px-3.5 py-2.5 text-xs transition-colors duration-150 hover:border-[#60a5fa]/40"
                          >
                            <span className="truncate font-medium text-[#e8ecf2]">
                              {skill.name}
                            </span>
                            <span className="shrink-0 text-[11px] text-[#939bab]">
                              {t(`skills.prof.${skill.proficiency}`)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
