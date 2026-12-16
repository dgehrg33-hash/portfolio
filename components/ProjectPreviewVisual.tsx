'use client';

import React from 'react';
import type { ProjectItem } from '@/config/projects';

interface ProjectPreviewVisualProps {
  project: ProjectItem;
  className?: string;
}

/**
 * Generates an original, bespoke architectural SVG artwork tailored to each project's motif.
 * Guarantees crisp high-DPI visuals with zero external broken images.
 */
export default function ProjectPreviewVisual({
  project,
  className = '',
}: ProjectPreviewVisualProps) {
  const accent = project.accentColor;

  return (
    <div
      className={`relative overflow-hidden bg-[#0b0d13] ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 75% 25%, ${accent}22 0%, transparent 55%), radial-gradient(circle at 20% 80%, #1e293b33 0%, transparent 60%)`,
      }}
    >
      <svg
        viewBox="0 0 480 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`grad-${project.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.6" />
            <stop offset="100%" stopColor="#e8ecf2" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* Subtle architectural coordinate grid */}
        <g stroke="#e8ecf2" strokeOpacity="0.05" strokeWidth="1">
          <line x1="60" y1="0" x2="60" y2="300" />
          <line x1="160" y1="0" x2="160" y2="300" />
          <line x1="260" y1="0" x2="260" y2="300" />
          <line x1="360" y1="0" x2="360" y2="300" />
          <line x1="0" y1="75" x2="480" y2="75" />
          <line x1="0" y1="150" x2="480" y2="150" />
          <line x1="0" y1="225" x2="480" y2="225" />
        </g>

        {project.motif === 'stadium-arch' && (
          <g>
            <ellipse cx="240" cy="155" rx="165" ry="74" stroke={accent} strokeOpacity="0.55" strokeWidth="1.5" />
            <ellipse cx="240" cy="155" rx="125" ry="52" stroke="#e8ecf2" strokeOpacity="0.35" strokeWidth="1" />
            <ellipse cx="240" cy="155" rx="82" ry="30" fill={accent} fillOpacity="0.1" stroke={accent} strokeOpacity="0.7" />
          </g>
        )}

        {project.motif === 'sonic-waveform' && (
          <g stroke={accent} strokeWidth="2" strokeLinecap="round">
            {[90, 120, 150, 180, 210, 240, 270, 300, 330, 360, 390].map((x, i) => {
              const h = 24 + ((i * 37) % 75);
              return (
                <line
                  key={x}
                  x1={x}
                  y1={150 - h}
                  x2={x}
                  y2={150 + h}
                  strokeOpacity={0.35 + (i % 3) * 0.22}
                />
              );
            })}
          </g>
        )}

        {project.motif === 'aero-sculpt' && (
          <g>
            <path
              d="M70 195 C140 110, 260 95, 410 155"
              stroke={accent}
              strokeWidth="2.2"
              strokeOpacity="0.75"
            />
            <path
              d="M95 215 C165 145, 285 130, 395 180"
              stroke="#e8ecf2"
              strokeWidth="1.2"
              strokeOpacity="0.35"
            />
            <circle cx="330" cy="140" r="46" stroke={accent} strokeOpacity="0.22" />
          </g>
        )}

        {project.motif === 'cyber-grid' && (
          <g>
            <polygon
              points="240,56 336,112 336,196 240,248 144,196 144,112"
              stroke={accent}
              strokeWidth="1.8"
              fill={accent}
              fillOpacity="0.08"
            />
            <polygon
              points="240,86 306,124 306,184 240,218 174,184 174,124"
              stroke="#e8ecf2"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
          </g>
        )}

        {!['stadium-arch', 'sonic-waveform', 'aero-sculpt', 'cyber-grid'].includes(project.motif) && (
          <g>
            <circle
              cx="240"
              cy="150"
              r="84"
              stroke={`url(#grad-${project.id})`}
              strokeWidth="1.5"
            />
            <circle cx="240" cy="150" r="46" stroke={accent} strokeOpacity="0.45" strokeDasharray="4 6" />
            <rect
              x="198"
              y="108"
              width="84"
              height="84"
              rx="14"
              transform="rotate(24 240 150)"
              stroke="#e8ecf2"
              strokeOpacity="0.3"
            />
            <circle cx="240" cy="150" r="4" fill={accent} />
          </g>
        )}
      </svg>

      {/* Clean corner index & domain watermark-free signature */}
      <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-[#939bab]">
        <span className="font-mono-tabular text-[#e8ecf2]">{project.index}</span>
        <span className="font-mono-tabular">{project.year}</span>
      </div>
    </div>
  );
}
