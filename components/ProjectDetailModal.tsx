'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '@/config/projects';
import { useI18n } from './I18nProvider';
import ProjectPreviewVisual from './ProjectPreviewVisual';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const { t } = useI18n();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/14 bg-[#0d0f14] text-[#e8ecf2] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-3 text-xs text-[#939bab]">
                <span className="font-mono-tabular text-[#60a5fa]">{project.index}</span>
                <span aria-hidden="true">·</span>
                <span>{t(project.categoryKey)}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">{project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t('projects.closeModal')}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-[#939bab] transition-colors hover:border-white/30 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ProjectPreviewVisual project={project} className="h-56 w-full sm:h-72" />

            <div className="p-6 sm:p-8">
              <h3 id="project-modal-title" className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {project.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
                {t(project.descriptionKey)}
              </p>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <p className="text-xs font-medium uppercase tracking-wider text-[#60a5fa]">
                  {t('projects.contributionHeading')}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#939bab]">
                  {t(project.contributionKey)}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                <span className="text-xs text-[#939bab]">{t('projects.editableNote')}</span>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} — ${t('projects.openExternalAria')}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#e8ecf2] px-5 py-2.5 text-sm font-semibold text-[#07080b] transition-colors duration-200 hover:bg-white whitespace-nowrap shrink-0"
                >
                  <span>{t('projects.liveDemo')}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
