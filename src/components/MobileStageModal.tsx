'use client';

import React, { useEffect, useState } from 'react';
import { Drawer } from 'vaul';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  Database,
  Eye,
  Globe,
  Maximize2,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import type { Hotspot, Project } from '@/data/projects';
import { StoreBadgeLink } from './StoreBadgeLink';

interface MobileInlineCardProps {
  project: Project;
  onOpenFullscreen: () => void;
  onSelectProject: (id: string) => void;
  projects: Project[];
}

export function MobileInlinePreview({
  project,
  onOpenFullscreen,
  onSelectProject,
  projects,
}: MobileInlineCardProps) {
  const firstScreen = project.screens[0];

  return (
    <div className="w-full min-w-0 md:hidden">
      {/* Compact Stories-style switcher (frameless, no phone inside phone) */}
      <div className="no-scrollbar mb-3 flex items-center gap-2.5 overflow-x-auto pb-1">
        {projects.map((item) => {
          const active = item.id === project.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectProject(item.id)}
              className="flex shrink-0 flex-col items-center gap-1 focus:outline-none"
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl border-2 p-0.5 transition-all ${
                  active ? 'scale-105 bg-white/10' : 'border-white/10 bg-[#0F141D]'
                }`}
                style={active ? { borderColor: item.brandColor } : undefined}
              >
                {item.iconImage ? (
                  <img
                    src={item.iconImage}
                    alt={item.name}
                    className="h-full w-full rounded-[11px] object-cover"
                  />
                ) : (
                  <span
                    className="flex h-full w-full items-center justify-center rounded-[11px] font-display text-xs font-extrabold"
                    style={{
                      backgroundColor: `${item.brandColor}22`,
                      color: item.brandColor,
                    }}
                  >
                    {item.monogram}
                  </span>
                )}
              </span>
              <span
                dir="auto"
                className={`max-w-[60px] truncate text-[10px] font-medium ${
                  active ? 'text-white' : 'text-slate-400'
                }`}
              >
                {item.shortName ?? item.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Frameless native card launching 100dvh immersive mode */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0F141D]/90 p-3 shadow-2xl">
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-25 blur-3xl transition-colors duration-700"
          style={{ backgroundColor: project.brandColor }}
          aria-hidden="true"
        />
        <div
          className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl"
          style={{
            backgroundColor: firstScreen.viewportBg ?? '#070A10',
          }}
        >
          <img
            src={firstScreen.src}
            alt={firstScreen.alt}
            className={`h-full w-full ${
              project.type === 'mobile'
                ? 'object-contain p-2'
                : 'object-contain p-1'
            }`}
          />
          <button
            type="button"
            onClick={onOpenFullscreen}
            className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/80 via-black/10 to-transparent p-4"
            aria-label={`Launch ${project.name} in full-screen interactive mode`}
          >
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-[#080B10] shadow-xl"
              style={{ backgroundColor: project.brandColor }}
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Interactive Full-Screen Mode</span>
            </span>
          </button>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2 px-1">
          <div className="min-w-0">
            <h3 className="truncate font-display text-base font-bold text-white">
              {project.name}
            </h3>
            <p className="truncate text-xs text-slate-400">{project.tagline}</p>
          </div>
          <span
            className="shrink-0 rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider"
            style={{ color: project.brandColor }}
          >
            {project.type === 'desktop'
              ? 'POS'
              : project.type === 'web'
              ? 'Web'
              : 'App'}
          </span>
        </div>
      </div>
    </div>
  );
}

interface MobileStageModalProps {
  open: boolean;
  onClose: () => void;
  projects: Project[];
  project: Project;
  onSelectProject: (id: string) => void;
  activeViewId?: string;
  onSelectView?: (viewId: string) => void;
  screenIndex: number;
  onScreenChange: (index: number) => void;
  xRay: boolean;
  onToggleXRay: () => void;
  activeHotspot: Hotspot | null;
  onSelectHotspot: (hotspot: Hotspot | null) => void;
}

const SNAP_POINTS: (string | number)[] = [0.28, 0.72];

export function MobileStageModal({
  open,
  onClose,
  projects,
  project,
  onSelectProject,
  activeViewId,
  onSelectView,
  screenIndex,
  onScreenChange,
  xRay,
  onToggleXRay,
  activeHotspot,
  onSelectHotspot,
}: MobileStageModalProps) {
  const [snap, setSnap] = useState<string | number | null>(SNAP_POINTS[0]);
  const stageViews = project.stageViews ?? [];
  const hasStageViews = stageViews.length > 1 && Boolean(onSelectView);
  const activeView = hasStageViews
    ? stageViews.find((v) => v.id === activeViewId) ?? stageViews[0]
    : undefined;
  const activeDisplayName = activeView?.name ?? project.name;
  const activeLinks = activeView?.links ?? project.links;
  const screens = activeView ? activeView.screens : project.screens;
  const safeIndex = Math.min(screenIndex, Math.max(0, screens.length - 1));
  const currentScreen = screens[safeIndex];
  const canSwipe = screens.length > 1;
  const isExpanded = snap === SNAP_POINTS[1];

  // Lock body scroll while full-screen mobile app mode is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  // Reset snap when closing or reopening
  useEffect(() => {
    if (open) {
      setSnap(SNAP_POINTS[0]);
    }
  }, [open]);

  const goPrev = () => {
    if (!canSwipe) return;
    onSelectHotspot(null);
    onScreenChange((safeIndex - 1 + screens.length) % screens.length);
  };

  const goNext = () => {
    if (!canSwipe) return;
    onSelectHotspot(null);
    onScreenChange((safeIndex + 1) % screens.length);
  };

  const handleDragEnd = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (!canSwipe) return;
    if (info.offset.x < -45 || info.velocity.x < -280) {
      goNext();
    } else if (info.offset.x > 45 || info.velocity.x > 280) {
      goPrev();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col overflow-hidden bg-[#06090F] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} Interactive Viewer`}
        >
          {/* Ambient glow behind screenshot */}
          <div
            className="pointer-events-none fixed inset-0 -z-0 opacity-30 transition-colors duration-700"
            style={{
              background: `radial-gradient(circle at 50% 35%, ${project.brandColor}55, transparent 62%)`,
            }}
            aria-hidden="true"
          />

          {/* Top Stories-Style App Switcher + Controls */}
          <div className="relative z-20 shrink-0 border-b border-white/10 bg-[#080B10]/85 px-3 pb-2.5 pt-3 backdrop-blur-xl">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={onToggleXRay}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                  xRay
                    ? 'border-transparent text-[#080B10]'
                    : 'border-white/15 bg-white/[0.06] text-slate-100'
                }`}
                style={xRay ? { backgroundColor: project.brandColor } : undefined}
              >
                {xRay ? (
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{xRay ? 'Dev X-Ray ON' : 'Dev X-Ray'}</span>
              </button>

              {canSwipe && (
                <div className="flex flex-1 items-center gap-1 px-2">
                  {screens.map((scr, idx) => (
                    <button
                      key={scr.id}
                      type="button"
                      onClick={() => {
                        onSelectHotspot(null);
                        onScreenChange(idx);
                      }}
                      aria-label={`Screen ${idx + 1}`}
                      className="h-1 flex-1 rounded-full bg-white/20"
                    >
                      <span
                        className="block h-full rounded-full transition-all"
                        style={{
                          width: idx <= safeIndex ? '100%' : '0%',
                          backgroundColor: project.brandColor,
                        }}
                      />
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close full-screen mode"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Horizontal App Avatar Strip */}
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
              {projects.map((item) => {
                const active = item.id === project.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectHotspot(null);
                      onSelectProject(item.id);
                    }}
                    className="flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-1 text-[11px] font-medium transition-all"
                    style={
                      active
                        ? {
                            borderColor: item.brandColor,
                            backgroundColor: `${item.brandColor}22`,
                            color: '#ffffff',
                          }
                        : {
                            borderColor: 'rgba(255,255,255,0.1)',
                            backgroundColor: 'rgba(255,255,255,0.03)',
                            color: '#94a3b8',
                          }
                    }
                  >
                    <span
                      className="flex h-5 w-5 items-center justify-center rounded-full font-display text-[8px] font-bold"
                      style={{
                        backgroundColor: `${item.brandColor}33`,
                        color: item.brandColor,
                      }}
                    >
                      {item.monogram}
                    </span>
                    <span dir="auto" className="whitespace-nowrap">
                      {item.shortName ?? item.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Stage Edition Switcher (e.g. Cloud Mobile | Offline SQLite | Windows POS) */}
            {hasStageViews && (
              <div
                className="no-scrollbar mt-2 flex items-center gap-1.5 overflow-x-auto"
                role="tablist"
                aria-label="Product Edition Switch"
              >
                {stageViews.map((view) => {
                  const isSelected = activeView?.id === view.id;
                  const ViewIcon =
                    view.iconKind === 'offline'
                      ? Database
                      : view.iconKind === 'desktop'
                      ? Monitor
                      : view.iconKind === 'web'
                      ? Globe
                      : Smartphone;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => {
                        onSelectHotspot(null);
                        onSelectView?.(view.id);
                      }}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold transition-all ${
                        isSelected
                          ? 'border-transparent text-[#080B10]'
                          : 'border-white/15 bg-white/[0.04] text-slate-300'
                      }`}
                      style={
                        isSelected
                          ? { backgroundColor: project.brandColor }
                          : undefined
                      }
                    >
                      <ViewIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span className="whitespace-nowrap">{view.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Main Full-Bleed Swipeable Canvas (leaving room at bottom for 28% Vaul sheet) */}
          <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center pb-[29dvh] pt-3">
            {canSwipe && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous screen"
                className="absolute left-2 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-sm"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            <motion.div
              drag={canSwipe ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={handleDragEnd}
              className="flex h-full w-full items-center justify-center px-4"
            >
              <div
                className="relative max-h-full max-w-full"
                style={{
                  aspectRatio: `${currentScreen.naturalWidth} / ${currentScreen.naturalHeight}`,
                  width:
                    currentScreen.naturalWidth / currentScreen.naturalHeight > 1
                      ? '100%'
                      : 'auto',
                  height:
                    currentScreen.naturalWidth / currentScreen.naturalHeight <= 1
                      ? '100%'
                      : 'auto',
                }}
              >
                <img
                  src={currentScreen.src}
                  alt={currentScreen.alt}
                  draggable={false}
                  className="h-full w-full rounded-xl object-contain"
                />

                {xRay && (
                  <div className="xray-grid xray-scanline absolute inset-0 rounded-xl bg-[#060B14]/50">
                    {currentScreen.hotspots.map((spot, idx) => {
                      const isSelected = activeHotspot?.id === spot.id;
                      return (
                        <button
                          key={spot.id}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectHotspot(isSelected ? null : spot);
                            if (!isSelected) setSnap(SNAP_POINTS[1]);
                          }}
                          style={{
                            left: `${spot.x}%`,
                            top: `${spot.y}%`,
                          }}
                          aria-label={`Inspect ${spot.label}`}
                          className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                        >
                          <span
                            className="absolute inset-0 -m-1 animate-ping rounded-full opacity-40"
                            style={{ backgroundColor: project.brandColor }}
                          />
                          <span
                            className={`relative flex h-7 w-7 items-center justify-center rounded-full border-2 font-mono text-[10px] font-bold ${
                              isSelected
                                ? 'scale-125 border-white text-[#080B10]'
                                : 'border-white bg-black/90 text-white'
                            }`}
                            style={
                              isSelected
                                ? { backgroundColor: project.brandColor }
                                : undefined
                            }
                          >
                            {idx + 1}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>

            {canSwipe && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next screen"
                className="absolute right-2 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-sm"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Vaul Draggable Bottom Sheet (28% <-> 72%) */}
          <Drawer.Root
            open={open}
            dismissible={false}
            modal={false}
            shouldScaleBackground={false}
            snapPoints={SNAP_POINTS}
            activeSnapPoint={snap}
            setActiveSnapPoint={setSnap}
          >
            <Drawer.Portal>
              <Drawer.Content
                className="fixed inset-x-0 bottom-0 z-[60] flex max-h-[85dvh] flex-col rounded-t-3xl border-t border-white/15 bg-[#0C111B]/95 px-4 pb-5 pt-2.5 text-slate-100 shadow-[0_-20px_60px_rgba(0,0,0,0.75)] backdrop-blur-2xl outline-none md:hidden"
                aria-label={`${activeDisplayName} technical details`}
              >
                <div className="mx-auto mb-2 h-1.5 w-12 shrink-0 rounded-full bg-white/25" />

                <div className="min-h-0 flex-1 overflow-y-auto pb-8 [scrollbar-width:thin]">
                  {/* Peek state (28%) */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Drawer.Title
                        dir="auto"
                        className="font-display text-base font-extrabold leading-tight text-white"
                      >
                        {activeDisplayName}
                      </Drawer.Title>
                      <Drawer.Description
                        dir="auto"
                        className="mt-0.5 line-clamp-2 text-[11.5px] leading-snug text-slate-300"
                      >
                        {activeHotspot
                          ? `X-Ray: ${activeHotspot.label}`
                          : currentScreen.caption}
                      </Drawer.Description>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        (e.currentTarget as HTMLButtonElement).blur();
                        setSnap(isExpanded ? SNAP_POINTS[0] : SNAP_POINTS[1]);
                      }}
                      className="shrink-0 rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-slate-200"
                    >
                      {isExpanded ? 'Compact' : 'Expand'}
                    </button>
                  </div>

                  {/* Top 3 Tech Chips */}
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    {project.tech.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                    {!isExpanded && (
                      <span className="ml-auto self-center font-mono text-[9px] text-slate-400">
                        Drag up for tech details
                      </span>
                    )}
                  </div>

                  {/* Expanded Details (72%) */}
                  <div className="mt-4 space-y-4 border-t border-white/10 pt-3.5">
                    {project.distributionBadge && (
                      <div className="rounded-xl border border-indigo-400/30 bg-indigo-500/15 px-3 py-2 text-xs font-medium text-indigo-200">
                        {project.distributionBadge}
                      </div>
                    )}

                    {activeHotspot && (
                      <div
                        className="rounded-2xl border p-3"
                        style={{
                          borderColor: `${project.brandColor}55`,
                          backgroundColor: `${project.brandColor}12`,
                        }}
                      >
                        <p
                          className="font-mono text-[10px] font-semibold uppercase tracking-wider"
                          style={{ color: project.brandColor }}
                        >
                          Selected X-Ray Node · {activeHotspot.shortTag}
                        </p>
                        <p className="mt-1 text-sm font-bold text-white">
                          {activeHotspot.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-200">
                          {activeHotspot.detail}
                        </p>
                      </div>
                    )}

                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Role
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        {project.role}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5"
                        >
                          <p
                            className="text-xs font-bold leading-tight"
                            style={{ color: project.brandColor }}
                          >
                            {metric.value}
                          </p>
                          <p className="mt-1 text-[10px] text-slate-400">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    <p className="text-xs leading-relaxed text-slate-300">
                      {project.summary}
                    </p>

                    <ul className="space-y-2">
                      {project.architectureNotes.map((note) => (
                        <li
                          key={note}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: project.brandColor }}
                          />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>

                    <div>
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Tech Stack
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[10px] text-slate-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {activeLinks.map((link) => (
                        <StoreBadgeLink
                          key={link.url}
                          link={link}
                          compact
                          accentColor={project.brandColor}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </Drawer.Content>
            </Drawer.Portal>
          </Drawer.Root>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
