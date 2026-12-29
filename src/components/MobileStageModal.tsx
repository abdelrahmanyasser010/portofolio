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
  FileText,
  Globe,
  Maximize2,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import type { Hotspot, Project } from '@/data/projects';
import { UI_TEXT } from '@/data/ar';
import { useLanguage } from '@/context/LanguageContext';
import { getContrastTextColor } from '@/lib/color';
import { StoreBadgeLink } from './StoreBadgeLink';

interface MobileInlineCardProps {
  project: Project;
  projects: Project[];
  activeViewId?: string;
  onSelectView?: (viewId: string) => void;
  screenIndex: number;
  onScreenChange: (index: number) => void;
  onSelectProject: (id: string) => void;
  onOpenFullscreen: () => void;
  onExpandDetails: () => void;
}

export function MobileInlinePreview({
  project,
  projects,
  activeViewId,
  onSelectView,
  screenIndex,
  onScreenChange,
  onSelectProject,
  onOpenFullscreen,
  onExpandDetails,
}: MobileInlineCardProps) {
  const { lang, isRtl } = useLanguage();
  const t = UI_TEXT[lang];
  const contrastText = getContrastTextColor(project.brandColor);

  const stageViews = project.stageViews ?? [];
  const hasStageViews = stageViews.length > 1 && Boolean(onSelectView);
  const activeView = hasStageViews
    ? stageViews.find((v) => v.id === activeViewId) ?? stageViews[0]
    : undefined;

  const activeType = activeView ? activeView.type : project.type;
  const activeDisplayName = activeView?.name ?? project.name;
  const screens = activeView ? activeView.screens : project.screens;
  const safeIndex = Math.min(screenIndex, Math.max(0, screens.length - 1));
  const currentScreen = screens[safeIndex];
  const canSwipe = screens.length > 1;
  const isLandscape = activeType === 'desktop' || activeType === 'web';

  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  const goPrev = () => {
    if (!canSwipe) return;
    onScreenChange((safeIndex - 1 + screens.length) % screens.length);
  };

  const goNext = () => {
    if (!canSwipe) return;
    onScreenChange((safeIndex + 1) % screens.length);
  };

  const handleDragEnd = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (!canSwipe) return;
    if (info.offset.x < -40 || info.velocity.x < -250) {
      if (isRtl) goPrev();
      else goNext();
    } else if (info.offset.x > 40 || info.velocity.x > 250) {
      if (isRtl) goNext();
      else goPrev();
    }
  };

  return (
    <div className="w-full min-w-0 md:hidden">
      {/* Compact Stories-style switcher with real app icons */}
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
                    dir="ltr"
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
                className={`max-w-[64px] truncate text-[10.5px] font-medium ${
                  active ? 'text-white' : 'text-slate-300'
                }`}
              >
                {item.shortName ?? item.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Inline Swipeable Mobile Stage Card (real phone/POS framing, zero dark cover button) */}
      <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#0F141D]/92 p-3.5 shadow-2xl">
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-25 blur-3xl transition-colors duration-700"
          style={{ backgroundColor: project.brandColor }}
          aria-hidden="true"
        />

        {/* Inline TOG / Multi-Edition Switcher (3-column segmented control fits cleanly on 360px+) */}
        {hasStageViews && (
          <div
            className="mb-3 grid grid-cols-3 gap-1 rounded-2xl border border-white/10 bg-[#080B10]/70 p-1"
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
                  onClick={() => onSelectView?.(view.id)}
                  className={`inline-flex min-h-[38px] min-w-0 items-center justify-center gap-1 rounded-xl px-1.5 py-1.5 text-[10px] font-semibold transition-all ${
                    isSelected
                      ? 'shadow'
                      : 'text-slate-300 hover:text-white'
                  }`}
                  style={
                    isSelected
                      ? { backgroundColor: project.brandColor, color: contrastText }
                      : undefined
                  }
                >
                  <ViewIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span className="truncate">{view.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Swipeable Framed Preview */}
        <div
          className="relative flex items-center justify-center rounded-2xl border border-white/10 bg-[#080B10]/85 px-2 py-4"
          style={{
            background: `radial-gradient(ellipse at 50% 45%, ${project.brandColor}24 0%, #070A10 78%)`,
          }}
        >
          {canSwipe && (
            <button
              type="button"
              onClick={goPrev}
              aria-label={t.stage.prevScreen}
              className="absolute start-2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0B1018]/85 text-white shadow-lg backdrop-blur-md active:scale-95"
            >
              <PrevIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          <motion.div
            drag={canSwipe ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            className="flex w-full items-center justify-center px-10"
          >
            {isLandscape ? (
              <div
                dir="ltr"
                className="w-full overflow-hidden rounded-xl border border-white/15 bg-[#101520] shadow-2xl"
              >
                <div className="flex h-6 items-center gap-1.5 border-b border-white/10 bg-[#171D29] px-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
                  <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
                  <span className="h-2 w-2 rounded-full bg-[#28C840]" />
                  <span className="ms-1.5 truncate font-mono text-[9px] text-slate-300">
                    {activeView?.urlDisplay ?? project.urlDisplay ?? project.name}
                  </span>
                </div>
                <div
                  className="aspect-[16/10] w-full overflow-hidden"
                  style={{
                    backgroundColor: currentScreen.viewportBg ?? '#0B1018',
                  }}
                >
                  <img
                    src={currentScreen.src}
                    alt={currentScreen.alt}
                    draggable={false}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            ) : (
              <div
                dir="ltr"
                className="relative h-[320px] rounded-[26px] bg-gradient-to-br from-[#7B8392] via-[#2B303B] to-[#58606E] p-[2px] shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
                style={{ aspectRatio: '9 / 19.2' }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[24px] bg-[#040507] p-[4px]">
                  <span
                    className="pointer-events-none absolute left-1/2 top-[9px] z-20 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#090B10] ring-1 ring-white/20"
                    aria-hidden="true"
                  />
                  <div className="h-full w-full overflow-hidden rounded-[20px] bg-[#090C12]">
                    <img
                      src={currentScreen.src}
                      alt={currentScreen.alt}
                      draggable={false}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {canSwipe && (
            <button
              type="button"
              onClick={goNext}
              aria-label={t.stage.nextScreen}
              className="absolute end-2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0B1018]/85 text-white shadow-lg backdrop-blur-md active:scale-95"
            >
              <NextIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Screen progress dots */}
        {canSwipe && (
          <div className="mt-2 flex items-center justify-center gap-1">
            {screens.map((scr, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={scr.id}
                  type="button"
                  onClick={() => onScreenChange(idx)}
                  aria-label={`${t.stage.screen} ${idx + 1}`}
                  className="flex h-7 items-center justify-center px-1.5"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all ${
                      active ? 'w-7' : 'w-2 bg-white/25'
                    }`}
                    style={active ? { backgroundColor: project.brandColor } : undefined}
                  />
                </button>
              );
            })}
          </div>
        )}

        {/* Active Project Meta */}
        <div className="mt-1 px-0.5">
          <div className="flex items-center justify-between gap-2">
            <h3 dir="auto" className="truncate font-display text-base font-bold text-white">
              {activeDisplayName}
            </h3>
            <span
              className="shrink-0 rounded-full border border-white/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold"
              style={{ color: project.brandColor }}
            >
              {safeIndex + 1}/{screens.length}
            </span>
          </div>
          <p dir="auto" className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-slate-300">
            {currentScreen.caption}
          </p>
        </div>

        {/* Clean 44px-Tall Action Buttons */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onOpenFullscreen}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold shadow-lg transition-all active:scale-[0.98]"
            style={{
              backgroundColor: project.brandColor,
              color: contrastText,
            }}
          >
            <Maximize2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{t.stage.fullScreen}</span>
          </button>

          <button
            type="button"
            onClick={onExpandDetails}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-xs font-semibold text-white transition-all active:scale-[0.98]"
          >
            <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{t.stage.details}</span>
          </button>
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

const SNAP_POINTS: (string | number)[] = [0.26, 0.74];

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
  const { lang, isRtl } = useLanguage();
  const t = UI_TEXT[lang];
  const contrastText = getContrastTextColor(project.brandColor);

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

  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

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
      if (isRtl) goPrev();
      else goNext();
    } else if (info.offset.x > 45 || info.velocity.x > 280) {
      if (isRtl) goNext();
      else goPrev();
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

          {/* Streamlined Top Bar */}
          <div className="relative z-20 shrink-0 border-b border-white/10 bg-[#080B10]/90 px-3 pb-2.5 pt-2.5 backdrop-blur-xl">
            <div className="mb-2 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={onToggleXRay}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  xRay
                    ? 'border-transparent shadow'
                    : 'border-white/15 bg-white/[0.06] text-slate-100'
                }`}
                style={
                  xRay
                    ? { backgroundColor: project.brandColor, color: contrastText }
                    : undefined
                }
              >
                {xRay ? (
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{xRay ? t.stage.devXRayOn : t.stage.devXRay}</span>
              </button>

              {canSwipe && (
                <div className="flex flex-1 items-center gap-1 px-1.5">
                  {screens.map((scr, idx) => (
                    <button
                      key={scr.id}
                      type="button"
                      onClick={() => {
                        onSelectHotspot(null);
                        onScreenChange(idx);
                      }}
                      aria-label={`${t.stage.screen} ${idx + 1}`}
                      className="flex h-8 flex-1 items-center"
                    >
                      <span className="block h-1 w-full rounded-full bg-white/20">
                        <span
                          className="block h-full rounded-full transition-all"
                          style={{
                            width: idx <= safeIndex ? '100%' : '0%',
                            backgroundColor: project.brandColor,
                          }}
                        />
                      </span>
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label={t.bento.close}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Horizontal App Strip with REAL App Icons */}
            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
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
                    className="flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full border px-2 py-1 text-[11px] font-medium transition-all"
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
                            color: '#cbd5e1',
                          }
                    }
                  >
                    {item.iconImage ? (
                      <img
                        src={item.iconImage}
                        alt=""
                        className="h-5 w-5 rounded-full object-cover"
                      />
                    ) : (
                      <span
                        dir="ltr"
                        className="flex h-5 w-5 items-center justify-center rounded-full font-display text-[8px] font-bold"
                        style={{
                          backgroundColor: `${item.brandColor}33`,
                          color: item.brandColor,
                        }}
                      >
                        {item.monogram}
                      </span>
                    )}
                    <span dir="auto" className="whitespace-nowrap">
                      {item.shortName ?? item.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Stage Edition Switcher */}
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
                      className={`inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition-all ${
                        isSelected
                          ? 'border-transparent'
                          : 'border-white/15 bg-white/[0.04] text-slate-200'
                      }`}
                      style={
                        isSelected
                          ? { backgroundColor: project.brandColor, color: contrastText }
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

          {/* Main Full-Bleed Swipeable Canvas */}
          <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center pb-[27dvh] pt-3">
            {canSwipe && (
              <button
                type="button"
                onClick={goPrev}
                aria-label={t.stage.prevScreen}
                className="absolute start-2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-sm"
              >
                <PrevIcon className="h-5 w-5" aria-hidden="true" />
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
                dir="ltr"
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
                          className="absolute z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                        >
                          <span
                            className="absolute h-7 w-7 animate-ping rounded-full opacity-40"
                            style={{ backgroundColor: project.brandColor }}
                          />
                          <span
                            className={`relative flex h-7 w-7 items-center justify-center rounded-full border-2 font-mono text-[10px] font-bold ${
                              isSelected
                                ? 'scale-125 border-white'
                                : 'border-white bg-black/90 text-white'
                            }`}
                            style={
                              isSelected
                                ? {
                                    backgroundColor: project.brandColor,
                                    color: contrastText,
                                  }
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
                aria-label={t.stage.nextScreen}
                className="absolute end-2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-sm"
              >
                <NextIcon className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Vaul Draggable Bottom Sheet (clean hidden scrollbar + 44px controls) */}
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

                <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto pb-8">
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
                        className="mt-0.5 line-clamp-2 text-xs leading-snug text-slate-300"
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
                      className="min-h-[38px] shrink-0 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-semibold text-slate-100"
                    >
                      {isExpanded ? t.stage.compact : t.stage.expand}
                    </button>
                  </div>

                  {/* Top 3 Tech Chips */}
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    {project.tech.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        dir="ltr"
                        className="rounded-lg border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono text-[10.5px] text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                    {!isExpanded && (
                      <span className="ms-auto self-center text-[10px] text-slate-400">
                        {t.stage.dragUpHint}
                      </span>
                    )}
                  </div>

                  {/* Expanded Details */}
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
                          {t.stage.selectedXrayNode} · {activeHotspot.shortTag}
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
                      <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                        {t.drawer.role}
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
                          <p className="mt-1 text-[10.5px] text-slate-300">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    <p className="text-xs leading-relaxed text-slate-200">
                      {project.summary}
                    </p>

                    <ul className="space-y-2">
                      {project.architectureNotes.map((note) => (
                        <li
                          key={note}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-200"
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
                      <p className="mb-2 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                        {t.drawer.stack}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((tag) => (
                          <span
                            key={tag}
                            dir="ltr"
                            className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10.5px] text-slate-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {activeLinks.map((link) => (
                        <StoreBadgeLink
                          key={link.url}
                          link={link}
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
