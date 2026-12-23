'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import {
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
  ShieldCheck,
  Smartphone,
  Square,
  Wifi,
  X,
} from 'lucide-react';
import type { Hotspot, Project } from '@/data/projects';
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
  const stageViews = project.stageViews ?? [];
  const hasStageViews = stageViews.length > 1 && Boolean(onSelectView);
  const activeView = hasStageViews
    ? stageViews.find((v) => v.id === activeViewId) ?? stageViews[0]
    : undefined;

  const activeType = activeView ? activeView.type : project.type;
  const activeUrlDisplay = activeView?.urlDisplay ?? project.urlDisplay;
  const activeDisplayName = activeView?.name ?? project.name;
  const activeTagline = activeView?.tagline ?? project.tagline;
  const activeLinks = activeView?.links ?? project.links;
  const screens = activeView ? activeView.screens : project.screens;
  const safeIndex = Math.min(screenIndex, Math.max(0, screens.length - 1));
  const currentScreen = screens[safeIndex];
  const canSwipe = screens.length > 1;

  const [peekActive, setPeekActive] = useState(false);
  const [showSwipeHint, setShowSwipeHint] = useState(false);
  const [slideDir, setSlideDir] = useState(1);
  const [interactionCue, setInteractionCue] = useState(true);

  // Subtle 3.5s pulse cue on Dev X-Ray & TOG mode tabs (respects prefers-reduced-motion)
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

  // One-time smart onboarding peek animation after 1.5s (respects prefers-reduced-motion)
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
      goNext();
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      goPrev();
    }
  };

  const TypeIcon =
    activeType === 'desktop'
      ? Monitor
      : activeType === 'web'
      ? Globe
      : Smartphone;

  const typeLabel =
    activeType === 'desktop'
      ? 'Windows POS Terminal'
      : activeType === 'web'
      ? 'macOS Browser View'
      : 'Android Flagship';

  // Compute gentle zoom transform origin when a hotspot is active in X-Ray mode
  const imageZoomScale = xRay && activeHotspot ? 1.07 : 1;
  const transformOrigin =
    xRay && activeHotspot
      ? `${activeHotspot.x}% ${activeHotspot.y}%`
      : '50% 50%';

  // Frame sizing per device type (fits 100% with Dock above the fold on 1366×720 & 1440×740 laptops)
  const frameWrapperClass =
    activeType === 'mobile'
      ? 'w-auto'
      : activeType === 'desktop'
      ? 'w-full max-w-[490px] xl:max-w-[525px]'
      : 'w-full max-w-[530px] xl:max-w-[575px]';

  // Exact hardware aspect ratio per device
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

  // Image fit rules: mobile is ALWAYS edge-to-edge cover (zero black bars);
  // desktop POS & web browser NEVER crop content (contain on matching theme backdrop)
  const isCover =
    activeType === 'mobile' ? currentScreen.fit !== 'contain' : currentScreen.fit === 'cover';

  const viewportBackground =
    currentScreen.viewportBg ??
    (activeType === 'desktop'
      ? '#14171C'
      : activeType === 'web'
      ? '#0B1018'
      : '#090C12');

  return (
    <div className="flex w-full min-w-0 flex-col items-center">
      {/* Stage Top Floating Pills (clean unboxed controls directly above the stage) */}
      <div className="mb-2 flex w-full max-w-[660px] flex-wrap items-center justify-between gap-2 px-1">
        {/* User View <-> Dev X-Ray Floating Pill */}
        <div
          className="inline-flex items-center rounded-full border border-white/10 bg-[#0F141D]/80 p-1 shadow-[0_10px_28px_rgba(0,0,0,0.4)] backdrop-blur-xl"
          role="group"
          aria-label="Inspect Mode"
        >
          <button
            type="button"
            onClick={() => {
              dismissInteractionCue();
              if (xRay) onToggleXRay();
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
              !xRay
                ? 'bg-white text-[#080B10] shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>User View</span>
          </button>
          <button
            type="button"
            onClick={() => {
              dismissInteractionCue();
              if (!xRay) onToggleXRay();
            }}
            className={`relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
              xRay ? 'text-[#080B10] shadow' : 'text-slate-300 hover:text-white'
            }`}
            style={xRay ? { backgroundColor: project.brandColor } : undefined}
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
            <span>Dev X-Ray</span>
            <kbd
              className={`hidden rounded-full px-1.5 py-0.5 font-mono text-[9px] sm:inline-block ${
                xRay ? 'bg-black/25 text-black' : 'bg-white/15 text-slate-200'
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
                    className={`relative z-10 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 font-mono text-[10px] font-semibold transition-colors sm:px-3 ${
                      isSelected ? 'text-[#080B10]' : 'text-slate-300 hover:text-white'
                    }`}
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
            <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-[#0F141D]/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-300 shadow-[0_10px_28px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:inline-flex">
              <TypeIcon
                className="h-3 w-3"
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
        {/* Previous Screen Arrow */}
        {canSwipe && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous screen"
            className="z-20 mr-4 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0F141D]/85 text-slate-200 shadow-xl backdrop-blur-md transition-all hover:scale-105 hover:border-white/35 hover:text-white sm:inline-flex"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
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
          {/* Ambient Brand Studio Halo (soft depth separating hardware frame from dark canvas) */}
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

          {/* PHYSICAL SIDE HARDWARE BUTTONS (Android Flagship — right side Volume Rocker + Power) */}
          {activeType === 'mobile' && (
            <>
              {/* Volume Rocker (Right upper — Galaxy S / Pixel layout) */}
              <span
                className="pointer-events-none absolute -right-[3px] top-[102px] h-16 w-[3px] rounded-r-sm bg-gradient-to-b from-[#9AA1AE] via-[#535A67] to-[#272B33] shadow-sm"
                aria-hidden="true"
              />
              {/* Power / Side Button (Right below Volume) */}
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
              className={
                activeType === 'mobile'
                  ? 'relative overflow-hidden rounded-[28px] bg-[#040507] p-[5px] ring-1 ring-inset ring-white/10'
                  : activeType === 'desktop'
                  ? 'relative overflow-hidden rounded-[18px] bg-[#080B10] p-[6px] ring-1 ring-inset ring-white/10'
                  : 'relative overflow-hidden rounded-[17px] bg-[#131822]'
              }
            >
              {/* Subtle webcam dot on Windows POS Monitor top bezel */}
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

              {/* MACOS SAFARI / CHROME BROWSER CHROME */}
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
                    ? 'h-[330px] w-auto sm:h-[338px] xl:h-[342px] [@media(min-height:840px)]:h-[430px] rounded-[24px]'
                    : activeType === 'desktop'
                    ? 'w-full max-h-[290px] xl:max-h-[305px] [@media(min-height:840px)]:max-h-[375px] border-x border-white/10'
                    : 'w-full max-h-[290px] xl:max-h-[305px] [@media(min-height:840px)]:max-h-[375px]'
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

                {/* Subtle Glass Specular Sheen (never interferes with clicks) */}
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
                      {/* Zoom Wrapper hosting BOTH image and aligned hotspots */}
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

                        {/* Dev X-Ray Blueprint Overlay + Interactive Hotspots */}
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
                              {/* Corner blueprint HUD marks */}
                              <span
                                className={`pointer-events-none absolute rounded bg-black/80 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wider ${
                                  activeType === 'mobile'
                                    ? 'left-3 top-10'
                                    : 'left-2 top-2'
                                }`}
                                style={{ color: project.brandColor }}
                              >
                                X-RAY · {activeType.toUpperCase()}
                              </span>
                              <span
                                className={`pointer-events-none absolute rounded bg-black/80 px-1.5 py-0.5 font-mono text-[8px] text-slate-300 ${
                                  activeType === 'mobile'
                                    ? 'bottom-5 right-3'
                                    : 'bottom-2 right-2'
                                }`}
                              >
                                {currentScreen.naturalWidth}×{currentScreen.naturalHeight}
                              </span>

                              {/* Pulsing Interactive Hotspots */}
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
                                    className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                                  >
                                    <span
                                      className="absolute inset-0 -m-1 animate-ping rounded-full opacity-40"
                                      style={{
                                        backgroundColor: project.brandColor,
                                      }}
                                      aria-hidden="true"
                                    />
                                    <span
                                      className={`relative flex h-7 w-7 items-center justify-center rounded-full border-2 font-mono text-[10px] font-bold shadow-lg transition-transform duration-200 group-hover:scale-110 ${
                                        isSelected
                                          ? 'scale-125 border-white text-[#080B10]'
                                          : 'border-white/90 bg-[#080B10]/90 text-white'
                                      }`}
                                      style={
                                        isSelected
                                          ? { backgroundColor: project.brandColor }
                                          : {
                                              boxShadow: `0 0 18px ${project.brandColor}`,
                                            }
                                      }
                                    >
                                      {idx + 1}
                                    </span>
                                    <span className="pointer-events-none absolute left-1/2 top-full mt-1.5 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-white/15 bg-[#080B10]/95 px-2 py-0.5 font-mono text-[9px] font-medium text-white shadow-xl group-hover:block">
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
                        className="whitespace-nowrap rounded-full border border-white/20 bg-black/80 px-3 py-1 font-mono text-[10px] text-slate-100 shadow-lg backdrop-blur-md"
                      >
                        ← Swipe screens →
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

          {/* PHYSICAL POS MONITOR STAND (Desktop Windows POS only) */}
          {activeType === 'desktop' && (
            <div className="pointer-events-none flex flex-col items-center" aria-hidden="true">
              <div className="h-6 w-20 bg-gradient-to-b from-[#1E2430] via-[#3A4252] to-[#1A1F29] shadow-inner" />
              <div className="h-2.5 w-44 rounded-full bg-gradient-to-b from-[#555E6E] via-[#2C3340] to-[#151A24] shadow-[0_8px_18px_rgba(0,0,0,0.8)]" />
            </div>
          )}
        </motion.div>

        {/* Next Screen Arrow */}
        {canSwipe && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next screen"
            className="z-20 ml-4 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0F141D]/85 text-slate-200 shadow-xl backdrop-blur-md transition-all hover:scale-105 hover:border-white/35 hover:text-white sm:inline-flex"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* External Story Progress Indicator Pills (keeps hardware screen 100% pure UI) */}
      {canSwipe && (
        <div
          className="mt-2 flex items-center justify-center gap-2"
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
                aria-label={`View screen ${idx + 1}: ${scr.caption}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  active ? 'w-8' : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
                style={active ? { backgroundColor: project.brandColor } : undefined}
              />
            );
          })}
        </div>
      )}

      {/* Compact 2-Row Live Readout Bar Below Stage */}
      <div className="mt-2 w-full max-w-[660px] rounded-2xl border border-white/10 bg-[#0F141D]/80 px-3.5 py-2.5 backdrop-blur-xl">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                dir="auto"
                className="font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors duration-700"
                style={{ color: project.brandColor }}
              >
                {xRay && activeHotspot
                  ? `X-Ray Node · ${activeHotspot.shortTag}`
                  : `${activeDisplayName} · Screen ${safeIndex + 1}/${screens.length}`}
              </span>
              {project.distributionBadge && (
                <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2 py-0.5 font-mono text-[9px] font-medium text-indigo-200">
                  {project.distributionBadge}
                </span>
              )}
              {activeView?.id === 'offline-sqlite' && (
                <span className="rounded-full border border-amber-400/30 bg-amber-500/15 px-2 py-0.5 font-mono text-[9px] font-medium text-amber-200">
                  100% Offline · 27 SQLite Tables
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
                className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-300"
              >
                {activeHotspot
                  ? activeHotspot.detail
                  : 'Click any pulsing numbered node on the screen to inspect its architecture.'}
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
              onClick={(e) => {
                (e.currentTarget as HTMLButtonElement).blur();
                onExpandDetails();
              }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-2.5 py-1.5 text-[11px] font-semibold text-white transition-all hover:border-white/30 hover:bg-white/[0.1]"
            >
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
              <span>Expand Details</span>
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
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[10px] transition-all ${
                    selected
                      ? 'border-white/40 font-semibold text-[#080B10]'
                      : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                  style={
                    selected ? { backgroundColor: project.brandColor } : undefined
                  }
                >
                  <span>#{idx + 1}</span>
                  <span>{spot.shortTag}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Calm authenticity micro-caption + Keyboard Shortcuts below stage */}
      <div className="mt-1.5 flex w-full max-w-[660px] flex-wrap items-center justify-between gap-x-4 gap-y-0.5 px-1 font-mono text-[9.5px] text-slate-500">
        <span>Interactive preview of real product screens</span>
        <span className="hidden text-slate-400 sm:inline">
          Keys: ←/→ Screens · ↑/↓ Apps · X X-Ray
        </span>
      </div>
    </div>
  );
}
