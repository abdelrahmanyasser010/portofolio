'use client';

import React, { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useDragControls,
  type PanInfo,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Database,
  Globe,
  Monitor,
  Share2,
  Smartphone,
  X,
} from 'lucide-react';
import type { Project, ProjectLink } from '@/data/projects';
import { PHONE_TEXT } from '@/data/phoneStrings';
import { useLanguage } from '@/context/LanguageContext';
import { StoreBadgeLink } from '../StoreBadgeLink';

interface PhoneProjectScreenProps {
  project: Project;
  nextProject: Project;
  onNextProject: () => void;
}

function StorePlatformGlyph({ kind }: { kind: ProjectLink['kind'] }) {
  if (kind === 'play') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-[18px] w-[18px]"
        aria-hidden="true"
        fill="none"
      >
        <path
          d="M4.2 3.1c-.4.4-.7 1-.7 1.8v14.2c0 .8.3 1.4.7 1.8l.1.1 7.9-7.9v-.2L4.3 3l-.1.1Z"
          fill="#38BDF8"
        />
        <path
          d="m14.8 15.6-2.6-2.6v-.2l2.6-2.6.1.1 3.1 1.8c.9.5.9 1.3 0 1.8l-3.1 1.7h-.1Z"
          fill="#FBBF24"
        />
        <path
          d="M14.9 15.5 12.2 12.8 4.2 20.8c.3.3.8.3 1.4 0l9.3-5.3Z"
          fill="#F87171"
        />
        <path
          d="M14.9 10.3 5.6 5c-.6-.3-1.1-.3-1.4 0l8 8 2.7-2.7Z"
          fill="#34D399"
        />
      </svg>
    );
  }

  if (kind === 'apple') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-[18px] w-[18px] text-slate-100"
        aria-hidden="true"
        fill="currentColor"
      >
        <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z" />
      </svg>
    );
  }

  if (kind === 'microsoft') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-[17px] w-[17px]"
        aria-hidden="true"
        fill="none"
      >
        <rect x="3" y="3" width="8.2" height="8.2" rx="1.2" fill="#F87171" />
        <rect x="12.8" y="3" width="8.2" height="8.2" rx="1.2" fill="#34D399" />
        <rect x="3" y="12.8" width="8.2" height="8.2" rx="1.2" fill="#38BDF8" />
        <rect x="12.8" y="12.8" width="8.2" height="8.2" rx="1.2" fill="#FBBF24" />
      </svg>
    );
  }

  return <Globe className="h-[18px] w-[18px] text-amber-400" aria-hidden="true" />;
}

export function PhoneProjectScreen({
  project,
  nextProject,
  onNextProject,
}: PhoneProjectScreenProps) {
  const { lang, isRtl } = useLanguage();
  const t = PHONE_TEXT[lang];
  const dragControls = useDragControls();

  const [activeViewId, setActiveViewId] = useState<string>('');
  const [screenIndex, setScreenIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    setActiveViewId('');
    setScreenIndex(0);
    setDetailsOpen(false);
  }, [project.id]);

  // Close Bottom Sheet on Escape key
  useEffect(() => {
    if (!detailsOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDetailsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailsOpen]);

  const stageViews = project.stageViews ?? [];
  const hasStageViews = stageViews.length > 1;
  const activeView = hasStageViews
    ? stageViews.find((v) => v.id === activeViewId) ?? stageViews[0]
    : undefined;

  const activeType = activeView ? activeView.type : project.type;
  const activeLinks = activeView?.links ?? project.links;
  const screens = activeView ? activeView.screens : project.screens;
  const safeIndex = Math.min(screenIndex, Math.max(0, screens.length - 1));
  const currentScreen = screens[safeIndex];
  const canSwipe = screens.length > 1;
  const isLandscape = activeType === 'desktop' || activeType === 'web';

  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;
  const NextAppArrow = isRtl ? ArrowLeft : ArrowRight;

  const goPrev = () => {
    if (!canSwipe) return;
    setScreenIndex((safeIndex - 1 + screens.length) % screens.length);
  };

  const goNext = () => {
    if (!canSwipe) return;
    setScreenIndex((safeIndex + 1) % screens.length);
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

  const handleSheetDragEnd = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.y > 90 || info.velocity.y > 380) {
      setDetailsOpen(false);
    }
  };

  const handleCopyShareLink = () => {
    if (typeof window === 'undefined') return;
    const url = `${window.location.origin}${window.location.pathname}#app/${project.id}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[#080B10]">
      {/* Subtle floating "Copied" feedback pill */}
      <AnimatePresence>
        {copied && (
          <div className="pointer-events-none absolute inset-x-0 top-2 z-40 flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ duration: 0.16 }}
              role="status"
              aria-live="polite"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-[#0C1714]/95 px-3 py-1 text-[11px] font-semibold text-emerald-300 shadow-lg backdrop-blur-md"
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.project.copied}</span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Compact App Identity Header (Icon + Name + Store Icons + Borderless Share) */}
      <div className="shrink-0 flex items-center justify-between gap-2 px-3.5 pb-2 pt-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          {project.iconImage ? (
            <img
              src={project.iconImage}
              alt={`${project.name} logo`}
              className="h-11 w-11 shrink-0 rounded-[14px] border border-amber-400/20 object-cover shadow-md"
              draggable={false}
            />
          ) : (
            <span
              dir="ltr"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-amber-400/30 bg-amber-500/15 font-display text-xs font-extrabold text-amber-400"
            >
              {project.monogram}
            </span>
          )}
          <div className="min-w-0">
            <h1
              dir="auto"
              className="truncate font-display text-[15.5px] font-extrabold leading-tight text-white"
            >
              {project.name}
            </h1>
            <p className="truncate text-[11px] font-medium text-amber-400/95">
              {project.category}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-0.5">
          {activeLinks.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              title={link.label}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/15 bg-amber-400/[0.06] transition-all hover:border-amber-400/40 hover:bg-amber-400/[0.14] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <StorePlatformGlyph kind={link.kind} />
            </a>
          ))}

          {/* Borderless icon-only Share button */}
          <button
            type="button"
            onClick={handleCopyShareLink}
            aria-label={copied ? t.project.copied : t.project.copyLink}
            title={copied ? t.project.copied : t.project.copyLink}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-amber-400 transition-colors hover:bg-amber-400/10 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            {copied ? (
              <Check className="h-[18px] w-[18px] text-emerald-400" aria-hidden="true" />
            ) : (
              <Share2 className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* TOG 3-Edition Segmented Switcher (compact, only when hasStageViews) */}
      {hasStageViews && (
        <div className="shrink-0 px-3.5 pb-2">
          <div
            className="grid grid-cols-3 gap-1 rounded-2xl border border-amber-400/15 bg-[#0D1017] p-1"
            role="tablist"
            aria-label="Product Edition Switch"
          >
            {stageViews.map((view) => {
              const selected = activeView?.id === view.id;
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
                  aria-selected={selected}
                  onClick={() => {
                    setActiveViewId(view.id);
                    setScreenIndex(0);
                  }}
                  className={`inline-flex min-h-[34px] min-w-0 items-center justify-center gap-1 rounded-xl px-1.5 text-[10.5px] font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    selected
                      ? 'bg-amber-500 text-[#080B10] shadow'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <ViewIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span className="truncate">{view.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Full-Focus Screenshot Viewport (fills remaining vertical space, zero scroll below) */}
      <div className="flex min-h-0 flex-1 flex-col px-3.5 pb-2">
        <div
          className="relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden rounded-3xl border border-amber-400/15 bg-[#0A0D14] p-2.5"
          style={{
            background:
              'radial-gradient(ellipse at 50% 42%, rgba(245,158,11,0.13) 0%, #0A0D14 74%)',
          }}
        >
          {/* Prev button */}
          {canSwipe && (
            <button
              type="button"
              onClick={goPrev}
              aria-label={t.project.prevScreen}
              className="absolute start-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-amber-400/20 bg-[#0A0E16]/80 text-white shadow-lg backdrop-blur-md transition-transform hover:border-amber-400/45 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <PrevIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          {/* Swipeable screen frame */}
          <motion.div
            drag={canSwipe ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            className="flex min-h-0 w-full flex-1 items-center justify-center px-9 py-1"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${project.id}-${activeView?.id ?? 'default'}-${currentScreen.id}`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.18 }}
                className="flex h-full w-full items-center justify-center"
              >
                {isLandscape ? (
                  <div
                    dir="ltr"
                    className="w-full max-w-full overflow-hidden rounded-2xl border border-amber-400/20 bg-[#10141E] shadow-[0_18px_48px_rgba(0,0,0,0.65)]"
                  >
                    <div
                      className="aspect-[16/10] w-full max-h-[460px] overflow-hidden"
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
                    className="h-full max-h-[540px] w-auto max-w-full overflow-hidden rounded-[26px] border border-amber-400/25 bg-[#090C12] shadow-[0_20px_54px_rgba(0,0,0,0.72)]"
                    style={{ aspectRatio: '9 / 19.2' }}
                  >
                    <img
                      src={currentScreen.src}
                      alt={currentScreen.alt}
                      draggable={false}
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Next button */}
          {canSwipe && (
            <button
              type="button"
              onClick={goNext}
              aria-label={t.project.nextScreen}
              className="absolute end-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-amber-400/20 bg-[#0A0E16]/80 text-white shadow-lg backdrop-blur-md transition-transform hover:border-amber-400/45 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <NextIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          {/* Minimal Dots + 1-line Caption */}
          <div className="shrink-0 w-full pt-2">
            {canSwipe && (
              <div className="flex items-center justify-center gap-0.5">
                {screens.map((scr, idx) => (
                  <button
                    key={scr.id}
                    type="button"
                    onClick={() => setScreenIndex(idx)}
                    aria-label={`${t.project.screen} ${idx + 1}`}
                    className="flex h-6 items-center justify-center px-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all ${
                        idx === safeIndex ? 'w-5 bg-amber-400' : 'w-1.5 bg-white/25'
                      }`}
                    />
                  </button>
                ))}
              </div>
            )}
            <p
              dir="auto"
              className="truncate px-1 text-center text-[11.5px] font-medium leading-snug text-stone-300"
            >
              {currentScreen.caption}
            </p>
          </div>
        </div>
      </div>

      {/* Single Clean Docked Bottom Action Bar (replaces 4-tab nav inside project view) */}
      <div
        className="shrink-0 border-t border-amber-400/15 bg-[#0A0D14]/95 px-3.5 pt-2.5 backdrop-blur-xl"
        style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
      >
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setDetailsOpen(true)}
            aria-expanded={detailsOpen}
            aria-controls={`project-sheet-${project.id}`}
            className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl border border-amber-400/25 bg-[#131620] px-3 text-[13px] font-bold text-slate-100 shadow-sm transition-all hover:border-amber-400/45 hover:bg-[#191D29] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <ChevronUp className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
            <span className="truncate">{t.project.details}</span>
          </button>

          <button
            type="button"
            onClick={onNextProject}
            className="flex min-h-[48px] flex-[1.25] items-center justify-between gap-2 rounded-2xl bg-amber-500 px-3.5 text-[13px] font-extrabold text-[#080B10] shadow-[0_10px_26px_rgba(245,158,11,0.28)] transition-all hover:bg-amber-400 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span className="flex min-w-0 items-center gap-1">
              <span className="shrink-0 opacity-80">{t.project.nextPrefix}:</span>
              <span dir="auto" className="truncate">
                {nextProject.shortName ?? nextProject.name}
              </span>
            </span>
            <NextAppArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Native Draggable Details Bottom Sheet */}
      <AnimatePresence>
        {detailsOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            {/* Backdrop */}
            <motion.button
              type="button"
              aria-label={t.project.closeDetails}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDetailsOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-[2px] focus:outline-none"
            />

            {/* Sheet Panel */}
            <motion.div
              id={`project-sheet-${project.id}`}
              role="dialog"
              aria-modal="true"
              aria-label={`${project.name} ${t.project.details}`}
              drag="y"
              dragControls={dragControls}
              dragListener={false}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.45 }}
              onDragEnd={handleSheetDragEnd}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="relative z-10 flex max-h-[82dvh] w-full flex-col overflow-hidden rounded-t-[28px] border-t border-amber-400/25 bg-[#0D1017] shadow-[0_-18px_50px_rgba(0,0,0,0.75)]"
            >
              {/* Drag Handle & Sheet Header (drag down from here to dismiss) */}
              <div
                onPointerDown={(e) => dragControls.start(e)}
                className="shrink-0 cursor-grab touch-none border-b border-amber-400/10 px-4 pb-3 pt-2.5 active:cursor-grabbing"
              >
                <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-amber-400/35" />
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    {project.iconImage ? (
                      <img
                        src={project.iconImage}
                        alt=""
                        className="h-10 w-10 shrink-0 rounded-xl border border-amber-400/20 object-cover"
                        draggable={false}
                      />
                    ) : (
                      <span
                        dir="ltr"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-500/15 font-display text-xs font-extrabold text-amber-400"
                      >
                        {project.monogram}
                      </span>
                    )}
                    <div className="min-w-0">
                      <h2
                        dir="auto"
                        className="truncate font-display text-base font-extrabold text-white"
                      >
                        {project.name}
                      </h2>
                      <p className="truncate text-[11px] font-medium text-amber-400">
                        {project.category}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => setDetailsOpen(false)}
                    aria-label={t.project.closeDetails}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-slate-200 transition-colors hover:border-amber-400/35 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Scrollable Sheet Body */}
              <div
                className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 pb-6 pt-3.5"
                style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}
              >
                {/* Verified Metrics Row */}
                <div className="grid grid-cols-3 gap-2">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-amber-400/15 bg-[#121620] p-2.5 text-center"
                    >
                      <p className="text-[11.5px] font-bold leading-tight text-amber-400">
                        {metric.value}
                      </p>
                      <p className="mt-1 text-[10px] leading-tight text-stone-300">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Summary & Contribution */}
                <div className="rounded-2xl border border-white/10 bg-[#121620]/80 p-3.5">
                  <p dir="auto" className="text-[13px] leading-relaxed text-slate-200">
                    {project.summary}
                  </p>

                  {project.myContribution.length > 0 && (
                    <div className="mt-3.5 border-t border-amber-400/10 pt-3">
                      <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                        {t.project.whatIBuilt}
                      </h3>
                      <ul className="space-y-2">
                        {project.myContribution.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-200"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Tech Stack Chips */}
                <div>
                  <h3 className="mb-2 px-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {t.project.techStack}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        dir="ltr"
                        className="rounded-lg border border-amber-400/15 bg-amber-400/[0.05] px-2.5 py-1 font-mono text-[10.5px] text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Full Store Links */}
                {activeLinks.length > 0 && (
                  <div>
                    <h3 className="mb-2 px-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {t.project.liveLinks}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {activeLinks.map((link) => (
                        <StoreBadgeLink
                          key={link.url}
                          link={link}
                          accentColor="#F59E0B"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
