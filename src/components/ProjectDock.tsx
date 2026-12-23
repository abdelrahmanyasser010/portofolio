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
import { ChevronLeft, Globe, Monitor, Plus, Smartphone } from 'lucide-react';
import type { Project } from '@/data/projects';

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

  const baseSize = compact ? 36 : 40;
  const maxSize = compact ? 48 : 52;
  const sizeSync = useTransform(distance, [-95, 0, 95], [baseSize, maxSize, baseSize]);
  const size = useSpring(sizeSync, { mass: 0.12, stiffness: 180, damping: 14 });

  const TypeIcon =
    project.type === 'desktop'
      ? Monitor
      : project.type === 'web'
      ? Globe
      : Smartphone;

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

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onSelect}
      style={{ width: size, height: size }}
      aria-label={`Switch stage to ${project.name} (${badgeLabel})`}
      aria-pressed={isActive}
      className={`group relative flex shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
        isActive
          ? 'border-white/50 bg-[#182030] shadow-lg'
          : 'border-white/12 bg-[#101622]/90 hover:border-white/30'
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

      {/* Tooltip above dock icon */}
      <span className="pointer-events-none absolute -top-11 left-1/2 z-30 hidden -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/15 bg-[#080B10]/95 px-2.5 py-1 text-[11px] font-semibold text-white shadow-xl backdrop-blur-md group-hover:flex group-hover:items-center group-hover:gap-1.5">
        <span dir="auto">{project.name}</span>
        <span
          className="rounded px-1 py-0.5 font-mono text-[8px] font-bold uppercase text-[#080B10]"
          style={{ backgroundColor: project.brandColor }}
        >
          {badgeLabel}
        </span>
      </span>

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
          className="flex h-full w-full items-center justify-center rounded-[11px] font-display text-xs font-extrabold tracking-tight"
          style={{
            background: `linear-gradient(135deg, ${project.brandColor}33, ${project.brandColor}12)`,
            color: project.brandColor,
          }}
        >
          {project.monogram}
        </span>
      )}

      {/* Corner device-type micro icon */}
      <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-white/20 bg-[#0B0F17] text-slate-200 shadow">
        <TypeIcon className="h-2 w-2" aria-hidden="true" />
      </span>

      {/* Active Dot Indicator */}
      {isActive && (
        <motion.span
          layoutId="dock-active-dot"
          className="absolute -bottom-2 h-1.5 w-1.5 rounded-full"
          style={{
            backgroundColor: project.brandColor,
            boxShadow: `0 0 10px ${project.brandColor}`,
          }}
        />
      )}
    </motion.button>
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

  return (
    <div className="mt-2 hidden max-w-full justify-center px-2 md:flex">
      <motion.div
        layout
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="flex h-[58px] max-w-full flex-nowrap items-end gap-1.5 rounded-2xl border bg-[#0B1018]/90 px-2.5 pb-2 pt-1.5 backdrop-blur-xl transition-all duration-700 lg:gap-2 lg:px-3"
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
          className="mx-0.5 mb-1.5 h-7 w-px shrink-0 bg-white/12"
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
              className="flex items-end gap-1.5 overflow-visible lg:gap-1.5"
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
              ? 'Collapse extra projects'
              : `Show ${extraProjects.length} more shipped products`
          }
          className="group relative flex h-[38px] shrink-0 items-center gap-1 rounded-xl border border-white/15 bg-white/[0.06] px-2.5 font-mono text-[10px] font-semibold text-slate-200 transition-all hover:border-white/30 hover:bg-white/[0.12] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {showExtras ? (
            <>
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Less</span>
            </>
          ) : (
            <>
              <Plus className="h-3 w-3 text-slate-300" aria-hidden="true" />
              <span>{extraProjects.length} More</span>
            </>
          )}
        </button>
      </motion.div>
    </div>
  );
}