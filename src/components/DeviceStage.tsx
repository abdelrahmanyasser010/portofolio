'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Database,
  Eye,
  Globe,
  Lock,
  Maximize2,
  Minus,
  Monitor,
  RotateCw,
  Share2,
  ShieldCheck,
  Smartphone,
  Square,
  Wifi,
  X,
} from 'lucide-react';
import type { Hotspot, Project } from '@/data/projects';
import { UI_TEXT } from '@/data/ar';
import { useLanguage } from '@/context/LanguageContext';
import { getContrastTextColor } from '@/lib/color';
import { StoreBadgeLink } from './StoreBadgeLink';

interface DeviceStageProps {
  project: Project;
  screenIndex: number;
  onScreenChange: (index: number) => void;
  activeViewId?: string;
  onSelectView?: (viewId: string) => void;
  xRay: boolean;
  onToggleXRay: () => void;
  onOpenGrid: () => void;
  onExpandDetails: () => void;
  activeHotspot: Hotspot | null;
  onSelectHotspot: (hotspot: Hotspot | null) => void;
}

const PEEK_STORAGE_KEY = 'ay_v2_swipe_peek_done';

export function DeviceStage({
  project,
  screenIndex,
  onScreenChange,
  activeViewId,
  onSelectView,
  xRay,
  onToggleXRay,
  onExpandDetails,
  activeHotspot,
  onSelectHotspot,
}: DeviceStageProps) {
  const { lang, isRtl } = useLanguage();
  const t = UI_TEXT[lang];
  const contrastText = getContrastTextColor(project.brandColor);

  const stageViews = project.stageViews ?? [];
  const hasStageViews = stageViews.length > 1 && Boolean(onSelectView);
  const activeView = hasStageViews
    ? stageViews.find((v) => v.id === activeViewId) ?? stageViews[0]
    : undefined;

  const activeType = activeView ? activeView.type : project.type;
  const activeUrlDisplay = activeView?.urlDisplay ?? project.urlDisplay;
  const activeDisplayName = activeView?.name ?? project.name;
  const activeLinks = activeView?.links ?? project.links;
  const screens = activeView ? activeView.screens : project.screens;
  const safeIndex = Math.min(screenIndex, Math.max(0, screens.length - 1));
  const currentScreen = screens[safeIndex];
  const canSwipe = screens.length > 1;

  const [peekActive, setPeekActive] = useState(false);
  const [showSwipeHint, setShowSwipeHint] = useState(false);
  const [slideDir, setSlideDir] = useState(1);
  const [interactionCue, setInteractionCue] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setInteractionCue(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setInteractionCue(false);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, []);

  const dismissInteractionCue = () => {
    setInteractionCue(false);
  };

  useEffect(() => {
    if (!canSwipe) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    try {
      if (window.sessionStorage.getItem(PEEK_STORAGE_KEY) === '1') {
        return;
      }
    } catch {
      return;
    }

    const startTimer = window.setTimeout(() => {
      setShowSwipeHint(true);
      setPeekActive(true);
    }, 1500);

    const endPeekTimer = window.setTimeout(() => {
      setPeekActive(false);
    }, 2150);

    const hideHintTimer = window.setTimeout(() => {
      setShowSwipeHint(false);
    }, 4300);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(endPeekTimer);
      window.clearTimeout(hideHintTimer);
    };
  }, [canSwipe]);

  const dismissHintForever = () => {
    setShowSwipeHint(false);
    setPeekActive(false);
    try {
      window.sessionStorage.setItem(PEEK_STORAGE_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

  const goPrev = () => {
    if (!canSwipe) return;
    dismissHintForever();
    setSlideDir(-1);
    onSelectHotspot(null);
    onScreenChange((safeIndex - 1 + screens.length) % screens.length);
  };

  const goNext = () => {
    if (!canSwipe) return;
    dismissHintForever();
    setSlideDir(1);
    onSelectHotspot(null);
    onScreenChange((safeIndex + 1) % screens.length);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (!canSwipe) return;
    if (info.offset.x < -55 || info.velocity.x < -300) {
      if (isRtl) goPrev();
      else goNext();
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      if (isRtl) goNext();
      else goPrev();
    }
  };

  const handleCopyProjectLink = () => {
    if (typeof window === 'undefined') return;
    const shareUrl = `${window.location.origin}${window.location.pathname}#app/${project.id}`;
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1800);
  };

  const TypeIcon =
    activeType === 'desktop'
      ? Monitor
      : activeType === 'web'
      ? Globe
      : Smartphone;

  const typeLabel =
    activeType === 'desktop'
      ? t.stage.windowsPosLabel
      : activeType === 'web'
      ? t.stage.webBrowserLabel
      : t.stage.androidLabel;

  const imageZoomScale = xRay && activeHotspot ? 1.07 : 1;
  const transformOrigin =
    xRay && activeHotspot
      ? `${activeHotspot.x}% ${activeHotspot.y}%`
      : '50% 50%';

  const frameWrapperClass =
    activeType === 'mobile'
      ? 'w-auto'
      : activeType === 'desktop'
      ? 'w-full max-w-[490px] xl:max-w-[525px]'
      : 'w-full max-w-[530px] xl:max-w-[575px]';

  const screenAspectRatio =
    activeType === 'mobile'
      ? '9 / 19.2'
      : activeType === 'desktop'
      ? currentScreen.naturalWidth / currentScreen.naturalHeight > 1.55
        ? '16 / 8.3'
        : '4 / 3'
      : currentScreen.naturalWidth / currentScreen.naturalHeight > 1.95
      ? '16 / 8.2'
      : '16 / 10';

  const isCover =
    activeType === 'mobile'
      ? currentScreen.fit !== 'contain'
      : currentScreen.fit === 'cover';

  const viewportBackground =
    currentScreen.viewportBg ??
    (activeType === 'desktop'
      ? '#14171C'
      : activeType === 'web'
      ? '#0B1018'
      : '#090C12');

  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  return (
    <div className="flex w-full min-w-0 flex-col items-center">
      {/* Stage Top Floating Pills (generous mb-4 prevents any bezel contact) */}
      <div className="mb-4 flex w-full max-w-[660px] flex-wrap items-center justify-between gap-2 px-1">
        {/* User View <-> Dev X-Ray Floating Pill */}
        <div
          className="inline-flex items-center rounded-full border border-white/10 bg-[#0F141D]/85 p-1 shadow-[0_10px_28px_rgba(0,0,0,0.4)] backdrop-blur-xl"
          role="group"
          aria-label="Inspect Mode"
        >
          <button
            type="button"
            onClick={() => {
              dismissInteractionCue();
              if (xRay) onToggleXRay();
            }}
            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
              !xRay
                ? 'bg-white text-[#080B10] shadow'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.stage.userView}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              dismissInteractionCue();
              if (!xRay) onToggleXRay();
            }}
            className={`relative inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
              xRay ? 'shadow' : 'text-slate-300 hover:text-white'
            }`}
            style={
              xRay
                ? { backgroundColor: project.brandColor, color: contrastText }
                : undefined
            }
          >
            {interactionCue && !xRay && (
              <span
                className="pointer-events-none absolute -inset-0.5 rounded-full border animate-pulse motion-reduce:animate-none"
                style={{
                  borderColor: `${project.brandColor}99`,
                  boxShadow: `0 0 14px ${project.brandColor}55`,
                }}
                aria-hidden="true"
              />
            )}
            <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.stage.devXRay}</span>
            <kbd
              dir="ltr"
              className={`hidden rounded-full px-1.5 py-0.5 font-mono text-[9px] sm:inline-block ${
                xRay ? 'bg-black/25 text-current' : 'bg-white/15 text-slate-200'
              }`}
            >
              X
            </kbd>
          </button>
        </div>

        {/* Active Frame Type / 3-Mode Stage View Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          {hasStageViews ? (
            <div
              className="relative inline-flex flex-wrap items-center rounded-full border border-white/10 bg-[#0F141D]/85 p-1 shadow-[0_10px_28px_rgba(0,0,0,0.4)] backdrop-blur-xl"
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
                const showCue =
                  interactionCue &&
                  !isSelected &&
                  (view.id === 'offline-sqlite' || view.id === 'windows-pos');

                return (
                  <button
                    key={view.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      dismissInteractionCue();
                      onSelectView?.(view.id);
                    }}
                    className={`relative z-10 inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-colors sm:px-3 ${
                      isSelected ? '' : 'text-slate-300 hover:text-white'
                    }`}
                    style={isSelected ? { color: contrastText } : undefined}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="stage-view-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full"
                        style={{ backgroundColor: project.brandColor }}
                      />
                    )}
                    {showCue && (
                      <span
                        className="pointer-events-none absolute inset-0 rounded-full border animate-pulse motion-reduce:animate-none"
                        style={{
                          borderColor: `${project.brandColor}77`,
                        }}
                        aria-hidden="true"
                      />
                    )}
                    <ViewIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span className="whitespace-nowrap">{view.label}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-[#0F141D]/80 px-3 py-1.5 text-[11px] font-medium text-slate-300 shadow-[0_10px_28px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:inline-flex">
              <TypeIcon
                className="h-3.5 w-3.5"
                style={{ color: project.brandColor }}
                aria-hidden="true"
              />
              {typeLabel}
            </span>
          )}
        </div>
      </div>

      {/* Stage Canvas */}
      <div className="relative flex w-full items-center justify-center px-2 sm:px-6">
        {/* Previous Screen Arrow (44x44px hit target) */}
        {canSwipe && (
          <button
            type="button"
            onClick={goPrev}
            aria-label={t.stage.prevScreen}
            className="z-20 me-4 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0F141D]/85 text-slate-200 shadow-xl backdrop-blur-md transition-all hover:scale-105 hover:border-white/35 hover:text-white sm:inline-flex"
          >
            <PrevIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        {/* Morphing Flagship Hardware Frame */}
        <motion.div
          layout
          layoutId="morph-device-frame"
          transition={{
            layout: {
              type: 'spring',
              stiffness: 255,
              damping: 29,
              mass: 0.9,
            },
          }}
          className={`relative ${frameWrapperClass}`}
        >
          {/* Ambient Brand Studio Halo */}
          <div
            className="pointer-events-none absolute -inset-12 -z-10 rounded-full opacity-45 blur-3xl transition-colors duration-700"
            style={{
              background: `radial-gradient(circle at 50% 48%, ${project.brandColor}88 0%, ${project.brandColor}2E 44%, transparent 72%)`,
            }}
            aria-hidden="true"
          />

          {/* Ground Contact Shadow */}
          <div
            className={`pointer-events-none absolute left-1/2 -z-10 -translate-x-1/2 rounded-full bg-black/75 blur-xl ${
              activeType === 'mobile'
                ? '-bottom-4 h-6 w-[78%]'
                : activeType === 'desktop'
                ? '-bottom-3 h-5 w-[64%]'
                : '-bottom-4 h-6 w-[86%]'
            }`}
            aria-hidden="true"
          />

          {/* PHYSICAL SIDE HARDWARE BUTTONS (Android Flagship) */}
          {activeType === 'mobile' && (
            <>
              <span
                className="pointer-events-none absolute -right-[3px] top-[102px] h-16 w-[3px] rounded-r-sm bg-gradient-to-b from-[#9AA1AE] via-[#535A67] to-[#272B33] shadow-sm"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute -right-[3px] top-[184px] h-9 w-[3px] rounded-r-sm bg-gradient-to-b from-[#A3AAB7] via-[#535A67] to-[#272B33] shadow-sm"
                aria-hidden="true"
              />
            </>
          )}

          {/* OUTER TITANIUM / ALUMINUM SHELL */}
          <motion.div
            layout
            className={
              activeType === 'mobile'
                ? 'relative rounded-[30px] bg-gradient-to-br from-[#7B8392] via-[#2B303B] to-[#58606E] p-[2px] shadow-[0_36px_90px_rgba(0,0,0,0.78),inset_0_1px_1px_rgba(255,255,255,0.35)]'
                : activeType === 'desktop'
                ? 'relative rounded-[20px] bg-gradient-to-br from-[#646D7C] via-[#242934] to-[#4A5260] p-[2px] shadow-[0_34px_85px_rgba(0,0,0,0.75),inset_0_1px_1px_rgba(255,255,255,0.28)]'
                : 'relative rounded-[18px] bg-gradient-to-br from-white/25 via-white/10 to-white/15 p-[1px] shadow-[0_34px_85px_rgba(0,0,0,0.76)]'
            }
          >
            {/* INNER CHASSIS BEZEL */}
            <div
              dir="ltr"
              className={
                activeType === 'mobile'
                  ? 'relative overflow-hidden rounded-[28px] bg-[#040507] p-[5px] ring-1 ring-inset ring-white/10'
                  : activeType === 'desktop'
                  ? 'relative overflow-hidden rounded-[18px] bg-[#080B10] p-[6px] ring-1 ring-inset ring-white/10'
                  : 'relative overflow-hidden rounded-[17px] bg-[#131822]'
              }
            >
              {activeType === 'desktop' && (
                <div
                  className="pointer-events-none flex h-2.5 items-center justify-center pb-1"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1E2636] ring-1 ring-white/10" />
                </div>
              )}

              {/* DESKTOP WINDOWS 11 POS CHROME */}
              {activeType === 'desktop' && (
                <div className="flex h-8 items-center justify-between rounded-t-[10px] border border-b-0 border-white/10 bg-[#181D27] px-3">
                  <div className="flex items-center gap-2 overflow-hidden">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-[3px] transition-colors duration-700"
                      style={{ backgroundColor: project.brandColor }}
                    />
                    <span className="truncate font-mono text-[10px] font-semibold text-slate-100">
                      {activeUrlDisplay ?? `${project.name} · Windows POS`}
                    </span>
                    <span className="hidden shrink-0 items-center gap-1 rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-wider text-emerald-300 sm:inline-flex">
                      <ShieldCheck className="h-2.5 w-2.5" aria-hidden="true" />
                      ZATCA Ready
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 text-slate-400">
                    <Minus className="h-3 w-3" aria-hidden="true" />
                    <Square className="h-2.5 w-2.5" aria-hidden="true" />
                    <X className="h-3 w-3" aria-hidden="true" />
                  </div>
                </div>
              )}

              {/* MACOS BROWSER CHROME */}
              {activeType === 'web' && (
                <div className="flex h-10 items-center gap-3 border-b border-white/10 bg-[#1A202C] px-3.5">
                  <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57] shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E] shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28C840] shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)]" />
                  </div>
                  <div className="hidden shrink-0 items-center gap-1 text-slate-500 sm:flex" aria-hidden="true">
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <ChevronRight className="h-3.5 w-3.5 opacity-45" />
                  </div>
                  <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#0D121B]/90 px-3 py-1">
                    <Lock
                      className="h-2.5 w-2.5 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span className="truncate font-mono text-[10.5px] text-slate-200">
                      https://{activeUrlDisplay ?? `${project.id}.app`}
                    </span>
                  </div>
                  <RotateCw
                    className="hidden h-3 w-3 shrink-0 text-slate-500 sm:block"
                    aria-hidden="true"
                  />
                </div>
              )}

              {/* INNER SCREEN VIEWPORT */}
              <div
                className={`relative overflow-hidden transition-all duration-300 ${
                  activeType === 'mobile'
                    ? 'h-[330px] w-auto sm:h-[338px] xl:h-[346px] [@media(min-height:840px)]:h-[425px] rounded-[24px]'
                    : activeType === 'desktop'
                    ? 'w-full max-h-[290px] xl:max-h-[305px] [@media(min-height:840px)]:max-h-[370px] border-x border-white/10'
                    : 'w-full max-h-[290px] xl:max-h-[305px] [@media(min-height:840px)]:max-h-[370px]'
                }`}
                style={{
                  aspectRatio: screenAspectRatio,
                  backgroundColor: viewportBackground,
                }}
              >
                {/* Android Flagship Punch-Hole Camera */}
                {activeType === 'mobile' && (
                  <div
                    className="pointer-events-none absolute left-1/2 top-[9px] z-30 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full bg-[#090B10] shadow-[0_1px_3px_rgba(0,0,0,0.65)] ring-1 ring-white/15"
                    aria-hidden="true"
                  >
                    <span className="h-[5px] w-[5px] rounded-full bg-[#131D2E] ring-1 ring-sky-400/25">
                      <span className="block h-[2px] w-[2px] rounded-full bg-sky-300/45" />
                    </span>
                  </div>
                )}

                {/* Subtle Glass Specular Sheen */}
                <div
                  className="pointer-events-none absolute inset-0 z-20"
                  style={{
                    background:
                      activeType === 'mobile'
                        ? 'linear-gradient(125deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.02) 22%, transparent 45%)'
                        : 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 32%)',
                  }}
                  aria-hidden="true"
                />

                {/* Swipeable Screenshot Layer */}
                <motion.div
                  drag={canSwipe ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragStart={dismissHintForever}
                  onDragEnd={handleDragEnd}
                  animate={{ x: peekActive ? -14 : 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className={`relative h-full w-full select-none ${
                    canSwipe ? 'cursor-grab active:cursor-grabbing' : ''
                  }`}
                >
                  <AnimatePresence mode="wait" custom={slideDir}>
                    <motion.div
                      key={`${project.id}-${activeView?.id ?? activeType}-${currentScreen.id}`}
                      custom={slideDir}
                      initial={{ opacity: 0, x: slideDir * 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: slideDir * -24 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="relative flex h-full w-full items-center justify-center overflow-hidden"
                    >
                      <div
                        className="relative flex h-full w-full items-center justify-center transition-transform duration-500 ease-out"
                        style={{
                          transform: `scale(${imageZoomScale})`,
                          transformOrigin,
                        }}
                      >
                        <img
                          src={currentScreen.src}
                          alt={currentScreen.alt}
                          draggable={false}
                          className={`h-full w-full ${
                            isCover
                              ? 'object-cover object-top'
                              : 'object-contain object-center'
                          }`}
                        />

                        {/* Dev X-Ray Blueprint Overlay + 44px Hit-Target Interactive Hotspots */}
                        <AnimatePresence>
                          {xRay && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="xray-grid xray-scanline absolute inset-0 bg-[#060B14]/55 ring-1 ring-inset"
                              style={{
                                boxShadow: `inset 0 0 0 1px ${project.brandColor}55`,
                              }}
                            >
                              {/* Bottom slim blueprint HUD bar (never covers top app header or totals) */}
                              <div className="pointer-events-none absolute inset-x-2 bottom-4 flex items-center justify-between gap-1 rounded-lg bg-black/80 px-2 py-1 font-mono text-[8px] backdrop-blur-sm">
                                <span
                                  className="uppercase tracking-wider"
                                  style={{ color: project.brandColor }}
                                >
                                  X-RAY · {activeType.toUpperCase()}
                                </span>
                                <span className="text-slate-300">
                                  {currentScreen.naturalWidth}×{currentScreen.naturalHeight}
                                </span>
                              </div>

                              {/* Pulsing Interactive Hotspots (44x44px hit area) */}
                              {currentScreen.hotspots.map((spot, idx) => {
                                const isSelected = activeHotspot?.id === spot.id;
                                return (
                                  <button
                                    key={spot.id}
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      dismissHintForever();
                                      onSelectHotspot(isSelected ? null : spot);
                                    }}
                                    style={{
                                      left: `${spot.x}%`,
                                      top: `${spot.y}%`,
                                    }}
                                    aria-label={`Inspect ${spot.label}`}
                                    className="group absolute z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center focus:outline-none"
                                  >
                                    <span
                                      className="absolute h-7 w-7 animate-ping rounded-full opacity-40"
                                      style={{
                                        backgroundColor: project.brandColor,
                                      }}
                                      aria-hidden="true"
                                    />
                                    <span
                                      className={`relative flex h-7 w-7 items-center justify-center rounded-full border-2 font-mono text-[10px] font-bold shadow-lg transition-transform duration-200 group-hover:scale-110 ${
                                        isSelected
                                          ? 'scale-125 border-white'
                                          : 'border-white/90 bg-[#080B10]/90 text-white'
                                      }`}
                                      style={
                                        isSelected
                                          ? {
                                              backgroundColor: project.brandColor,
                                              color: contrastText,
                                            }
                                          : {
                                              boxShadow: `0 0 18px ${project.brandColor}`,
                                            }
                                      }
                                    >
                                      {idx + 1}
                                    </span>
                                    <span
                                      dir="auto"
                                      className={`pointer-events-none absolute left-1/2 top-full mt-0.5 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-white/15 bg-[#080B10]/95 px-2 py-0.5 text-[9.5px] font-medium text-white shadow-xl group-hover:block ${
                                        lang === 'ar' ? 'font-sans' : 'font-mono'
                                      }`}
                                    >
                                      {spot.shortTag}
                                    </span>
                                  </button>
                                );
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>

                {/* Android Gesture Navigation Pill */}
                {activeType === 'mobile' && (
                  <div
                    className="pointer-events-none absolute bottom-[6px] left-1/2 z-30 h-[3px] w-[76px] -translate-x-1/2 rounded-full bg-slate-900/45 ring-1 ring-white/40 backdrop-blur-sm"
                    aria-hidden="true"
                  />
                )}

                {/* Smart Onboarding Swipe Hint */}
                <AnimatePresence>
                  {showSwipeHint && canSwipe && !xRay && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-5 z-30 flex justify-center px-3">
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        className="whitespace-nowrap rounded-full border border-white/20 bg-black/80 px-3 py-1 text-[10.5px] font-medium text-slate-100 shadow-lg backdrop-blur-md"
                      >
                        {t.stage.swipeHint}
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>
              </div>

              {/* WINDOWS 11 POS TASKBAR */}
              {activeType === 'desktop' && (
                <div className="flex h-7 items-center justify-between rounded-b-[10px] border border-t-white/10 border-white/10 bg-[#0D121B] px-3 font-mono text-[9px] text-slate-400">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-[2px]"
                      style={{ backgroundColor: project.brandColor }}
                    />
                    <span className="text-slate-200">
                      {activeView?.statusBarNote ?? 'Hive Cache · Cloud Sync · OK'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wifi className="h-2.5 w-2.5 text-emerald-400" aria-hidden="true" />
                    <span>{currentScreen.hotspots.length} X-Ray</span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* PHYSICAL POS MONITOR STAND */}
          {activeType === 'desktop' && (
            <div className="pointer-events-none flex flex-col items-center" aria-hidden="true">
              <div className="h-6 w-20 bg-gradient-to-b from-[#1E2430] via-[#3A4252] to-[#1A1F29] shadow-inner" />
              <div className="h-2.5 w-44 rounded-full bg-gradient-to-b from-[#555E6E] via-[#2C3340] to-[#151A24] shadow-[0_8px_18px_rgba(0,0,0,0.8)]" />
            </div>
          )}
        </motion.div>

        {/* Next Screen Arrow (44x44px hit target) */}
        {canSwipe && (
          <button
            type="button"
            onClick={goNext}
            aria-label={t.stage.nextScreen}
            className="z-20 ms-4 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0F141D]/85 text-slate-200 shadow-xl backdrop-blur-md transition-all hover:scale-105 hover:border-white/35 hover:text-white sm:inline-flex"
          >
            <NextIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* External Story Progress Indicator Pills (generous clickable padding) */}
      {canSwipe && (
        <div
          className="mt-1 flex items-center justify-center gap-1"
          role="tablist"
          aria-label="Screen navigation"
        >
          {screens.map((scr, idx) => {
            const active = idx === safeIndex;
            return (
              <button
                key={scr.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  dismissHintForever();
                  setSlideDir(idx > safeIndex ? 1 : -1);
                  onSelectHotspot(null);
                  onScreenChange(idx);
                }}
                aria-label={`${t.stage.screen} ${idx + 1}: ${scr.caption}`}
                className="flex h-8 items-center justify-center px-1.5 focus:outline-none"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    active ? 'w-8' : 'w-2 bg-white/25 hover:bg-white/45'
                  }`}
                  style={active ? { backgroundColor: project.brandColor } : undefined}
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Compact 2-Row Live Readout Bar Below Stage */}
      <div className="mt-1 w-full max-w-[660px] rounded-2xl border border-white/10 bg-[#0F141D]/80 px-3.5 py-2.5 backdrop-blur-xl">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                dir="auto"
                className={`text-[10.5px] font-semibold tracking-wider transition-colors duration-700 ${
                  lang === 'ar' ? 'font-sans' : 'font-mono uppercase'
                }`}
                style={{ color: project.brandColor }}
              >
                {xRay && activeHotspot
                  ? `${t.stage.xrayNode} · ${activeHotspot.shortTag}`
                  : `${activeDisplayName} · ${t.stage.screen} ${safeIndex + 1}/${screens.length}`}
              </span>
              {project.distributionBadge && (
                <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2 py-0.5 text-[10px] font-medium text-indigo-200">
                  {project.distributionBadge}
                </span>
              )}
              {activeView?.id === 'offline-sqlite' && (
                <span className="rounded-full border border-amber-400/30 bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-200">
                  {t.stage.offlineBadge}
                </span>
              )}
            </div>
            <h3
              dir="auto"
              className="mt-0.5 line-clamp-2 font-display text-[13.5px] font-bold leading-snug text-white"
              title={xRay && activeHotspot ? activeHotspot.label : currentScreen.caption}
            >
              {xRay && activeHotspot ? activeHotspot.label : currentScreen.caption}
            </h3>
            {xRay && (
              <p
                dir="auto"
                className="mt-0.5 line-clamp-2 text-[11.5px] leading-snug text-slate-300"
              >
                {activeHotspot ? activeHotspot.detail : t.stage.xrayHint}
              </p>
            )}
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-1.5 sm:flex-nowrap">
            {activeLinks.map((link) => (
              <StoreBadgeLink
                key={link.url}
                link={link}
                compact
                accentColor={project.brandColor}
              />
            ))}

            <button
              type="button"
              onClick={handleCopyProjectLink}
              title={copiedLink ? t.stage.copied : t.stage.copyLink}
              aria-label={copiedLink ? t.stage.copied : t.stage.copyLink}
              className="inline-flex h-9 shrink-0 items-center gap-1 rounded-xl border border-white/15 bg-white/[0.04] px-2.5 text-[11px] font-semibold text-slate-200 transition-all hover:border-white/30 hover:bg-white/[0.1] hover:text-white"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-300">{t.stage.copied}</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'مشاركة' : 'Share'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={(e) => {
                (e.currentTarget as HTMLButtonElement).blur();
                onExpandDetails();
              }}
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white transition-all hover:border-white/30 hover:bg-white/[0.12]"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.stage.expandDetails}</span>
            </button>
          </div>
        </div>

        {/* Hotspot quick chips when X-Ray is ON */}
        {xRay && currentScreen.hotspots.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5 border-t border-white/10 pt-2">
            {currentScreen.hotspots.map((spot, idx) => {
              const selected = activeHotspot?.id === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => onSelectHotspot(selected ? null : spot)}
                  className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[10.5px] transition-all ${
                    lang === 'ar' ? 'font-sans' : 'font-mono'
                  } ${
                    selected
                      ? 'border-white/40 font-semibold'
                      : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                  style={
                    selected
                      ? { backgroundColor: project.brandColor, color: contrastText }
                      : undefined
                  }
                >
                  <span dir="ltr">#{idx + 1}</span>
                  <span dir="auto">{spot.shortTag}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Calm authenticity micro-caption + Keyboard Shortcuts below stage */}
      <div className="mt-2 flex w-full max-w-[660px] flex-wrap items-center justify-between gap-x-4 gap-y-0.5 px-1 text-[10.5px] text-slate-400">
        <span>{t.stage.previewNote}</span>
        <span dir="auto" className="hidden text-slate-400 sm:inline">
          {t.stage.keysHint}
        </span>
      </div>
    </div>
  );
}
