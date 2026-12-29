'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Database,
  Globe,
  Monitor,
  Share2,
  Smartphone,
} from 'lucide-react';
import type { Project } from '@/data/projects';
import { PHONE_TEXT } from '@/data/phoneStrings';
import { useLanguage } from '@/context/LanguageContext';
import { StoreBadgeLink } from '../StoreBadgeLink';

interface PhoneProjectScreenProps {
  project: Project;
  nextProject: Project;
  onNextProject: () => void;
}

export function PhoneProjectScreen({
  project,
  nextProject,
  onNextProject,
}: PhoneProjectScreenProps) {
  const { lang, isRtl } = useLanguage();
  const t = PHONE_TEXT[lang];

  const [activeViewId, setActiveViewId] = useState<string>('');
  const [screenIndex, setScreenIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setActiveViewId('');
    setScreenIndex(0);
  }, [project.id]);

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

  const handleCopyShareLink = () => {
    if (typeof window === 'undefined') return;
    const url = `${window.location.origin}${window.location.pathname}#app/${project.id}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-4 px-3.5 pb-6 pt-3">
      {/* App Identity Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {project.iconImage ? (
            <img
              src={project.iconImage}
              alt={`${project.name} logo`}
              className="h-12 w-12 shrink-0 rounded-2xl border border-white/15 object-cover shadow-md"
              draggable={false}
            />
          ) : (
            <span
              dir="ltr"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-500/15 font-display text-sm font-extrabold text-amber-400"
            >
              {project.monogram}
            </span>
          )}
          <div className="min-w-0">
            <h1 dir="auto" className="truncate font-display text-lg font-extrabold text-white">
              {project.name}
            </h1>
            <p className="truncate text-xs font-medium text-amber-400">
              {project.category}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopyShareLink}
          aria-label={copied ? t.project.copied : t.project.copyLink}
          title={copied ? t.project.copied : t.project.copyLink}
          className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.05] px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 transition-colors hover:border-amber-400/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span className="text-emerald-300">{t.project.copied}</span>
            </>
          ) : (
            <>
              <Share2 className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span>{lang === 'ar' ? 'مشاركة' : 'Share'}</span>
            </>
          )}
        </button>
      </div>

      {/* TOG 3-Edition Segmented Switcher (when available) */}
      {hasStageViews && (
        <div
          className="grid grid-cols-3 gap-1 rounded-2xl border border-white/10 bg-[#0D121C] p-1"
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
                className={`inline-flex min-h-[38px] min-w-0 items-center justify-center gap-1 rounded-xl px-1.5 text-[10.5px] font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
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
      )}

      {/* Real Screenshot Showcase (Swipeable + 44px prev/next controls) */}
      <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#0D121B] p-3">
        <div
          className="relative flex items-center justify-center rounded-2xl bg-[#070A10] px-1 py-3"
          style={{
            background:
              'radial-gradient(ellipse at 50% 45%, rgba(245,158,11,0.14) 0%, #070A10 76%)',
          }}
        >
          {canSwipe && (
            <button
              type="button"
              onClick={goPrev}
              aria-label={t.project.prevScreen}
              className="absolute start-1.5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0A0E16]/85 text-white shadow-lg backdrop-blur-md transition-transform active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <PrevIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          <motion.div
            drag={canSwipe ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            className="flex w-full items-center justify-center px-9"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${project.id}-${activeView?.id ?? 'default'}-${currentScreen.id}`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="flex w-full justify-center"
              >
                {isLandscape ? (
                  <div
                    dir="ltr"
                    className="w-full overflow-hidden rounded-xl border border-white/15 bg-[#101520] shadow-xl"
                  >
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
                    className="h-[310px] overflow-hidden rounded-[22px] border border-white/15 bg-[#090C12] shadow-2xl"
                    style={{ aspectRatio: '9 / 19.2' }}
                  >
                    <img
                      src={currentScreen.src}
                      alt={currentScreen.alt}
                      draggable={false}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {canSwipe && (
            <button
              type="button"
              onClick={goNext}
              aria-label={t.project.nextScreen}
              className="absolute end-1.5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0A0E16]/85 text-white shadow-lg backdrop-blur-md transition-transform active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <NextIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Dots + Caption */}
        {canSwipe && (
          <div className="mt-2 flex items-center justify-center gap-1">
            {screens.map((scr, idx) => (
              <button
                key={scr.id}
                type="button"
                onClick={() => setScreenIndex(idx)}
                aria-label={`${t.project.screen} ${idx + 1}`}
                className="flex h-7 items-center justify-center px-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all ${
                    idx === safeIndex ? 'w-6 bg-amber-400' : 'w-1.5 bg-white/25'
                  }`}
                />
              </button>
            ))}
          </div>
        )}
        <p dir="auto" className="mt-1 text-center text-xs leading-snug text-slate-300">
          {currentScreen.caption}
        </p>
      </div>

      {/* Verified Metrics Row */}
      <div className="grid grid-cols-3 gap-2">
        {project.metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-white/10 bg-[#0F141D] p-2.5 text-center"
          >
            <p className="text-[11.5px] font-bold leading-tight text-amber-400">
              {metric.value}
            </p>
            <p className="mt-1 text-[10px] leading-tight text-slate-300">
              {metric.label}
            </p>
          </div>
        ))}
      </div>

      {/* Client-Focused Value Description */}
      <div className="rounded-2xl border border-white/10 bg-[#0F141D]/90 p-3.5">
        <p dir="auto" className="text-[13px] leading-relaxed text-slate-200">
          {project.summary}
        </p>

        {project.myContribution.length > 0 && (
          <div className="mt-3.5 border-t border-white/10 pt-3">
            <h2 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-amber-400">
              {t.project.whatIBuilt}
            </h2>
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
        <h2 className="mb-2 px-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          {t.project.techStack}
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <span
              key={tech}
              dir="ltr"
              className="rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[10.5px] text-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Live Links */}
      {activeLinks.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {activeLinks.map((link) => (
            <StoreBadgeLink
              key={link.url}
              link={link}
              accentColor="#F59E0B"
            />
          ))}
        </div>
      )}

      {/* Prominent "Next Project" Tour Button */}
      <button
        type="button"
        onClick={onNextProject}
        className="flex min-h-[50px] w-full items-center justify-between gap-3 rounded-2xl bg-amber-500 px-4 py-3 text-sm font-extrabold text-[#080B10] shadow-[0_12px_30px_rgba(245,158,11,0.28)] transition-all hover:bg-amber-400 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <span className="flex min-w-0 items-center gap-2">
          <span className="shrink-0 opacity-85">{t.project.nextPrefix}:</span>
          <span dir="auto" className="truncate">
            {nextProject.shortName ?? nextProject.name}
          </span>
        </span>
        <NextAppArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
      </button>
    </div>
  );
}
