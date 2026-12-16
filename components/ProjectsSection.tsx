'use client';

import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ARCHIVE_PROJECTS, MAIN_PROJECTS, type ProjectItem } from '@/config/projects';
import { useI18n } from './I18nProvider';
import ProjectPreviewVisual from './ProjectPreviewVisual';
import ProjectDetailModal from './ProjectDetailModal';

export default function ProjectsSection() {
  const { t } = useI18n();
  const [hoveredProject, setHoveredProject] = useState<ProjectItem>(MAIN_PROJECTS[0]);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showArchive, setShowArchive] = useState(false);

  const renderProjectRow = (project: ProjectItem) => {
    const isHovered = hoveredProject.id === project.id;

    return (
      <div
        key={project.id}
        onMouseEnter={() => setHoveredProject(project)}
        className={`group relative flex flex-col justify-between gap-4 border-b border-white/[0.08] py-5 transition-colors duration-200 sm:flex-row sm:items-center ${
          isHovered ? 'border-[#60a5fa]/45' : ''
        }`}
      >
        <button
          type="button"
          onClick={() => setSelectedProject(project)}
          onFocus={() => setHoveredProject(project)}
          className="flex flex-1 items-baseline gap-4 text-left focus:outline-none sm:gap-6"
        >
          <span
            className={`font-mono-tabular text-xs transition-colors duration-200 ${
              isHovered ? 'text-[#60a5fa]' : 'text-[#939bab]'
            }`}
          >
            {project.index}
          </span>

          <div className="flex flex-col">
            <span
              className={`text-lg font-medium tracking-tight transition-transform duration-200 sm:text-2xl ${
                isHovered ? 'translate-x-1.5 text-white' : 'text-[#e8ecf2]'
              }`}
            >
              {project.title}
            </span>
            <span className="mt-1 text-xs text-[#939bab]">
              {t(project.categoryKey)} · {project.year}
            </span>
          </div>
        </button>

        <div className="flex items-center gap-4 pl-8 sm:pl-0">
          <button
            type="button"
            onClick={() => setSelectedProject(project)}
            className="text-xs font-medium text-[#939bab] transition-colors duration-200 hover:text-[#60a5fa] whitespace-nowrap shrink-0"
          >
            {t('projects.viewProject')}
          </button>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} — ${t('projects.openExternalAria')}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#0d0f14] px-3.5 py-2 text-xs font-medium text-[#e8ecf2] transition-colors duration-200 hover:border-[#60a5fa]/60 hover:text-white whitespace-nowrap shrink-0"
          >
            <span>{t('projects.liveDemo')}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#60a5fa]" />
          </a>
        </div>
      </div>
    );
  };

  return (
    <section
      id="work"
      data-chapter="3"
      className="relative z-10 border-t border-white/[0.08] bg-[#07080b]/90 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <span className="font-mono-tabular text-xs tracking-[0.2em] text-[#60a5fa] uppercase">
          {t('chapter.03')}
        </span>

        <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2
            className="max-w-2xl font-semibold tracking-tight text-[#e8ecf2] text-balance"
            style={{ fontSize: 'clamp(2rem, 4.2vw, 3.6rem)', lineHeight: 1.05 }}
          >
            {t('projects.heading')}
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-[#939bab]">
            {t('projects.subtitle')}
          </p>
        </div>

        {/* Sticky Live Preview + Numbered Editorial Project Index */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="border-t border-white/[0.08]">
              {MAIN_PROJECTS.map(renderProjectRow)}
            </div>

            {/* Expandable Additional Projects Collection */}
            <div className="mt-10">
              <button
                type="button"
                onClick={() => setShowArchive((prev) => !prev)}
                aria-expanded={showArchive}
                data-testid="toggle-archive-projects"
                className="inline-flex items-center gap-3 rounded-lg border border-white/14 bg-[#0d0f14] px-5 py-3 text-xs font-medium text-[#e8ecf2] transition-colors duration-200 hover:border-[#60a5fa]/60"
              >
                <span>
                  {showArchive
                    ? t('projects.archiveToggleClose')
                    : t('projects.archiveToggleOpen')}
                </span>
                <span className="font-mono-tabular text-[#60a5fa]">
                  ({ARCHIVE_PROJECTS.length})
                </span>
                {showArchive ? (
                  <ChevronUp className="h-4 w-4 text-[#939bab]" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-[#939bab]" />
                )}
              </button>

              <AnimatePresence>
                {showArchive && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-8">
                      <h3 className="text-sm font-medium text-[#e8ecf2]">
                        {t('projects.archiveTitle')}
                      </h3>
                      <p className="mt-1 text-xs text-[#939bab]">
                        {t('projects.archiveSubtitle')}
                      </p>
                      <div className="mt-4 border-t border-white/[0.08]">
                        {ARCHIVE_PROJECTS.map(renderProjectRow)}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Sticky Preview Panel */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 rounded-2xl border border-white/12 bg-[#0d0f14] p-5">
              <ProjectPreviewVisual
                project={hoveredProject}
                className="h-64 w-full rounded-xl border border-white/[0.06]"
              />

              <div className="mt-5">
                <div className="flex items-center justify-between text-xs text-[#939bab]">
                  <span className="font-mono-tabular text-[#60a5fa]">
                    {hoveredProject.index}
                  </span>
                  <span>{t(hoveredProject.categoryKey)}</span>
                </div>

                <h3 className="mt-2 text-xl font-semibold text-white">
                  {hoveredProject.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#939bab]">
                  {t(hoveredProject.descriptionKey)}
                </p>

                <div className="mt-5 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(hoveredProject)}
                    className="rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-[#e8ecf2] transition-colors hover:border-[#60a5fa]/60 hover:text-white"
                  >
                    {t('projects.viewProject')}
                  </button>
                  <a
                    href={hoveredProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#e8ecf2] px-4 py-2 text-xs font-semibold text-[#07080b] transition-colors hover:bg-white"
                  >
                    <span>{t('projects.liveDemo')}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
