'use client';

import React, { useState } from 'react';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import type { Project, ProjectType } from '@/data/projects';
import { PHONE_TEXT } from '@/data/phoneStrings';
import { useLanguage } from '@/context/LanguageContext';

interface PhoneAppsScreenProps {
  projects: Project[];
  onOpenProject: (projectId: string) => void;
}

type FilterId = 'all' | ProjectType;

export function PhoneAppsScreen({
  projects,
  onOpenProject,
}: PhoneAppsScreenProps) {
  const { lang, isRtl } = useLanguage();
  const t = PHONE_TEXT[lang];
  const [filter, setFilter] = useState<FilterId>('all');
  const OpenArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  const filters: { id: FilterId; label: string }[] = [
    { id: 'all', label: t.apps.all },
    { id: 'mobile', label: t.apps.mobile },
    { id: 'desktop', label: t.apps.desktop },
    { id: 'web', label: t.apps.web },
  ];

  const list =
    filter === 'all'
      ? projects
      : projects.filter((p) => p.platforms.includes(filter));

  return (
    <div className="space-y-3.5 px-3.5 pb-6 pt-3">
      <div>
        <h1 className="font-display text-lg font-extrabold text-white">
          {t.apps.title}
        </h1>
        <p className="mt-0.5 text-xs text-slate-300">{t.apps.subtitle}</p>
      </div>

      {/* Clean Filter Pills */}
      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
        {filters.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`min-h-[40px] shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                active
                  ? 'border-amber-400 bg-amber-500 text-[#080B10]'
                  : 'border-white/12 bg-white/[0.04] text-slate-200 hover:border-white/25'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* App Rows */}
      <div className="space-y-2.5">
        {list.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => onOpenProject(project.id)}
            className="group flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-[#0F141D]/90 p-3 text-start transition-all hover:border-amber-400/40 hover:bg-[#131A26] active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            {project.iconImage ? (
              <img
                src={project.iconImage}
                alt={`${project.name} app icon`}
                className="h-12 w-12 shrink-0 rounded-xl border border-white/12 object-cover"
                draggable={false}
              />
            ) : (
              <span
                dir="ltr"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-500/15 font-display text-xs font-extrabold text-amber-400"
              >
                {project.monogram}
              </span>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h2 dir="auto" className="truncate font-display text-sm font-bold text-white">
                  {project.name}
                </h2>
              </div>
              <p dir="auto" className="mt-0.5 line-clamp-1 text-xs text-slate-300">
                {project.tagline}
              </p>
              <p className="mt-1 truncate font-mono text-[10px] font-semibold text-amber-400">
                {project.metrics[0]?.value ?? project.category}
              </p>
            </div>

            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-colors group-hover:border-amber-400/40 group-hover:text-amber-300">
              <OpenArrow className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
