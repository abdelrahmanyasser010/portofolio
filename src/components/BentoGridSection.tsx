'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpLeft,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Globe,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import type { Project, ProjectType } from '@/data/projects';
import { UI_TEXT } from '@/data/ar';
import { useLanguage } from '@/context/LanguageContext';

type FilterType = 'all' | ProjectType;

interface BentoGridProps {
  projects: Project[];
  activeId: string;
  onSelectProject: (projectId: string) => void;
  modalOpen?: boolean;
  onCloseModal?: () => void;
}

const FILTER_DEFS: { id: FilterType; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'desktop', label: 'Windows POS' },
  { id: 'web', label: 'Web Platforms' },
];

function formatPlatformBadge(project: Project): string {
  const hasMobile = project.platforms.includes('mobile');
  const hasDesktop = project.platforms.includes('desktop');
  const hasWeb = project.platforms.includes('web');
  if (hasMobile && hasDesktop) return 'Mobile · Offline · Win POS';
  if (hasMobile && hasWeb) return 'MOBILE + WEB';
  if (project.type === 'desktop') return 'WINDOWS POS';
  if (project.type === 'web') return 'WEB PLATFORM';
  return 'MOBILE APP';
}

function MiniAndroidPhone({
  src,
  alt,
  isCenter,
  className = '',
}: {
  src: string;
  alt: string;
  isCenter: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden bg-[#05070B] ring-1 ring-inset transition-transform duration-500 ${
        isCenter
          ? 'z-20 h-[90%] rounded-[14px] p-[2.5px] shadow-[0_18px_36px_rgba(0,0,0,0.72)] ring-white/25'
          : 'z-10 h-[78%] rounded-[12px] p-[2px] opacity-95 shadow-[0_12px_24px_rgba(0,0,0,0.58)] ring-white/15'
      } ${className}`}
      style={{ aspectRatio: '9 / 19.2' }}
    >
      <div
        className={`relative h-full w-full overflow-hidden bg-[#0A0E16] ${
          isCenter ? 'rounded-[11.5px]' : 'rounded-[10px]'
        }`}
      >
        <span
          className={`pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 rounded-full bg-[#090B10] ring-[0.5px] ring-white/25 ${
            isCenter ? 'top-[3.5px] h-[4.5px] w-[4.5px]' : 'top-[3px] h-[3.5px] w-[3.5px]'
          }`}
          aria-hidden="true"
        />
        <img
          src={src}
          alt={alt}
          draggable={false}
          className="h-full w-full object-cover object-top"
        />
      </div>
    </div>
  );
}

function TogEcosystemPreview({ project }: { project: Project }) {
  const cloudView = project.stageViews?.find((v) => v.id === 'cloud-mobile');
  const offlineView = project.stageViews?.find((v) => v.id === 'offline-sqlite');
  const winView = project.stageViews?.find((v) => v.id === 'windows-pos');

  const cloudSrc = cloudView?.screens[0]?.src ?? '/assets/work/tog-online-ui-1.webp';
  const offlineSrc = offlineView?.screens[0]?.src ?? '/assets/work/tog-local-ui-1.webp';
  const winSrc = winView?.screens[0]?.src ?? '/assets/work/tog-win-1.webp';

  return (
    <div
      className="relative flex h-full w-full items-end justify-center gap-3 overflow-hidden px-4 pb-0 pt-10 sm:gap-5 sm:px-6"
      style={{
        background: `radial-gradient(ellipse at 50% 42%, ${project.brandColor}32 0%, ${project.brandColor}10 52%, #090D16 100%)`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-60"
        style={{
          background: `linear-gradient(90deg, transparent, ${project.brandColor}99, transparent)`,
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-1 left-1/2 h-6 w-[84%] -translate-x-1/2 rounded-full bg-black/75 blur-xl"
        aria-hidden="true"
      />

      {/* Two Phones: Cloud Mobile + Offline SQLite */}
      <div className="relative flex h-full shrink-0 items-end gap-2 pb-2 sm:gap-2.5">
        <div className="flex h-[84%] flex-col items-center justify-end">
          <MiniAndroidPhone
            src={offlineSrc}
            alt="TOG Local Offline SQLite POS"
            isCenter={false}
            className="h-full -rotate-[3deg] group-hover:-translate-x-1 group-hover:-rotate-[4deg]"
          />
        </div>
        <div className="flex h-[94%] flex-col items-center justify-end">
          <MiniAndroidPhone
            src={cloudSrc}
            alt="TOG Cloud Mobile POS"
            isCenter={true}
            className="h-full group-hover:-translate-y-1 group-hover:scale-[1.03]"
          />
        </div>
      </div>

      {/* Windows POS Mini Desktop Monitor */}
      <div className="relative mb-2 hidden h-[86%] min-w-0 flex-1 flex-col items-center justify-end sm:flex">
        <div className="flex h-full w-full max-w-[390px] flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0B0F17] p-[4px] shadow-[0_20px_48px_rgba(0,0,0,0.75)] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-0.5">
          <div className="flex h-4 shrink-0 items-center justify-between rounded-t-lg bg-[#161B25] px-2">
            <div className="flex items-center gap-1.5">
              <span
                className="h-1.5 w-1.5 rounded-[2px]"
                style={{ backgroundColor: project.brandColor }}
              />
              <span className="font-mono text-[7.5px] font-semibold text-slate-200">
                Windows POS · Hive Sync
              </span>
            </div>
            <span className="font-mono text-[7px] text-emerald-300">ZATCA</span>
          </div>
          <div className="relative flex-1 overflow-hidden rounded-b-lg bg-[#F6F7F8]">
            <img
              src={winSrc}
              alt="TOG Windows POS Terminal"
              draggable={false}
              className="h-full w-full object-contain object-center"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function BentoPreview({
  project,
  isFeaturedSpan,
}: {
  project: Project;
  isFeaturedSpan: boolean;
}) {
  // Composite 3-edition showcase for TOG POS & ERP Ecosystem
  if (project.id === 'tog' && project.stageViews?.length === 3) {
    return <TogEcosystemPreview project={project} />;
  }

  // Unified 3-Screen Android Fan Showcase for ALL mobile apps
  if (project.type === 'mobile') {
    const trio = project.screens.slice(0, 3);
    const center = trio[0];
    const left = trio[1];
    const right = trio[2];

    return (
      <div
        className="relative flex h-full w-full items-end justify-center overflow-hidden px-3 pb-0 pt-3"
        style={{
          background: `radial-gradient(ellipse at 50% 48%, ${project.brandColor}36 0%, ${project.brandColor}12 48%, #090D16 100%)`,
        }}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-50"
          style={{
            background: `linear-gradient(90deg, transparent, ${project.brandColor}99, transparent)`,
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-1 left-1/2 h-6 w-[74%] -translate-x-1/2 rounded-full bg-black/70 blur-xl"
          aria-hidden="true"
        />

        <div
          className={`relative flex h-full w-full items-end justify-center pb-2 ${
            isFeaturedSpan ? 'gap-4 sm:gap-7' : 'gap-2 sm:gap-3'
          }`}
        >
          {left && (
            <MiniAndroidPhone
              src={left.src}
              alt={left.alt}
              isCenter={false}
              className="translate-y-1 -rotate-[3deg] group-hover:-translate-x-1 group-hover:-rotate-[4deg]"
            />
          )}
          {center && (
            <MiniAndroidPhone
              src={center.src}
              alt={center.alt}
              isCenter={true}
              className="group-hover:-translate-y-1 group-hover:scale-[1.03]"
            />
          )}
          {right && (
            <MiniAndroidPhone
              src={right.src}
              alt={right.alt}
              isCenter={false}
              className="translate-y-1 rotate-[3deg] group-hover:translate-x-1 group-hover:rotate-[4deg]"
            />
          )}
        </div>
      </div>
    );
  }

  // Web Platforms (Deliver It, Z DRAFT) — Badges strictly INSIDE the browser header bar!
  const webSrc = project.bentoImage ?? project.screens[0].src;
  const isUltraWide =
    project.screens[0].naturalWidth / project.screens[0].naturalHeight > 1.85;
  const isLightScreenshot =
    project.id === 'zdraft' ||
    project.screens[0].viewportBg === '#F8F9FB' ||
    project.screens[0].viewportBg === '#FFFFFF';

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden"
      style={{
        background: `radial-gradient(ellipse at 50% 45%, ${project.brandColor}24 0%, #0A0F18 100%)`,
      }}
    >
      {/* Browser Header Bar holding ALL badges cleanly above screenshot */}
      <div className="flex h-8 shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-[#141923] px-3">
        <div className="flex min-w-0 items-center gap-2">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#FF5F57]/90" />
            <span className="h-2 w-2 rounded-full bg-[#FEBC2E]/90" />
            <span className="h-2 w-2 rounded-full bg-[#28C840]/90" />
          </div>
          {project.urlDisplay && (
            <span className="hidden truncate font-mono text-[9px] text-slate-400 sm:inline">
              {project.urlDisplay}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <span
            className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.06] px-2 py-0.5 font-mono text-[8.5px] font-semibold uppercase tracking-wider text-slate-200"
          >
            <Globe
              className="h-2.5 w-2.5"
              style={{ color: project.brandColor }}
              aria-hidden="true"
            />
            {formatPlatformBadge(project)}
          </span>
          {project.distributionBadge && (
            <span className="rounded-full border border-indigo-400/35 bg-indigo-500/20 px-2 py-0.5 font-mono text-[8.5px] font-semibold text-indigo-200">
              Private APK
            </span>
          )}
        </div>
      </div>

      {/* Screenshot Viewport (zero overlapping badges!) */}
      <div
        className={`relative flex-1 overflow-hidden ${
          isLightScreenshot ? 'p-1.5 sm:p-2' : ''
        }`}
        style={{
          backgroundColor: isLightScreenshot
            ? '#0E131D'
            : project.screens[0].viewportBg ?? '#0B1018',
        }}
      >
        <div
          className={`relative h-full w-full overflow-hidden ${
            isLightScreenshot
              ? 'rounded-lg bg-[#E9ECEF] ring-1 ring-inset ring-black/15'
              : ''
          }`}
        >
          <img
            src={webSrc}
            alt={project.screens[0].alt}
            draggable={false}
            className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.02] ${
              isUltraWide ? 'object-contain object-center px-1' : 'object-cover object-top'
            } ${isLightScreenshot ? 'brightness-[0.94] contrast-[1.02]' : ''}`}
          />
          {isLightScreenshot && (
            <div
              className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-black/10"
              aria-hidden="true"
            />
          )}
        </div>
      </div>
    </div>
  );
}

function FlagshipCard({
  project,
  isCurrent,
  isFeaturedSpan,
  isTopRowSide,
  gridSpanClass,
  onSelectProject,
}: {
  project: Project;
  isCurrent: boolean;
  isFeaturedSpan: boolean;
  isTopRowSide?: boolean;
  gridSpanClass: string;
  onSelectProject: (id: string) => void;
}) {
  const TypeIcon =
    project.type === 'desktop'
      ? Monitor
      : project.type === 'web'
      ? Globe
      : Smartphone;

  const isWeb = project.type === 'web';
  const { isRtl } = useLanguage();
  const CardArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  return (
    <motion.button
      key={project.id}
      type="button"
      layout
      onClick={() => onSelectProject(project.id)}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-[#0F141D]/85 p-4 text-start transition-all duration-300 hover:-translate-y-1 hover:bg-[#131A26] focus:outline-none ${gridSpanClass} ${
        isCurrent
          ? 'border-white/35 shadow-[0_18px_50px_rgba(0,0,0,0.55)]'
          : 'border-white/10 hover:border-white/25'
      }`}
    >
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30"
        style={{ backgroundColor: project.brandColor }}
        aria-hidden="true"
      />

      {/* Preview Visual */}
      <div
        className={`relative mb-4 w-full overflow-hidden rounded-2xl border border-white/10 ${
          isFeaturedSpan
            ? 'aspect-[16/9] lg:aspect-auto lg:h-[310px]'
            : isTopRowSide
            ? 'aspect-[16/10] lg:aspect-auto lg:h-[310px]'
            : isWeb
            ? 'aspect-[16/9]'
            : 'aspect-[16/10]'
        }`}
      >
        <BentoPreview project={project} isFeaturedSpan={isFeaturedSpan} />

        {/* Platform pill ONLY on non-web cards (web cards render all badges inside browser header bar!) */}
        {!isWeb && (
          <span className="absolute left-2.5 top-2.5 z-30 inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#080B10]/85 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-slate-200 backdrop-blur-md">
            <TypeIcon
              className="h-3 w-3"
              style={{ color: project.brandColor }}
              aria-hidden="true"
            />
            {formatPlatformBadge(project)}
          </span>
        )}
      </div>

      {/* Copy */}
      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            {project.iconImage && (
              <img
                src={project.iconImage}
                alt=""
                aria-hidden="true"
                className="h-9 w-9 shrink-0 rounded-xl border border-white/10 object-cover"
                draggable={false}
              />
            )}
            <div className="min-w-0">
              <h3 dir="auto" className="truncate font-display text-lg font-extrabold text-white">
                {project.name}
              </h3>
              <p
                className="font-mono text-[10px] uppercase tracking-wider"
                style={{ color: project.brandColor }}
              >
                {project.metrics[0]?.value ?? project.category}
              </p>
            </div>
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-all group-hover:border-white/30 group-hover:text-white">
            <CardArrow className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-300">
          {project.tagline}
        </p>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
          {project.tech.slice(0, isFeaturedSpan ? 5 : 3).map((techItem) => (
            <span
              key={techItem}
              dir="ltr"
              className="rounded-lg border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-200"
            >
              {techItem}
            </span>
          ))}
          {project.tech.length > (isFeaturedSpan ? 5 : 3) && (
            <span className="rounded-lg px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
              +{project.tech.length - (isFeaturedSpan ? 5 : 3)}
            </span>
          )}
        </div>
      </div>
    </motion.button>
  );
}

function CompactProductRow({
  project,
  isCurrent,
  onSelectProject,
}: {
  project: Project;
  isCurrent: boolean;
  onSelectProject: (id: string) => void;
}) {
  const { lang, isRtl } = useLanguage();
  const t = UI_TEXT[lang];
  const RowArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  const badgeText =
    project.compactBadge ??
    project.metrics[0]?.value ??
    project.category;

  return (
    <motion.button
      key={project.id}
      type="button"
      layout
      onClick={() => onSelectProject(project.id)}
      className={`group flex w-full items-center gap-3.5 rounded-2xl border bg-[#0F141D]/75 p-3.5 text-start transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#131A26] focus:outline-none sm:p-4 ${
        isCurrent
          ? 'border-white/35 shadow-[0_12px_32px_rgba(0,0,0,0.45)]'
          : 'border-white/10 hover:border-white/25'
      }`}
    >
      {/* Real Icon */}
      {project.iconImage ? (
        <img
          src={project.iconImage}
          alt={project.name}
          draggable={false}
          className="h-12 w-12 shrink-0 rounded-xl border border-white/12 object-cover shadow-md"
        />
      ) : (
        <span
          dir="ltr"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/12 font-display text-sm font-extrabold"
          style={{
            background: `linear-gradient(135deg, ${project.brandColor}33, ${project.brandColor}12)`,
            color: project.brandColor,
          }}
        >
          {project.monogram}
        </span>
      )}

      {/* Middle Meta */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h4 dir="auto" className="font-display text-[15px] font-bold text-white">
            {project.name}
          </h4>
          <span
            className="rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-semibold"
            style={{
              borderColor: `${project.brandColor}40`,
              backgroundColor: `${project.brandColor}14`,
              color: project.brandColor,
            }}
          >
            {badgeText}
          </span>
        </div>

        <p className="mt-0.5 line-clamp-1 text-xs text-slate-300">
          {project.tagline}
        </p>

        <div className="mt-2 flex flex-wrap gap-1">
          {project.tech.slice(0, 3).map((techItem) => (
            <span
              key={techItem}
              dir="ltr"
              className="rounded-md border border-white/10 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[9.5px] text-slate-200"
            >
              {techItem}
            </span>
          ))}
        </div>
      </div>

      {/* Preview CTA */}
      <span className="inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-xl border border-white/12 bg-white/[0.05] px-2.5 py-1.5 font-mono text-[10.5px] font-semibold text-slate-200 transition-all group-hover:border-white/30 group-hover:bg-white/[0.1] group-hover:text-white">
        <span className="hidden sm:inline">{t.bento.preview}</span>
        <RowArrow className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </motion.button>
  );
}

function getFlagshipSpanClass(index: number): string {
  // 7 balanced items on sm:grid-cols-2 & lg:grid-cols-6 (ZERO orphans!)
  // Row 1 (lg): 4 + 2 = 6 (TOG + Roadik)
  // Row 2 (lg): 2 + 2 + 2 = 6 (MedSkAi + My Fanni + Hogga)
  // Row 3 (lg): 3 + 3 = 6 (Gear Rider + Gear Captain)
  if (index === 0) return 'sm:col-span-2 lg:col-span-4'; // TOG Ecosystem wide
  if (index >= 1 && index <= 4) return 'sm:col-span-1 lg:col-span-2'; // Roadik, MedSkAi, My Fanni, Hogga
  return 'sm:col-span-1 lg:col-span-3'; // Gear Rider, Gear Captain
}

function BentoCards({
  projects,
  activeId,
  onSelectProject,
  filter,
  setFilter,
}: {
  projects: Project[];
  activeId: string;
  onSelectProject: (id: string) => void;
  filter: FilterType;
  setFilter: (f: FilterType) => void;
}) {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];
  const [showMoreMobile, setShowMoreMobile] = useState(false);

  const isAllView = filter === 'all';
  const filtered = isAllView
    ? projects
    : projects.filter((p) => p.platforms.includes(filter));

  const flagships = projects.filter((p) => p.featured);
  const moreShipped = projects.filter((p) => !p.featured);

  const filterLabels: Record<FilterType, string> = {
    all: `${t.bento.all} (${projects.length})`,
    mobile: t.bento.mobile,
    desktop: t.bento.desktop,
    web: t.bento.web,
  };

  return (
    <div>
      {/* Clean Filter Pills (44px tap targets on mobile; no confusing overlapping sums) */}
      <div className="mb-7 flex flex-wrap items-center gap-2">
        {FILTER_DEFS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`min-h-[44px] rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:min-h-[36px] sm:py-1.5 ${
                active
                  ? 'border-white bg-white text-[#080B10]'
                  : 'border-white/12 bg-white/[0.04] text-slate-200 hover:border-white/25 hover:text-white'
              }`}
            >
              {filterLabels[f.id]}
            </button>
          );
        })}
      </div>

      {isAllView ? (
        <div className="space-y-10 sm:space-y-12">
          {/* Tier 1: Flagship Systems (7 Bento Cards) */}
          <div>
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                {t.bento.flagships} ({flagships.length})
              </h3>
              <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {flagships.map((project, index) => (
                <FlagshipCard
                  key={project.id}
                  project={project}
                  isCurrent={project.id === activeId}
                  isFeaturedSpan={index === 0}
                  isTopRowSide={index === 1}
                  gridSpanClass={getFlagshipSpanClass(index)}
                  onSelectProject={onSelectProject}
                />
              ))}
            </div>
          </div>

          {/* Tier 2: More Shipped Products (Collapsible on mobile to keep page scannable; always open on sm+) */}
          <div>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                {t.bento.moreShipped} ({moreShipped.length})
              </h3>
              <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
            </div>

            <button
              type="button"
              onClick={() => setShowMoreMobile((prev) => !prev)}
              className="mb-3 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/[0.1] sm:hidden"
              aria-expanded={showMoreMobile}
            >
              <span>
                {showMoreMobile
                  ? t.bento.hideMoreMobile
                  : t.bento.showMoreMobile(moreShipped.length)}
              </span>
              {showMoreMobile ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <div
              className={`grid-cols-1 gap-3 md:grid-cols-2 ${
                showMoreMobile ? 'grid' : 'hidden sm:grid'
              }`}
            >
              {moreShipped.map((project) => (
                <CompactProductRow
                  key={project.id}
                  project={project}
                  isCurrent={project.id === activeId}
                  onSelectProject={onSelectProject}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Filtered View: show every matching product clearly */
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <FlagshipCard
              key={project.id}
              project={project}
              isCurrent={project.id === activeId}
              isFeaturedSpan={false}
              gridSpanClass=""
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function BentoGridSection({
  projects,
  activeId,
  onSelectProject,
  modalOpen = false,
  onCloseModal,
}: BentoGridProps) {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];
  const [filter, setFilter] = useState<FilterType>('all');
  const [modalFilter, setModalFilter] = useState<FilterType>('all');

  return (
    <>
      <section
        id="projects"
        className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:py-24"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-400">
              {t.bento.kicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t.bento.heading(projects.length)}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-300">
            {t.bento.subtitle}
          </p>
        </div>

        <BentoCards
          projects={projects}
          activeId={activeId}
          onSelectProject={onSelectProject}
          filter={filter}
          setFilter={setFilter}
        />
      </section>

      {/* Instant Recruiter Overlay Grid (G shortcut / Grid View button) */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-[#080B10]/95 p-4 backdrop-blur-2xl sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Quick Grid View of All Projects"
          >
            <div className="mx-auto max-w-7xl">
              <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-amber-400">
                    {t.bento.quickOverview}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
                    {t.bento.selectProduct}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onCloseModal}
                  aria-label={t.bento.close}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-white/15"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <BentoCards
                projects={projects}
                activeId={activeId}
                onSelectProject={(id) => {
                  onSelectProject(id);
                  onCloseModal?.();
                }}
                filter={modalFilter}
                setFilter={setModalFilter}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
