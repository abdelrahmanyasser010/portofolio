'use client';

import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import type { Project } from '@/data/projects';
import { UI_TEXT } from '@/data/ar';
import { useLanguage } from '@/context/LanguageContext';
import { getContrastTextColor } from '@/lib/color';

interface ProjectDockProps {
  projects: Project[];
  activeId: string;
  onSelect: (projectId: string) => void;
}

function DockItem({
  project,
  isActive,
  onSelect,
  mouseX,
  compact,
}: {
  project: Project;
  isActive: boolean;
  onSelect: () => void;
  mouseX: MotionValue<number>;
  compact?: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const baseSize = compact ? 38 : 44;
  const maxSize = compact ? 48 : 54;
  const sizeSync = useTransform(distance, [-95, 0, 95], [baseSize, maxSize, baseSize]);
  const size = useSpring(sizeSync, { mass: 0.12, stiffness: 180, damping: 14 });

  const badgeLabel =
    project.platforms.includes('mobile') && project.platforms.includes('desktop')
      ? 'APP·POS'
      : project.platforms.includes('mobile') && project.platforms.includes('web')
      ? 'APP·WEB'
      : project.type === 'desktop'
      ? 'POS'
      : project.type === 'web'
      ? 'WEB'
      : 'APP';

  const badgeTextColor = getContrastTextColor(project.brandColor);
  const rawLabel = project.shortName ?? project.name;
  const dockLabel =
    project.id === 'diafa'
      ? rawLabel.replace(/\s+(Al-Arab|العرب)$/, '')
      : rawLabel;

  return (
    <button
      ref={ref}
      type="button"
      onClick={onSelect}
      aria-label={`Switch stage to ${project.name} (${badgeLabel})`}
      aria-pressed={isActive}
      className={`group relative flex shrink-0 flex-col items-center justify-end gap-1.5 rounded-xl px-0.5 pb-0.5 pt-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
        compact ? 'w-[54px] lg:w-[58px]' : 'w-[62px] lg:w-[66px]'
      }`}
    >
      {/* Clean floating tooltip below dock edge with full name + platform badge */}
      <span className="pointer-events-none absolute left-1/2 top-full z-30 mt-2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/15 bg-[#080B10]/95 px-2.5 py-1 text-[11px] font-semibold text-white shadow-xl backdrop-blur-md group-hover:flex group-hover:items-center group-hover:gap-1.5 group-focus-visible:flex group-focus-visible:items-center group-focus-visible:gap-1.5">
        <span dir="auto">{project.name}</span>
        <span
          dir="ltr"
          className="rounded px-1 py-0.5 font-mono text-[8.5px] font-bold uppercase"
          style={{
            backgroundColor: project.brandColor,
            color: badgeTextColor,
          }}
        >
          {badgeLabel}
        </span>
      </span>

      {/* Animated Icon Tile (magnifies smoothly without shifting the label baseline) */}
      <motion.span
        style={{ width: size, height: size }}
        className={`relative flex shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${
          isActive
            ? 'border-white/50 bg-[#182030] shadow-lg'
            : 'border-white/12 bg-[#101622]/90 group-hover:border-white/30'
        }`}
      >
        {/* Active colored ring halo */}
        {isActive && (
          <span
            className="pointer-events-none absolute -inset-[1px] rounded-xl opacity-80"
            style={{
              boxShadow: `0 0 0 1.5px ${project.brandColor}, 0 6px 20px ${project.brandColor}44`,
            }}
            aria-hidden="true"
          />
        )}

        {/* Real App Icon inside rounded-xl tile */}
        {project.iconImage ? (
          <span className="relative h-full w-full overflow-hidden rounded-[11px]">
            <img
              src={project.iconImage}
              alt={project.name}
              className="h-full w-full object-cover"
              draggable={false}
            />
          </span>
        ) : (
          <span
            dir="ltr"
            className="flex h-full w-full items-center justify-center rounded-[11px] font-display text-xs font-extrabold tracking-tight"
            style={{
              background: `linear-gradient(135deg, ${project.brandColor}33, ${project.brandColor}12)`,
              color: project.brandColor,
            }}
          >
            {project.monogram}
          </span>
        )}
      </motion.span>

      {/* Visible Short Label Beneath Icon */}
      <span
        dir="auto"
        className={`w-full truncate text-center leading-tight transition-colors duration-200 ${
          compact ? 'text-[9.5px]' : 'text-[10.5px]'
        } ${
          isActive
            ? 'font-bold text-white'
            : 'font-medium text-slate-400 group-hover:text-slate-100'
        }`}
      >
        {dockLabel}
      </span>

      {/* Active Pill Indicator */}
      <span className="flex h-1 w-full items-center justify-center" aria-hidden="true">
        {isActive && (
          <motion.span
            layoutId="dock-active-dot"
            className="h-1 w-4 rounded-full"
            style={{
              backgroundColor: project.brandColor,
              boxShadow: `0 0 10px ${project.brandColor}`,
            }}
          />
        )}
      </span>
    </button>
  );
}

const DOCK_PRIMARY_ORDER = [
  'tog',
  'roadik',
  'medskai',
  'myfanni',
  'gear-rider',
  'gear-captain',
  'hogga',
];

export function ProjectDock({
  projects,
  activeId,
  onSelect,
}: ProjectDockProps) {
  const { lang, isRtl } = useLanguage();
  const t = UI_TEXT[lang];
  const mouseX = useMotionValue(Infinity);
  const [expanded, setExpanded] = useState(false);

  const primaryProjects = projects
    .filter((p) => p.featured)
    .sort((a, b) => {
      const ia = DOCK_PRIMARY_ORDER.indexOf(a.id);
      const ib = DOCK_PRIMARY_ORDER.indexOf(b.id);
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });
  const extraProjects = projects.filter((p) => !p.featured);
  const isExtraActive = extraProjects.some((p) => p.id === activeId);
  const showExtras = expanded || isExtraActive;
  const activeProject = projects.find((p) => p.id === activeId) ?? projects[0];
  const CollapseIcon = isRtl ? ChevronRight : ChevronLeft;

  return (
    <div className="mt-4 hidden max-w-full justify-center px-2 pb-4 md:flex">
      <motion.div
        layout
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="flex min-h-[82px] max-w-full flex-wrap items-end justify-center gap-1 rounded-2xl border bg-[#0B1018]/90 px-2.5 pb-2 pt-2.5 backdrop-blur-xl transition-all duration-700 lg:flex-nowrap lg:gap-1.5 lg:px-3"
        style={{
          borderColor: `${activeProject.brandColor}55`,
          boxShadow: `0 18px 48px rgba(0,0,0,0.68), 0 0 28px ${activeProject.brandColor}1f`,
        }}
        role="toolbar"
        aria-label="Project Switcher Dock"
      >
        {primaryProjects.map((project) => (
          <DockItem
            key={project.id}
            project={project}
            isActive={project.id === activeId}
            onSelect={() => onSelect(project.id)}
            mouseX={mouseX}
            compact={showExtras}
          />
        ))}

        {/* Divider */}
        <span
          className="mx-0.5 mb-[30px] hidden h-9 w-px shrink-0 bg-white/12 lg:block"
          aria-hidden="true"
        />

        {/* Expandable +6 More group */}
        <AnimatePresence initial={false}>
          {showExtras && (
            <motion.div
              key="dock-extras"
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="flex flex-wrap items-end justify-center gap-1 overflow-visible lg:flex-nowrap lg:gap-1.5"
            >
              {extraProjects.map((project) => (
                <DockItem
                  key={project.id}
                  project={project}
                  isActive={project.id === activeId}
                  onSelect={() => onSelect(project.id)}
                  mouseX={mouseX}
                  compact={true}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={showExtras}
          aria-label={
            showExtras
              ? t.stage.less
              : `+${extraProjects.length} ${t.stage.more}`
          }
          className={`group relative mb-[30px] flex shrink-0 items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/[0.06] px-2.5 font-mono text-[10.5px] font-semibold text-slate-200 transition-all hover:border-white/30 hover:bg-white/[0.12] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
            showExtras ? 'h-[38px]' : 'h-[44px]'
          }`}
        >
          {showExtras ? (
            <>
              <CollapseIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t.stage.less}</span>
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
              <span>
                {extraProjects.length} {t.stage.more}
              </span>
            </>
          )}
        </button>
      </motion.div>
    </div>
  );
}
